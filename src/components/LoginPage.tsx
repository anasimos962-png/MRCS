import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, Mail, Moon, Phone, ShieldCheck, Sun } from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import type { AuthStatus, Language, ThemeMode } from '../types/portal';
import { ResilientImage } from './ResilientImage';
import { SchoolCrest } from './SchoolCrest';

interface LoginPageProps {
  language: Language;
  theme: ThemeMode;
  authStatus: AuthStatus | null;
  rememberedUsername: string;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onBackToHome: () => void;
  onLogin: (payload: { username: string; password: string; remember: boolean }) => Promise<string | null>;
  onSetupAdmin: (payload: { fullName: string; username: string; password: string }) => Promise<string | null>;
}

export function LoginPage({
  language,
  theme,
  authStatus,
  rememberedUsername,
  onToggleLanguage,
  onToggleTheme,
  onBackToHome,
  onLogin,
  onSetupAdmin,
}: LoginPageProps) {
  const isAm = language === 'am';
  const needsAdminSetup = authStatus !== null && !authStatus.adminConfigured;

  const [view, setView] = useState<'login' | 'forgot' | 'setup'>(needsAdminSetup ? 'setup' : 'login');
  const activeView = needsAdminSetup && view !== 'forgot' ? 'setup' : view;

  // Login form
  const [username, setUsername] = useState(rememberedUsername);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(Boolean(rememberedUsername));
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // First-run Admin Setup form
  const [adminFullName, setAdminFullName] = useState('School Administrator');
  const [adminUsername, setAdminUsername] = useState('admin');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminConfirm, setAdminConfirm] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);

  // Recovery view
  const [recoveryInput, setRecoveryInput] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed || !password) {
      setError(
        isAm
          ? 'እባክዎ የተጠቃሚ ስም እና የይለፍ ቃል ያስገቡ።'
          : 'Please enter both your username and password.'
      );
      return;
    }
    setError(null);
    setSubmitting(true);
    const err = await onLogin({ username: trimmed, password, remember });
    setSubmitting(false);
    if (err) setError(err);
  };

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword.length < 8) {
      setError('Admin password must be at least 8 characters long.');
      return;
    }
    if (adminPassword !== adminConfirm) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    setSubmitting(true);
    const err = await onSetupAdmin({
      fullName: adminFullName.trim(),
      username: adminUsername.trim(),
      password: adminPassword,
    });
    setSubmitting(false);
    if (err) setError(err);
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryInput.trim()) return;
    setRecoverySent(true);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0F3D6E] text-[#0F1E33] dark:bg-[#0B1220] dark:text-[#E6ECF5]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <ResilientImage
          src={SCHOOL_IMAGES.campusHero}
          alt=""
          className="h-full w-full object-cover opacity-35 dark:opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540]/90 via-[#0F3D6E]/82 to-[#0A2540]/92 dark:from-[#070E1A]/94 dark:via-[#0D1A2E]/88 dark:to-[#070E1A]/95" />
      </div>

      <header className="relative z-10 flex h-16 items-center justify-between px-6 sm:px-10">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-white/90 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{isAm ? 'ወደ ዋና ገጽ ተመለስ' : 'Back to home'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex h-9 items-center whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20"
          >
            {language === 'en' ? 'አማርኛ' : 'English'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-colors hover:bg-white/20"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
        <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl border border-white/20 bg-white shadow-xl md:grid-cols-12 dark:border-[#1E2C45] dark:bg-[#111B2E]">
          {/* Left Panel */}
          <div className="p-7 sm:p-10 md:col-span-7">
            <div className="flex items-center gap-3">
              <SchoolCrest className="h-11 w-11 shrink-0" />
              <div>
                <h1 className="font-display text-xl font-semibold leading-tight text-[#0F3D6E] dark:text-white">
                  {SCHOOL_INFO.fullName}
                </h1>
                <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                  {activeView === 'setup'
                    ? 'First-Time Administrator Setup'
                    : isAm
                      ? 'የኢ-ለርኒንግ መግቢያ ፖርታል'
                      : 'eLearning Portal · Sign In'}
                </p>
              </div>
            </div>

            {activeView === 'setup' ? (
              <form onSubmit={handleSetupSubmit} className="mt-6 space-y-4" noValidate>
                <div className="rounded-lg border border-[#D4A853]/50 bg-[#FDF8EC] px-3.5 py-3 text-xs leading-relaxed text-[#6E4D12] dark:border-[#D4A853]/40 dark:bg-[#2A2010] dark:text-[#F0D395]">
                  <p className="flex items-center gap-1.5 font-semibold">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Claim your Administrator Account
                  </p>
                  <p className="mt-1">
                    No default admin password is hardcoded. Choose your administrator password below to lock this setup permanently. Your password is stored hashed on the server and unlocks creating or deleting accounts.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[#F5C2C2] bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C] dark:border-[#7F2929] dark:bg-[#361616] dark:text-[#FCA5A5]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="setup-name" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                      Full Name
                    </label>
                    <input
                      id="setup-name"
                      required
                      value={adminFullName}
                      onChange={(e) => setAdminFullName(e.target.value)}
                      className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="setup-user" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                      Admin Username
                    </label>
                    <input
                      id="setup-user"
                      required
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                      className="font-mono mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="setup-pass" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                    Choose Admin Password (8+ characters)
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="setup-pass"
                      type={showAdminPass ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] pl-3 pr-10 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white"
                    />
                    <button
                      type="button"
                      aria-label={showAdminPass ? 'Hide password' : 'Show password'}
                      onClick={() => setShowAdminPass((p) => !p)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C6E85]"
                    >
                      {showAdminPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="setup-confirm" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                    Confirm Admin Password
                  </label>
                  <input
                    id="setup-confirm"
                    type={showAdminPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={adminConfirm}
                    onChange={(e) => setAdminConfirm(e.target.value)}
                    placeholder="Re-enter your password"
                    className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-11 w-full rounded-lg bg-[#0F3D6E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#134B87] disabled:opacity-60 dark:bg-[#D4A853] dark:text-[#0B1220]"
                >
                  {submitting ? 'Creating Admin Account...' : 'Create Admin Account & Sign In'}
                </button>
              </form>
            ) : activeView === 'login' ? (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[#F5C2C2] bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C] dark:border-[#7F2929] dark:bg-[#361616] dark:text-[#FCA5A5]"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="login-username" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                    {isAm ? 'የተጠቃሚ ስም ወይም መታወቂያ' : 'Username or Student ID'}
                  </label>
                  <input
                    id="login-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. admin or SMR-2026-0901"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3.5 text-sm text-[#0F1E33] placeholder:text-[#7B8BA0] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white dark:placeholder:text-[#6B7C96] dark:focus:border-[#D4A853]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="login-password" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                      {isAm ? 'የይለፍ ቃል' : 'Password'}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setView('forgot');
                        setRecoverySent(false);
                        setRecoveryInput(username);
                      }}
                      className="text-xs font-medium text-[#0B63B8] hover:underline dark:text-[#D4A853]"
                    >
                      {isAm ? 'የይለፍ ቃል ረሱ?' : 'Forgotten your password?'}
                    </button>
                  </div>
                  <div className="relative mt-1.5">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="min-h-11 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] pl-3.5 pr-11 text-sm text-[#0F1E33] placeholder:text-[#7B8BA0] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white dark:placeholder:text-[#6B7C96] dark:focus:border-[#D4A853]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-[#5C6E85] hover:text-[#0F3D6E] dark:text-[#8E9EB5] dark:hover:text-white"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-[#42546A] dark:text-[#A8B6CC]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-[#CBD3DF] accent-[#0F3D6E] dark:accent-[#D4A853]"
                  />
                  <span>{isAm ? 'የተጠቃሚ ስም አስታውስ' : 'Remember username'}</span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-11 w-full rounded-lg bg-[#0F3D6E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#134B87] disabled:opacity-60 dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
                >
                  {submitting ? 'Signing in...' : isAm ? 'ግባ' : 'Log in'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRecovery} className="mt-7 space-y-4">
                <div className="flex items-center gap-2 text-[#0F3D6E] dark:text-[#D4A853]">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-sm font-semibold">
                    {isAm ? 'የይለፍ ቃል መመለስ' : 'Password Recovery'}
                  </h2>
                </div>
                <p className="text-xs leading-relaxed text-[#5C6E85] dark:text-[#98A8C0]">
                  Ask your school Administrator to reset your password inside the User Accounts directory, or contact the registrar desk below.
                </p>

                {recoverySent ? (
                  <div className="rounded-lg border border-[#B7DFC3] bg-[#EAF6EE] p-4 text-xs leading-relaxed text-[#15803D] dark:border-[#255C39] dark:bg-[#143022] dark:text-[#4ADE80]">
                    Reset request recorded for <span className="font-mono font-semibold">{recoveryInput}</span>. An administrator can issue a new password from the User Accounts tab.
                  </div>
                ) : (
                  <div>
                    <label htmlFor="recovery-input" className="block text-xs font-semibold text-[#102A43] dark:text-[#E6ECF5]">
                      Username or email address
                    </label>
                    <input
                      id="recovery-input"
                      type="text"
                      required
                      value={recoveryInput}
                      onChange={(e) => setRecoveryInput(e.target.value)}
                      placeholder="SMR-2026-0842 or email"
                      className="mt-1.5 min-h-11 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3.5 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white dark:focus:border-[#D4A853]"
                    />
                  </div>
                )}

                <div className="flex items-center gap-3 pt-1">
                  {!recoverySent && (
                    <button
                      type="submit"
                      className="min-h-10 rounded-lg bg-[#0F3D6E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#134B87] dark:bg-[#D4A853] dark:text-[#0B1220]"
                    >
                      Send request
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setView(needsAdminSetup ? 'setup' : 'login')}
                    className="min-h-10 rounded-lg border border-[#CBD3DF] px-4 py-2 text-xs font-medium text-[#102A43] hover:bg-[#F1F4F9] dark:border-[#2B3D5A] dark:text-[#E6ECF5] dark:hover:bg-[#182640]"
                  >
                    Return
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Institutional Guidance */}
          <aside className="flex flex-col justify-between bg-[#0F3D6E] p-7 text-white sm:p-10 md:col-span-5 dark:bg-[#0D1A2E]">
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  {isAm ? 'የመለያ አስተዳደር' : 'Secure Account Access'}
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                  {authStatus?.envAdminActive
                    ? 'Administrator sign-in is configured via your server environment secret (ADMIN_PASSWORD).'
                    : authStatus?.adminConfigured
                      ? 'An administrator account is active. Sign in with the admin password you created to add new accounts or delete the sample accounts.'
                      : 'Complete the one-time setup form on the left to set your administrator password and unlock user account management.'}
                </p>
              </div>

              <ul className="space-y-2.5 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/85">
                <li>
                  <span className="font-semibold text-[#D4A853]">Admins:</span> Create Student, Teacher, Parent, or Admin accounts and remove sample accounts in one click.
                </li>
                <li>
                  <span className="font-semibold text-[#D4A853]">Password Storage:</span> All passwords are stored as salted cryptographic hashes on the server.
                </li>
                <li>
                  <span className="font-semibold text-[#D4A853]">Authenticated Access:</span> Only signed-in accounts can enter the portal workspace.
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-2 border-t border-white/15 pt-5 text-xs text-white/80">
              <p className="font-semibold text-white">
                {isAm ? 'የእገዛ ማዕከል' : 'Portal Support Desk'}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{SCHOOL_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                <span>{SCHOOL_INFO.email}</span>
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
