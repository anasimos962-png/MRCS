import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';

type AccountRole = 'student' | 'teacher' | 'parent' | 'admin';

interface StoredAccount {
  id: string;
  username: string;
  fullName: string;
  role: AccountRole;
  gradeSection?: string;
  studentId?: string;
  isSample: boolean;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface PublicAccount {
  id: string;
  username: string;
  fullName: string;
  role: AccountRole;
  gradeSection?: string;
  studentId?: string;
  isSample: boolean;
  createdAt: string;
}

interface SessionRecord {
  token: string;
  user: PublicAccount;
  isGuest: boolean;
  expiresAt: number;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ACCOUNTS_FILE = path.resolve(DATA_DIR, 'accounts.json');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

const sessions = new Map<string, SessionRecord>();

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function hashPassword(password: string, existingSalt?: string): { salt: string; hash: string } {
  const salt = existingSalt ?? crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const computed = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function verifyEnvAdminPassword(candidate: string): boolean {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured || !configured.trim()) return false;
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(configured).digest();
  return crypto.timingSafeEqual(a, b);
}

function toPublic(account: StoredAccount): PublicAccount {
  return {
    id: account.id,
    username: account.username,
    fullName: account.fullName,
    role: account.role,
    gradeSection: account.gradeSection,
    studentId: account.studentId,
    isSample: account.isSample,
    createdAt: account.createdAt,
  };
}

function createSampleSeedAccounts(): StoredAccount[] {
  const now = new Date().toISOString().slice(0, 10);
  const samples: Array<{
    id: string;
    username: string;
    fullName: string;
    role: Exclude<AccountRole, 'admin'>;
    gradeSection?: string;
    studentId?: string;
  }> = [
    {
      id: 'sample-stu-0842',
      username: 'SMR-2026-0842',
      fullName: 'Dawit Bekele',
      role: 'student',
      gradeSection: 'Grade 8 · Section A',
      studentId: 'SMR-2026-0842',
    },
    {
      id: 'sample-stu-0843',
      username: 'SMR-2026-0843',
      fullName: 'Selamawit Getachew',
      role: 'student',
      gradeSection: 'Grade 8 · Section A',
      studentId: 'SMR-2026-0843',
    },
    {
      id: 'sample-stu-0844',
      username: 'SMR-2026-0844',
      fullName: 'Yonas Kebede',
      role: 'student',
      gradeSection: 'Grade 8 · Section A',
      studentId: 'SMR-2026-0844',
    },
    {
      id: 'sample-stu-0845',
      username: 'SMR-2026-0845',
      fullName: 'Hanna Mekonnen',
      role: 'student',
      gradeSection: 'Grade 8 · Section A',
      studentId: 'SMR-2026-0845',
    },
    {
      id: 'sample-tch-1',
      username: 't.alemayehu',
      fullName: 'Mr. Tewodros Alemayehu',
      role: 'teacher',
      gradeSection: 'Science & IT Department',
    },
    {
      id: 'sample-prt-1',
      username: 'h.bekele',
      fullName: 'Mrs. Hiwot Bekele',
      role: 'parent',
      gradeSection: 'Guardian of Dawit Bekele',
      studentId: 'SMR-2026-0842',
    },
  ];

  // Sample accounts have non-login random salted hashes until an admin resets their password or deletes them.
  return samples.map((item) => {
    const lockedRandomSecret = crypto.randomBytes(24).toString('hex');
    const { salt, hash } = hashPassword(lockedRandomSecret);
    return {
      ...item,
      isSample: true,
      salt,
      passwordHash: hash,
      createdAt: now,
    };
  });
}

function loadAccounts(): StoredAccount[] {
  ensureDataDir();
  if (!fs.existsSync(ACCOUNTS_FILE)) {
    const seed = createSampleSeedAccounts();
    saveAccounts(seed);
    return seed;
  }
  try {
    const raw = fs.readFileSync(ACCOUNTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]): void {
  ensureDataDir();
  if (!ACCOUNTS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid accounts storage path.');
  }
  fs.writeFileSync(ACCOUNTS_FILE, JSON.stringify(accounts, null, 2), 'utf-8');
}

function issueSession(user: PublicAccount, isGuest = false): string {
  const now = Date.now();
  for (const [k, v] of sessions.entries()) {
    if (v.expiresAt < now) sessions.delete(k);
  }
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, {
    token,
    user,
    isGuest,
    expiresAt: now + SESSION_TTL_MS,
  });
  return token;
}

function extractBearer(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

interface AuthedRequest extends Request {
  session?: SessionRecord;
}

function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const token = extractBearer(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const session = sessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    if (session) sessions.delete(token);
    res.status(401).json({ error: 'Session expired. Please log in again.' });
    return;
  }
  req.session = session;
  next();
}

function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  requireAuth(req, res, () => {
    if (!req.session || req.session.isGuest || req.session.user.role !== 'admin') {
      res.status(403).json({ error: 'Administrator access required.' });
      return;
    }
    next();
  });
}

function envAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
}

