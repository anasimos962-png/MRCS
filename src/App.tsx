import { useCallback, useEffect, useState } from 'react';
import { INITIAL_PORTAL_STATE } from './data/schoolData';
import type {
  AccountSummary,
  Announcement,
  AppMode,
  AttendanceStatus,
  AuthStatus,
  CalendarEvent,
  Language,
  PortalSection,
  PortalState,
  StudentRecord,
  ThemeMode,
  UserRole,
} from './types/portal';
import { AccountsView } from './components/AccountsView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { AssignmentsView } from './components/AssignmentsView';
import { AttendanceView } from './components/AttendanceView';
import { CalendarView } from './components/CalendarView';
import { CoursesView } from './components/CoursesView';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { OverviewView } from './components/OverviewView';
import { PortalLayout } from './components/PortalLayout';
import { TranscriptView } from './components/TranscriptView';

const STORAGE_KEY = 'maria_rubatto_portal_v1';
const PREFS_KEY = 'maria_rubatto_prefs_v1';

const ATTENDANCE_CYCLE: AttendanceStatus[] = ['present', 'late', 'absent', 'excused'];

function loadState(): PortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PORTAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    const announcements = Array.isArray(parsed.announcements)
      ? parsed.announcements.map((a) =>
          (a.category as string) === 'STEM' ? { ...a, category: 'Exams' as const } : a
        )
      : INITIAL_PORTAL_STATE.announcements;
    return {
      ...INITIAL_PORTAL_STATE,
      ...parsed,
      announcements,
    };
  } catch {
    return INITIAL_PORTAL_STATE;
  }
}

function loadPrefs(): { theme: ThemeMode; language: Language; rememberedUsername: string } {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { theme: 'light', language: 'en', rememberedUsername: '' };
    const parsed = JSON.parse(raw) as {
      theme?: ThemeMode;
      language?: Language;
      rememberedUsername?: string;
    };
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      language: parsed.language === 'am' ? 'am' : 'en',
      rememberedUsername: typeof parsed.rememberedUsername === 'string' ? parsed.rememberedUsername : '',
    };
  } catch {
    return { theme: 'light', language: 'en', rememberedUsername: '' };
  }
}

function buildBlankStudentRecord(username: string, fullName: string, gradeSection: string): StudentRecord {
  const parts = gradeSection.split('·').map((s) => s.trim());
  const gradeLevel = parts[0] || 'Grade 8';
  const sectionName = parts[1] || 'Section A';
  return {
    id: username.toUpperCase(),
    fullName,
    fullNameAm: fullName,
    gradeLevel,
    section: sectionName,
    academicYear: '2026 / 2027',
    guardianName: 'Guardian Pending',
    guardianPhone: '—',
    conduct: 'A (Exemplary)',
    homeroomTeacher: 'Mr. Tewodros Alemayehu',
    grades: INITIAL_PORTAL_STATE.students[0].grades.map((g) => ({
      ...g,
      semester1: 0,
      semester2: 0,
      remarks: 'New enrollment',
    })),
  };
}

