import { useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO, UI_COPY } from '../data/schoolData';
import type { AccountSummary, Language, PortalSection, StudentRecord, ThemeMode, UserRole } from '../types/portal';
import { ResilientImage } from './ResilientImage';
import { SchoolCrest } from './SchoolCrest';

interface PortalLayoutProps {
  activeSection: PortalSection;
  onSelectSection: (section: PortalSection) => void;
  role: UserRole;
  onChangeRole: (role: UserRole) => void;
  language: Language;
  onToggleLanguage: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackToLanding: () => void;
  onLogout: () => void;
  sessionUser: AccountSummary | null;
  isGuest: boolean;
  activeStudent: StudentRecord;
  pendingCount: number;
  unreadCount: number;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ id: PortalSection; icon: typeof LayoutDashboard }> = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'courses', icon: BookOpen },
  { id: 'assignments', icon: ClipboardList },
  { id: 'transcripts', icon: FileText },
  { id: 'attendance', icon: CheckSquare },
  { id: 'calendar', icon: CalendarDays },
  { id: 'announcements', icon: Bell },
];

export function PortalLayout({
  activeSection,
  onSelectSection,
  role,
  onChangeRole,
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
  onBackToLanding,
  onLogout,
  sessionUser,
  isGuest,
  activeStudent,
  pendingCount,
  unreadCount,
  children,
}: PortalLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[language];
  const isAdminSession = Boolean(sessionUser && !isGuest && sessionUser.role === 'admin');
  const navItems = isAdminSession
    ? [...NAV_ITEMS, { id: 'accounts' as PortalSection, icon: Users }]
    : NAV_ITEMS;

  const userDisplay = sessionUser
    ? {
        name: sessionUser.fullName,
        subtitle: `${sessionUser.role.charAt(0).toUpperCase() + sessionUser.role.slice(1)}${sessionUser.gradeSection ? ` · ${sessionUser.gradeSection}` : ''}`,
        avatar: sessionUser.role === 'student' ? SCHOOL_IMAGES.studentAvatar : SCHOOL_IMAGES.teacherAvatar,
      }
    : {
        name: language === 'am' ? activeStudent.fullNameAm : activeStudent.fullName,
        subtitle: `${activeStudent.gradeLevel} · ${activeStudent.section}`,
        avatar: SCHOOL_IMAGES.studentAvatar,
      };

  const handleNav = (section: PortalSection) => {
    onSelectSection(section);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-[#0E1729]">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[#E2E6EE] px-5 dark:border-[#1E2C45]">
          <button
            type="button"
            onClick={onBackToLanding}
            className="flex items-center gap-2.5 text-left"
          >
            <SchoolCrest className="h-7 w-7 shrink-0" />
            <span className="font-display whitespace-nowrap text-base font-semibold tracking-tight text-[#102A43] dark:text-white">
              {SCHOOL_INFO.name}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="rounded-md p-1.5 text-[#5C6E85] hover:bg-[#F1F4F9] lg:hidden dark:text-[#98A8C0] dark:hover:bg-[#1A2842]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Portal navigation" className="space-y-0.5 px-3 py-4">
          {navItems.map(({ id, icon: Icon }) => {
            const isActive = activeSection === id;
            const count =
              id === 'assignments' ? pendingCount : id === 'announcements' ? unreadCount : 0;

            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#102A43] text-white dark:bg-[#D4A853] dark:text-[#0B1220]'
                    : 'text-[#42546A] hover:bg-[#F1F4F9] hover:text-[#102A43] dark:text-[#A8B6CC] dark:hover:bg-[#16243D] dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate whitespace-nowrap">{t.sectionLabels[id]}</span>
                </span>
                {count > 0 && (
                  <span
                    className={`font-mono tabular-nums text-xs ${
                      isActive ? 'text-white/85 dark:text-[#0B1220]/80' : 'text-[#93681C] dark:text-[#D4A853]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-[#E2E6EE] p-4 dark:border-[#1E2C45]">
        {/* Role Preview Switcher (preview sessions & admins only — never escalates to admin) */}
        {(isGuest || isAdminSession) && (
          <div>
            <p className="mb-1.5 text-[11px] font-medium text-[#5C6E85] dark:text-[#8E9EB5]">
              {isAdminSession
                ? 'Active View (Admin)'
                : language === 'am'
                  ? 'እይታ ቀይር'
                  : 'Preview Role'}
            </p>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F1F4F9] p-1 dark:bg-[#16243D]">
              {(['student', 'teacher', 'parent'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeRole(r)}
                  className={`whitespace-nowrap rounded-md px-1.5 py-1 text-xs font-medium transition-colors ${
                    role === r
                      ? 'bg-white text-[#102A43] shadow-xs dark:bg-[#0E1729] dark:text-[#D4A853]'
                      : 'text-[#5C6E85] hover:text-[#102A43] dark:text-[#8E9EB5] dark:hover:text-white'
                  }`}
                >
                  {r === 'student' ? t.roleStudent : r === 'teacher' ? t.roleTeacher : t.roleParent}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Profile Footer */}
        <div className="flex items-center gap-2.5 pt-1">
          <ResilientImage
            src={userDisplay.avatar}
            alt={userDisplay.name}
            className="h-9 w-9 shrink-0 rounded-full border border-[#E2E6EE] object-cover dark:border-[#24344F]"
            fallbackLabel={userDisplay.name.slice(0, 2)}
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#102A43] dark:text-white">
              {userDisplay.name}
            </p>
            <p className="truncate text-[11px] text-[#5C6E85] dark:text-[#8E9EB5]">
              {userDisplay.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={onBackToLanding}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-[#5C6E85] transition-colors hover:bg-[#F1F4F9] hover:text-[#102A43] dark:text-[#8E9EB5] dark:hover:bg-[#16243D] dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToHome}</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-[#B91C1C] transition-colors hover:bg-[#FDECEC] dark:text-[#F87171] dark:hover:bg-[#361616]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === 'am' ? 'ውጣ' : 'Log out'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F8F9FB] text-[#0F1E33] dark:bg-[#0B1220] dark:text-[#E6ECF5]">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden w-64 shrink-0 border-r border-[#E2E6EE] lg:fixed lg:inset-y-0 lg:left-0 lg:block dark:border-[#1E2C45]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close overlay"
            className="fixed inset-0 bg-[#0B1220]/50 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw] border-r border-[#E2E6EE] dark:border-[#1E2C45]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#E2E6EE] bg-[#F8F9FB]/95 px-4 backdrop-blur-sm sm:px-8 dark:border-[#1E2C45] dark:bg-[#0B1220]/95">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E6EE] bg-white text-[#102A43] lg:hidden dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-white"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                <span>{SCHOOL_INFO.fullName}</span>
                <span className="mx-1.5" aria-hidden="true">/</span>
                <span>{SCHOOL_INFO.academicYear}</span>
              </p>
              <h1 className="truncate text-base font-semibold text-[#102A43] dark:text-white">
                {t.sectionLabels[activeSection]}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex h-9 items-center whitespace-nowrap rounded-lg border border-[#E2E6EE] bg-white px-3 text-xs font-medium text-[#102A43] transition-colors hover:bg-[#F1F4F9] dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-[#E6ECF5] dark:hover:bg-[#182640]"
            >
              {language === 'en' ? 'አማ' : 'EN'}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E6EE] bg-white text-[#102A43] transition-colors hover:bg-[#F1F4F9] dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-[#E6ECF5] dark:hover:bg-[#182640]"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