function isAdminSetupComplete(accounts: StoredAccount[]): boolean {
  return envAdminConfigured() || accounts.some((a) => a.role === 'admin');
}

function isValidUsername(username: string): boolean {
  return /^[a-zA-Z0-9._-]{3,32}$/.test(username);
}

const VALID_ROLES: ReadonlySet<AccountRole> = new Set(['student', 'teacher', 'parent', 'admin']);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  // Ensure initial sample account store exists (hashes only, no plaintext passwords)
  loadAccounts();

  // Auth status (safe public metadata only)
  app.get('/api/auth/status', (_req, res) => {
    const accounts = loadAccounts();
    res.json({
      adminConfigured: isAdminSetupComplete(accounts),
      envAdminActive: envAdminConfigured(),
      sampleAccountCount: accounts.filter((a) => a.isSample).length,
      totalAccounts: accounts.length,
    });
  });

  // One-time first-run admin claim/setup route (locks itself once claimed or when ADMIN_PASSWORD is set)
  app.post('/api/auth/setup-admin', (req, res) => {
    const accounts = loadAccounts();
    if (isAdminSetupComplete(accounts)) {
      res.status(409).json({ error: 'Administrator account is already configured.' });
      return;
    }

    const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (fullName.length < 2 || fullName.length > 80) {
      res.status(400).json({ error: 'Enter an administrator full name (2–80 characters).' });
      return;
    }
    if (!isValidUsername(username)) {
      res.status(400).json({ error: 'Username must be 3–32 characters (letters, numbers, ., _, -).' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ error: 'Admin password must be at least 8 characters long.' });
      return;
    }
    if (accounts.some((a) => a.username.toLowerCase() === username.toLowerCase())) {
      res.status(409).json({ error: 'That username is already taken by an existing account.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const adminAccount: StoredAccount = {
      id: `admin-${crypto.randomUUID()}`,
      username,
      fullName,
      role: 'admin',
      gradeSection: 'School Administration',
      isSample: false,
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    accounts.unshift(adminAccount);
    saveAccounts(accounts);

    const publicUser = toPublic(adminAccount);
    const token = issueSession(publicUser, false);
    res.status(201).json({ token, user: publicUser, isGuest: false });
  });

  // Password login (verifies env ADMIN_PASSWORD override or scrypt-hashed account store)
  app.post('/api/auth/login', (req, res) => {
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password are required.' });
      return;
    }

    const accounts = loadAccounts();

    // If ADMIN_PASSWORD env secret is configured, it always authorizes 'admin'
    if (envAdminConfigured() && username.toLowerCase() === 'admin' && verifyEnvAdminPassword(password)) {
      const existingAdmin = accounts.find((a) => a.role === 'admin' && a.username.toLowerCase() === 'admin');
      const publicUser: PublicAccount = existingAdmin
        ? toPublic(existingAdmin)
        : {
            id: 'env-admin',
            username: 'admin',
            fullName: 'School Administrator',
            role: 'admin',
            gradeSection: 'School Administration',
            isSample: false,
            createdAt: new Date().toISOString().slice(0, 10),
          };
      const token = issueSession(publicUser, false);
      res.json({ token, user: publicUser, isGuest: false });
      return;
    }

    const matched = accounts.find((a) => a.username.toLowerCase() === username.toLowerCase());
    if (!matched || !verifyPassword(password, matched.salt, matched.passwordHash)) {
      res.status(401).json({ error: 'Invalid username or password.' });
      return;
    }

    const publicUser = toPublic(matched);
    const token = issueSession(publicUser, false);
    res.json({ token, user: publicUser, isGuest: false });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res) => {
    res.json({ user: req.session!.user, isGuest: req.session!.isGuest });
  });

  app.post('/api/auth/logout', (req, res) => {
    const token = extractBearer(req);
    if (token) sessions.delete(token);
    res.json({ ok: true });
  });

  // Admin Account Management Routes (strictly require verified admin Bearer token)
  app.get('/api/accounts', requireAdmin, (_req, res) => {
    const accounts = loadAccounts().map(toPublic);
    res.json({ accounts });
  });

  app.post('/api/accounts', requireAdmin, (req, res) => {
    const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const roleRaw = typeof req.body?.role === 'string' ? req.body.role : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const gradeSection = typeof req.body?.gradeSection === 'string' ? req.body.gradeSection.trim() : '';

    if (fullName.length < 2 || fullName.length > 80) {
      res.status(400).json({ error: 'Full name must be between 2 and 80 characters.' });
      return;
    }
    if (!isValidUsername(username)) {
      res.status(400).json({ error: 'Username must be 3–32 characters (letters, numbers, ., _, -).' });
      return;
    }
    if (!VALID_ROLES.has(roleRaw as AccountRole)) {
      res.status(400).json({ error: 'Invalid account role.' });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    const role = roleRaw as AccountRole;
    const accounts = loadAccounts();
    if (accounts.some((a) => a.username.toLowerCase() === username.toLowerCase())) {
      res.status(409).json({ error: 'An account with that username already exists.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const created: StoredAccount = {
      id: `acc-${crypto.randomUUID()}`,
      username,
      fullName,
      role,
      gradeSection:
        gradeSection ||
        (role === 'student'
          ? 'Grade 8 · Section A'
          : role === 'teacher'
            ? 'Faculty'
            : role === 'parent'
              ? 'Parent / Guardian'
              : 'School Administration'),
      studentId: role === 'student' ? username.toUpperCase() : undefined,
      isSample: false,
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    accounts.push(created);
    saveAccounts(accounts);
    res.status(201).json({ account: toPublic(created) });
  });

  app.patch('/api/accounts/:id/password', requireAdmin, (req, res) => {
    const accountId = req.params.id;
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 6) {
      res.status(400).json({ error: 'New password must be at least 6 characters long.' });
      return;
    }

    const accounts = loadAccounts();
    const target = accounts.find((a) => a.id === accountId);
    if (!target) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    target.salt = salt;
    target.passwordHash = hash;
    saveAccounts(accounts);
    res.json({ ok: true });
  });

  app.post('/api/accounts/delete-samples', requireAdmin, (_req, res) => {
    const accounts = loadAccounts();
    const removedStudentIds = accounts
      .filter((a) => a.isSample && a.studentId)
      .map((a) => a.studentId as string);
    const remaining = accounts.filter((a) => !a.isSample);
    const removedCount = accounts.length - remaining.length;
    saveAccounts(remaining);

    // Revoke any sample/guest sessions
    for (const [tok, sess] of sessions.entries()) {
      if (sess.isGuest || sess.user.isSample) {
        sessions.delete(tok);
      }
    }

    res.json({
      removedCount,
      removedStudentIds,
      accounts: remaining.map(toPublic),
    });
  });

  app.delete('/api/accounts/:id', requireAdmin, (req: AuthedRequest, res) => {
    const accountId = req.params.id;
    if (req.session!.user.id === accountId) {
      res.status(400).json({ error: 'You cannot delete the administrator account you are currently using.' });
      return;
    }

    const accounts = loadAccounts();
    const target = accounts.find((a) => a.id === accountId);
    if (!target) {
      res.status(404).json({ error: 'Account not found.' });
      return;
    }

    const remaining = accounts.filter((a) => a.id !== accountId);
    saveAccounts(remaining);

    for (const [tok, sess] of sessions.entries()) {
      if (sess.user.id === accountId) {
        sessions.delete(tok);
      }
    }

    res.json({
      ok: true,
      removedStudentId: target.studentId ?? null,
      accounts: remaining.map(toPublic),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Maria Rubatto Portal server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