export default function App() {
  const initialPrefs = loadPrefs();
  const [mode, setMode] = useState<AppMode>('landing');
  const [section, setSection] = useState<PortalSection>('overview');
  const [role, setRole] = useState<UserRole>('student');
  const [theme, setTheme] = useState<ThemeMode>(initialPrefs.theme);
  const [language, setLanguage] = useState<Language>(initialPrefs.language);
  const [rememberedUsername, setRememberedUsername] = useState<string>(initialPrefs.rememberedUsername);
  const [state, setState] = useState<PortalState>(loadState);
  const [toast, setToast] = useState<string | null>(null);

  // Server-verified session held strictly in React memory (never persisted in localStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [sessionUser, setSessionUser] = useState<AccountSummary | null>(null);
  const [isGuest, setIsGuest] = useState<boolean>(true);
  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [accounts, setAccounts] = useState<AccountSummary[]>([]);
  const [accountsLoading, setAccountsLoading] = useState(false);

  const notify = (msg: string) => setToast(msg);

  const refreshAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/status');
      if (res.ok) {
        const data = (await res.json()) as AuthStatus;
        setAuthStatus(data);
      }
    } catch {
      // Ignore transient network errors on boot
    }
  }, []);

  const loadAccountsDirectory = useCallback(async (token: string) => {
    setAccountsLoading(true);
    try {
      const res = await fetch('/api/accounts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = (await res.json()) as { accounts: AccountSummary[] };
        setAccounts(data.accounts);
      }
    } finally {
      setAccountsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAuthStatus();
  }, [refreshAuthStatus]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({ theme, language, rememberedUsername })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [theme, language, rememberedUsername]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fallbackStudent: StudentRecord =
    state.students[0] ?? buildBlankStudentRecord('UNASSIGNED', 'No Students Enrolled', 'Grade 8 · Section A');

  const activeStudent =
    state.students.find((s) => s.id === state.selectedStudentId) ?? fallbackStudent;

  const isAdminSession = Boolean(sessionUser && !isGuest && sessionUser.role === 'admin');
  const effectiveRole: UserRole = role === 'admin' ? 'teacher' : role;

  const pendingCount = state.assignments.filter((a) =>
    effectiveRole === 'teacher' ? a.status === 'submitted' : a.status === 'pending'
  ).length;

  const unreadCount = state.announcements.filter(
    (a) => !state.readAnnouncementIds.includes(a.id)
  ).length;

  const applySession = (token: string, user: AccountSummary, guest: boolean, targetSection?: PortalSection) => {
    setAuthToken(token);
    setSessionUser(user);
    setIsGuest(guest);
    setRole(user.role);
    setSection(targetSection ?? (user.role === 'admin' && !guest ? 'accounts' : 'overview'));
    setMode('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (user.role === 'admin' && !guest) {
      void loadAccountsDirectory(token);
    }
  };

  const handleOpenLogin = () => {
    void refreshAuthStatus();
    setMode('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterPortal = (nextSection: PortalSection = 'overview') => {
    if (!authToken || !sessionUser) {
      handleOpenLogin();
      notify('Please sign in to access the portal.');
      return;
    }
    const target: PortalSection =
      nextSection === 'accounts' && !isAdminSession ? 'overview' : nextSection;
    setSection(target);
    setMode('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = async (payload: {
    username: string;
    password: string;
    remember: boolean;
  }): Promise<string | null> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: payload.username, password: payload.password }),
      });
      const data = (await res.json()) as { token?: string; user?: AccountSummary; isGuest?: boolean; error?: string };
      if (!res.ok || !data.token || !data.user) {
        return data.error || 'Invalid username or password.';
      }
      setRememberedUsername(payload.remember ? payload.username : '');
      applySession(data.token, data.user, false);
      notify(`Signed in as ${data.user.fullName} (${data.user.role}).`);
      return null;
    } catch {
      return 'Unable to reach authentication server. Please try again.';
    }
  };

  const handleSetupAdmin = async (payload: {
    fullName: string;
    username: string;
    password: string;
  }): Promise<string | null> => {
    try {
      const res = await fetch('/api/auth/setup-admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { token?: string; user?: AccountSummary; error?: string };
      if (!res.ok || !data.token || !data.user) {
        return data.error || 'Could not complete administrator setup.';
      }
      setRememberedUsername(payload.username);
      await refreshAuthStatus();
      applySession(data.token, data.user, false, 'accounts');
      notify('Administrator account created. Setup is now locked.');
      return null;
    } catch {
      return 'Unable to reach server during setup.';
    }
  };

  const handleLogout = async () => {
    if (authToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${authToken}` },
        });
      } catch {
        // Ignore network errors on logout
      }
    }
    setAuthToken(null);
    setSessionUser(null);
    setIsGuest(true);
    setAccounts([]);
    setSection('overview');
    setMode('login');
    void refreshAuthStatus();
    notify('You have been logged out.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateAccount = async (payload: {
    fullName: string;
    username: string;
    role: UserRole;
    password: string;
    gradeSection: string;
  }): Promise<string | null> => {
    if (!authToken) return 'Administrator session required.';
    try {
      const res = await fetch('/api/accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { account?: AccountSummary; error?: string };
      if (!res.ok || !data.account) {
        return data.error || 'Could not create account.';
      }
      const created = data.account;
      setAccounts((prev) => [...prev, created]);

      // Keep student roster/attendance in sync when admin enrolls a new student
      if (created.role === 'student' && created.studentId) {
        const newStudent = buildBlankStudentRecord(
          created.studentId,
          created.fullName,
          created.gradeSection || 'Grade 8 · Section A'
        );
        setState((prev) => ({
          ...prev,
          students: prev.students.some((s) => s.id === newStudent.id)
            ? prev.students
            : [...prev.students, newStudent],
          attendanceDays: prev.attendanceDays.map((d) => ({
            ...d,
            statusByStudent: {
              ...d.statusByStudent,
              [newStudent.id]: d.statusByStudent[newStudent.id] ?? 'present',
            },
          })),
        }));
      }
      void refreshAuthStatus();
      notify(`Created ${created.role} account for ${created.fullName}.`);
      return null;
    } catch {
      return 'Server error while creating account.';
    }
  };

  const handleDeleteAccount = async (id: string) => {
    if (!authToken) return;
    try {
      const res = await fetch(`/api/accounts/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = (await res.json()) as {
        accounts?: AccountSummary[];
        removedStudentId?: string | null;
        error?: string;
      };
      if (!res.ok || !data.accounts) {
        notify(data.error || 'Could not delete account.');
        return;
      }
      setAccounts(data.accounts);
      if (data.removedStudentId) {
        setState((prev) => {
          const remaining = prev.students.filter((s) => s.id !== data.removedStudentId);
          return {
            ...prev,
            students: remaining,
            selectedStudentId:
              prev.selectedStudentId === data.removedStudentId
                ? remaining[0]?.id ?? ''
                : prev.selectedStudentId,
          };
        });
      }
      void refreshAuthStatus();
      notify('Account deleted.');
    } catch {
      notify('Server error while deleting account.');
    }
  };

  const handleDeleteSampleAccounts = async () => {
    if (!authToken) return;
    try {
      const res = await fetch('/api/accounts/delete-samples', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = (await res.json()) as {
        removedCount?: number;
        removedStudentIds?: string[];
        accounts?: AccountSummary[];
        error?: string;
      };
      if (!res.ok || !data.accounts) {
        notify(data.error || 'Could not delete sample accounts.');
        return;
      }
      setAccounts(data.accounts);
      const removedIds = new Set(data.removedStudentIds ?? []);
      if (removedIds.size > 0) {
        setState((prev) => {
          const remaining = prev.students.filter((s) => !removedIds.has(s.id));
          return {
            ...prev,
            students: remaining,
            selectedStudentId: remaining[0]?.id ?? '',
          };
        });
      }
      void refreshAuthStatus();
      notify(`Deleted ${data.removedCount ?? 0} sample accounts.`);
    } catch {
      notify('Server error while deleting sample accounts.');
    }
  };

  const handleResetPassword = async (id: string, newPassword: string): Promise<string | null> => {
    if (!authToken) return 'Administrator session required.';
    try {
      const res = await fetch(`/api/accounts/${encodeURIComponent(id)}/password`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ password: newPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) return data.error || 'Failed to update password.';
      notify('Account password updated.');
      return null;
    } catch {
      return 'Server error while updating password.';
    }
  };

  const handleToggleLesson = (lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const next = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return { ...prev, completedLessonIds: next };
    });
  };

  const handleToggleBookmark = (courseId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedCourseIds.includes(courseId);
      const next = exists
        ? prev.bookmarkedCourseIds.filter((id) => id !== courseId)
        : [...prev.bookmarkedCourseIds, courseId];
      notify(exists ? 'Removed course bookmark.' : 'Course saved to your bookmarks.');
      return { ...prev, bookmarkedCourseIds: next };
    });
  };

  const handleSubmitAssignment = (id: string, text: string, fileName?: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === id
          ? { ...a, status: 'submitted', submittedAt: today, submissionText: text, submissionFileName: fileName }
          : a
      ),
    }));
    notify('Assignment submitted successfully.');
  };

  const handleGradeAssignment = (id: string, score: number, feedback: string) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === id
          ? { ...a, status: 'graded', score, teacherFeedback: feedback || 'Reviewed and recorded.' }
          : a
      ),
    }));
    notify('Grade and teacher feedback saved.');
  };

  const handleUpdateGrade = (
    studentId: string,
    courseId: string,
    term: 'semester1' | 'semester2',
    value: number
  ) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id !== studentId
          ? s
          : {
              ...s,
              grades: s.grades.map((g) => (g.courseId === courseId ? { ...g, [term]: value } : g)),
            }
      ),
    }));
  };

  const handleCycleAttendance = (date: string, studentId: string) => {
    setState((prev) => ({
      ...prev,
      attendanceDays: prev.attendanceDays.map((day) => {
        if (day.date !== date) return day;
        const current = day.statusByStudent[studentId] ?? 'present';
        const nextStatus =
          ATTENDANCE_CYCLE[(ATTENDANCE_CYCLE.indexOf(current) + 1) % ATTENDANCE_CYCLE.length];
        return {
          ...day,
          statusByStudent: { ...day.statusByStudent, [studentId]: nextStatus },
        };
      }),
    }));
  };

  const handleAddEvent = (event: Omit<CalendarEvent, 'id'>) => {
    setState((prev) => ({
      ...prev,
      calendarEvents: [...prev.calendarEvents, { ...event, id: `cal-${Date.now()}` }],
    }));
    notify('Calendar event added.');
  };

  const handleMarkAnnouncementRead = (id: string) => {
    setState((prev) =>
      prev.readAnnouncementIds.includes(id)
        ? prev
        : { ...prev, readAnnouncementIds: [...prev.readAnnouncementIds, id] }
    );
  };

  const handleAddAnnouncement = (ann: Omit<Announcement, 'id' | 'date'>) => {
    setState((prev) => ({
      ...prev,
      announcements: [
        { ...ann, id: `ann-${Date.now()}`, date: new Date().toISOString().slice(0, 10) },
        ...prev.announcements,
      ],
    }));
    notify('Announcement published.');
  };

  const safeSection: PortalSection =
    section === 'accounts' && !isAdminSession ? 'overview' : section;

  return (
    <>
      {mode === 'landing' && (
        <LandingPage
          language={language}
          theme={theme}
          rememberedUsername={rememberedUsername}
          onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'am' : 'en'))}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onOpenLogin={handleOpenLogin}
          onInlineLogin={handleLogin}
          onEnterPortal={(sec) => handleEnterPortal(sec)}
          announcements={state.announcements}
          calendarEvents={state.calendarEvents}
        />
      )}

      {mode === 'login' && (
        <LoginPage
          language={language}
          theme={theme}
          authStatus={authStatus}
          rememberedUsername={rememberedUsername}
          onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'am' : 'en'))}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onBackToHome={() => {
            setMode('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLogin={handleLogin}
          onSetupAdmin={handleSetupAdmin}
        />
      )}

      {mode === 'portal' && (
        <PortalLayout
          activeSection={safeSection}
          onSelectSection={setSection}
          role={role}
          onChangeRole={(r) => {
            if (r === 'admin' && !isAdminSession) return;
            setRole(r);
            notify(`Switched workspace view to ${r}.`);
          }}
          language={language}
          onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'am' : 'en'))}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onBackToLanding={() => {
            setMode('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLogout={() => void handleLogout()}
          sessionUser={sessionUser}
          isGuest={isGuest}
          activeStudent={activeStudent}
          pendingCount={pendingCount}
          unreadCount={unreadCount}
        >
          {safeSection === 'overview' && (
            <OverviewView
              role={role}
              language={language}
              students={state.students}
              activeStudent={activeStudent}
              assignments={state.assignments}
              attendanceDays={state.attendanceDays}
              calendarEvents={state.calendarEvents}
              announcements={state.announcements}
              completedLessonIds={state.completedLessonIds}
              onNavigate={setSection}
            />
          )}

          {safeSection === 'courses' && (
            <CoursesView
              language={language}
              completedLessonIds={state.completedLessonIds}
              bookmarkedCourseIds={state.bookmarkedCourseIds}
              onToggleLesson={handleToggleLesson}
              onToggleBookmark={handleToggleBookmark}
              onNotify={notify}
            />
          )}

          {safeSection === 'assignments' && (
            <AssignmentsView
              role={effectiveRole}
              language={language}
              assignments={state.assignments}
              onSubmitAssignment={handleSubmitAssignment}
              onGradeAssignment={handleGradeAssignment}
            />
          )}

          {safeSection === 'transcripts' && (
            <TranscriptView
              role={effectiveRole}
              language={language}
              students={state.students}
              activeStudent={activeStudent}
              attendanceDays={state.attendanceDays}
              onSelectStudent={(id) => setState((prev) => ({ ...prev, selectedStudentId: id }))}
              onUpdateGrade={handleUpdateGrade}
              onNotify={notify}
            />
          )}

          {safeSection === 'attendance' && (
            <AttendanceView
              role={effectiveRole}
              language={language}
              students={state.students}
              activeStudent={activeStudent}
              attendanceDays={state.attendanceDays}
              onCycleAttendance={handleCycleAttendance}
            />
          )}

          {safeSection === 'calendar' && (
            <CalendarView
              role={effectiveRole}
              language={language}
              events={state.calendarEvents}
              onAddEvent={handleAddEvent}
            />
          )}

          {safeSection === 'announcements' && (
            <AnnouncementsView
              role={effectiveRole}
              language={language}
              announcements={state.announcements}
              readIds={state.readAnnouncementIds}
              onMarkRead={handleMarkAnnouncementRead}
              onAddAnnouncement={handleAddAnnouncement}
            />
          )}

          {safeSection === 'accounts' && isAdminSession && (
            <AccountsView
              language={language}
              accounts={accounts}
              currentUserId={sessionUser?.id ?? ''}
              envAdminActive={Boolean(authStatus?.envAdminActive)}
              loading={accountsLoading}
              onCreateAccount={handleCreateAccount}
              onDeleteAccount={handleDeleteAccount}
              onDeleteSampleAccounts={handleDeleteSampleAccounts}
              onResetPassword={handleResetPassword}
            />
          )}
        </PortalLayout>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 rounded-lg border border-[#1E2C45] bg-[#0F3D6E] px-4 py-2.5 text-xs font-medium text-white shadow-sm dark:border-[#D4A853]/50 dark:bg-[#162742]"
        >
          {toast}
        </div>
      )}
    </>
  );
}
