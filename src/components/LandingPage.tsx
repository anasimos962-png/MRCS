import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  EyeOff,
  GraduationCap,
  Library,
  Mail,
  MapPin,
  Moon,
  Phone,
  Search,
  Sun,
  Trophy,
} from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import type { Announcement, CalendarEvent, Language, PortalSection, ThemeMode, UserRole } from '../types/portal';
import { ResilientImage } from './ResilientImage';
import { SchoolCrest } from './SchoolCrest';

interface LandingPageProps {
  language: Language;
  theme: ThemeMode;
  rememberedUsername: string;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onOpenLogin: () => void;
  onInlineLogin: (payload: { username: string; password: string; remember: boolean }) => Promise<string | null>;
  onEnterPortal: (section?: PortalSection, role?: Exclude<UserRole, 'admin'>) => void;
  announcements: Announcement[];
  calendarEvents: CalendarEvent[];
}

const HERO_SLIDES = [
  {
    id: 'campus',
    image: SCHOOL_IMAGES.campusHero,
    kicker: 'Saint Maria Rubatto Catholic School · Bole, Addis Ababa',
    title: 'Welcome to Maria Rubatto eLearning',
    titleAm: 'እንኳን ወደ ማሪያ ሩባቶ ኢ-ለርኒንግ በደህና መጡ',
    subtitle: SCHOOL_INFO.motto,
  },
  {
    id: 'curriculum',
    image: SCHOOL_IMAGES.stemLab,
    kicker: 'Ethiopian National Curriculum · MoE Framework',
    title: 'Grades 1–8 Subjects & Regional Exam Prep',
    titleAm: 'የኢትዮጵያ ብሔራዊ ሥርዓተ ትምህርትና የፈተና ዝግጅት',
    subtitle: 'Aligned with the Ministry of Education curriculum covering General Science, Mathematics, Languages, Social Studies, and Citizenship.',
  },
  {
    id: 'library',
    image: SCHOOL_IMAGES.library,
    kicker: 'Digital Learning Commons',
    title: 'Course Notes, Assignments & Transcripts',
    titleAm: 'የኮርስ ማስታወሻዎች፣ ሥራዎችና ትራንስክሪፕቶች',
    subtitle: 'Download Ethiopian national curriculum study guides and print weighted semester transcripts.',
  },
] as const;

const COURSE_CATEGORIES = [
  {
    id: 'lower',
    title: 'Lower Primary',
    subtitle: 'Grades 1 – 4',
    count: '8 courses',
    description: 'Foundational literacy in English & Amharic, numeracy, environmental science, and moral formation.',
    icon: BookOpen,
    section: 'courses' as PortalSection,
  },
  {
    id: 'upper',
    title: 'Upper Primary',
    subtitle: 'Grades 5 – 6',
    count: '9 courses',
    description: 'Core mathematics, integrated sciences, social studies, ICT basics, and civic responsibility.',
    icon: GraduationCap,
    section: 'courses' as PortalSection,
  },
  {
    id: 'middle',
    title: 'Middle School',
    subtitle: 'Grades 7 – 8',
    count: '10 courses',
    description: 'Full Ethiopian Grade 8 national exam preparation across Physics, Chemistry, Biology, Math, and Languages.',
    icon: Library,
    section: 'courses' as PortalSection,
  },
  {
    id: 'exams',
    title: 'Grade 8 Regional Exams',
    subtitle: 'Ministry Assessment',
    count: 'Assignments',
    description: 'Practice problem sets, model examination schedules, and teacher feedback preparing candidates for the Addis Ababa regional exam.',
    icon: ClipboardCheck,
    section: 'assignments' as PortalSection,
  },
  {
    id: 'transcripts',
    title: 'Student Transcripts',
    subtitle: 'Academic Records',
    count: 'Sem 1 & 2',
    description: 'Weighted term averages, class standing, conduct grades, CSV downloads, and print-ready official sheets.',
    icon: Calendar,
    section: 'transcripts' as PortalSection,
  },
  {
    id: 'clubs',
    title: 'Clubs & Reading Contests',
    subtitle: 'Student Life',
    count: '4 programs',
    description: 'Debate society, annual Science & Technology Exhibition, ICT spreadsheets club, and chapel service leaders.',
    icon: Trophy,
    section: 'announcements' as PortalSection,
  },
];

export function LandingPage({
  language,
  theme,
  rememberedUsername,
  onToggleLanguage,
  onToggleTheme,
  onOpenLogin,
  onInlineLogin,
  onEnterPortal,
  announcements,
  calendarEvents,
}: LandingPageProps) {
  const isAm = language === 'am';
  const [slideIdx, setSlideIdx] = useState(0);
  const [courseQuery, setCourseQuery] = useState('');

  const [username, setUsername] = useState(rememberedUsername);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(Boolean(rememberedUsername));
  const [loginError, setLoginError] = useState<string | null>(null);

  const slide = HERO_SLIDES[slideIdx];
  const upcomingEvents = calendarEvents.slice(0, 4);
  const recentAnnouncements = announcements.slice(0, 3);

  const handleHeroSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const u = username.trim();
    if (!u || !password) {
      setLoginError(isAm ? 'እባክዎ የተጠቃሚ ስም እና የይለፍ ቃል ያስገቡ።' : 'Enter your username and password.');
      return;
    }
    setLoginError(null);
    const err = await onInlineLogin({ username: u, password, remember });
    if (err) {
      setLoginError(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-[#0F1E33] dark:bg-[#0B1220] dark:text-[#E6ECF5]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#DCE2EC] bg-white/95 backdrop-blur-sm dark:border-[#1E2C45] dark:bg-[#0E1729]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Official School Logo + Wordmark */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          >
            <SchoolCrest className="h-9 w-9 shrink-0" />
            <span className="font-display text-lg font-semibold tracking-tight text-[#0F3D6E] dark:text-white">
              {SCHOOL_INFO.name}
            </span>
          </a>

          {/* Zone 2: 4 single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#42546A] md:flex dark:text-[#A8B6CC]"
          >
            <a
              href="#categories"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0F3D6E] hover:underline hover:underline-offset-4 dark:hover:text-white"
            >
              {isAm ? 'ትምህርቶች' : 'Courses'}
            </a>
            <a
              href="#calendar"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0F3D6E] hover:underline hover:underline-offset-4 dark:hover:text-white"
            >
              {isAm ? 'ቀን መቁጠሪያ' : 'Calendar'}
            </a>
            <a
              href="#announcements"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0F3D6E] hover:underline hover:underline-offset-4 dark:hover:text-white"
            >
              {isAm ? 'ማስታወቂያዎች' : 'Announcements'}
            </a>
            <a
              href="#mission"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0F3D6E] hover:underline hover:underline-offset-4 dark:hover:text-white"
            >
              {isAm ? 'ተልዕኮ' : 'Mission'}
            </a>
          </nav>

          {/* Zone 3: 1 primary action button -> Login Page */}
          <button
            type="button"
            onClick={onOpenLogin}
            className="shrink-0 whitespace-nowrap rounded-lg bg-[#0F3D6E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#134B87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D6E] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
          >
            {isAm ? 'ግባ' : 'Log in'}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Cognitio / GYA eLearning Hero Slider + Floating Sign-In Card */}
        <section className="relative overflow-hidden border-b border-[#DCE2EC] bg-[#0F3D6E] dark:border-[#1E2C45]">
          <div className="absolute inset-0">
            <ResilientImage
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover"
              fallbackLabel={SCHOOL_INFO.fullName}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#081F38]/92 via-[#0F3D6E]/78 to-[#081F38]/85" />
          </div>

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 lg:grid-cols-12 lg:py-20">
            {/* Left Slide Content */}
            <div className="text-white lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#E6C57E]">
                {slide.kicker}
              </p>
              <h1 className="font-display mt-3 max-w-xl text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-white">
                {isAm ? slide.titleAm : slide.title}
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                {slide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onEnterPortal('courses')}
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#D4A853] px-5 py-2.5 text-sm font-semibold text-[#0B1929] transition-colors hover:bg-[#E2BC6D]"
                >
                  {isAm ? 'ኮርሶችን ዳስስ' : 'Browse Courses'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  {isAm ? 'ሙሉ የመግቢያ ገጽ' : 'Full Login Page'}
                </button>
              </div>

              {/* Slide Controls */}
              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:bg-white/25"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setSlideIdx(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIdx ? 'w-7 bg-[#D4A853]' : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:bg-white/25"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Embedded eLearning Login Card (Cognitio Front Page Signature) */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/20 bg-white p-6 text-[#0F1E33] shadow-lg sm:p-7 dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-[#E6ECF5]">
                <div className="flex items-center gap-3 border-b border-[#E2E6EE] pb-4 dark:border-[#1E2C45]">
                  <SchoolCrest className="h-9 w-9 shrink-0" />
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#0F3D6E] dark:text-white">
                      {isAm ? 'የፖርታል መግቢያ' : 'Student & Staff Login'}
                    </h2>
                    <p className="text-[11px] text-[#5C6E85] dark:text-[#8E9EB5]">
                      {SCHOOL_INFO.academicYear}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleHeroSignIn} className="mt-4 space-y-3" noValidate>
                  {loginError && (
                    <p role="alert" className="text-xs font-medium text-[#B91C1C] dark:text-[#F87171]">
                      {loginError}
                    </p>
                  )}
                  <div>
                    <label htmlFor="hero-username" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                      {isAm ? 'የተጠቃሚ ስም / መታወቂያ' : 'Username / Student ID'}
                    </label>
                    <input
                      id="hero-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="SMR-2026-0842"
                      className="mt-1 min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] px-3 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="hero-password" className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
                      {isAm ? 'የይለፍ ቃል' : 'Password'}
                    </label>
                    <div className="relative mt-1">
                      <input
                        id="hero-password"
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="min-h-10 w-full rounded-lg border border-[#CBD3DF] bg-[#F8FAFC] pl-3 pr-10 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#2B3D5A] dark:bg-[#0B1220] dark:text-white"
                      />
                      <button
                        type="button"
                        aria-label={showPass ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPass((p) => !p)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5C6E85] hover:text-[#0F3D6E] dark:text-[#8E9EB5]"
                      >
                        {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <label className="flex items-center gap-1.5 text-[#5C6E85] dark:text-[#8E9EB5]">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-[#CBD3DF] accent-[#0F3D6E]"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={onOpenLogin}
                      className="font-medium text-[#0B63B8] hover:underline dark:text-[#D4A853]"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="min-h-10 w-full rounded-lg bg-[#0F3D6E] py-2 text-sm font-semibold text-white transition-colors hover:bg-[#134B87] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
                  >
                    {isAm ? 'ግባ' : 'Log in'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Moodle Front-Page Course Search Strip */}
        <section className="border-b border-[#DCE2EC] bg-white py-5 dark:border-[#1E2C45] dark:bg-[#0E1729]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onEnterPortal('courses');
            }}
            className="mx-auto flex max-w-6xl flex-col gap-3 px-6 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6E85]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={courseQuery}
                onChange={(e) => setCourseQuery(e.target.value)}
                placeholder={isAm ? 'ኮርስ፣ የትምህርት ዓይነት ወይም መምህር ፈልግ...' : 'Search courses, subjects, or teachers (e.g. Physics, Grade 8)...'}
                className="min-h-11 w-full rounded-lg border border-[#CBD3DF] bg-[#F4F6F9] pl-10 pr-4 text-sm text-[#0F1E33] focus:border-[#0F3D6E] focus:bg-white focus:outline-none dark:border-[#24344F] dark:bg-[#111B2E] dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="min-h-11 shrink-0 whitespace-nowrap rounded-lg bg-[#0F3D6E] px-6 text-sm font-medium text-white transition-colors hover:bg-[#134B87] dark:bg-[#D4A853] dark:text-[#0B1220]"
            >
              {isAm ? 'ፈልግ' : 'Search Courses'}
            </button>
          </form>
        </section>

        {/* Course Categories Grid (elearning.gyaschool.net / Cognitio style) */}
        <section id="categories" className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col justify-between gap-3 border-b border-[#DCE2EC] pb-4 sm:flex-row sm:items-end dark:border-[#1E2C45]">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#0F3D6E] sm:text-3xl dark:text-white">
                {isAm ? 'የኮርስ ምድቦች' : 'Course Categories'}
              </h2>
              <p className="mt-1 text-sm text-[#5C6E85] dark:text-[#98A8C0]">
                Structured digital learning paths across primary and middle school levels.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnterPortal('courses')}
              className="self-start whitespace-nowrap text-xs font-semibold text-[#0B63B8] hover:underline sm:self-auto dark:text-[#D4A853]"
            >
              View all courses
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COURSE_CATEGORIES.map(({ id, title, subtitle, count, description, icon: Icon, section }) => (
              <button
                key={id}
                type="button"
                onClick={() => onEnterPortal(section)}
                className="group flex flex-col justify-between rounded-xl border border-[#DCE2EC] bg-white p-6 text-left transition-colors hover:border-[#0F3D6E]/45 dark:border-[#1E2C45] dark:bg-[#111B2E] dark:hover:border-[#D4A853]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Icon className="h-5 w-5 text-[#0F3D6E] dark:text-[#D4A853]" aria-hidden="true" />
                    <span className="font-mono tabular-nums text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {count}
                    </span>
                  </div>
                  <p className="mt-4 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">{subtitle}</p>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[#0F3D6E] group-hover:underline group-hover:underline-offset-4 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C6E85] dark:text-[#98A8C0]">
                    {description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B63B8] dark:text-[#D4A853]">
                  Open section
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Site Announcements & Academic Calendar */}
        <section className="border-t border-[#DCE2EC] bg-white py-16 dark:border-[#1E2C45] dark:bg-[#0E1729]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
            <div id="announcements" className="lg:col-span-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#DCE2EC] pb-3.5 dark:border-[#1E2C45]">
                <h2 className="font-display text-2xl font-semibold text-[#0F3D6E] dark:text-white">
                  {isAm ? 'የትምህርት ቤቱ ማስታወቂያዎች' : 'Site Announcements'}
                </h2>
                <button
                  type="button"
                  onClick={() => onEnterPortal('announcements')}
                  className="whitespace-nowrap text-xs font-medium text-[#0B63B8] hover:underline dark:text-[#D4A853]"
                >
                  All notices
                </button>
              </div>
              <div className="divide-y divide-[#DCE2EC] dark:divide-[#1E2C45]">
                {recentAnnouncements.map((ann) => (
                  <article key={ann.id} className="py-5">
                    <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      <span className="font-mono tabular-nums">{ann.date}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{ann.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{ann.author}</span>
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-[#0F3D6E] dark:text-white">
                      {isAm ? ann.titleAm : ann.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C6E85] dark:text-[#98A8C0]">
                      {isAm ? ann.bodyAm : ann.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div id="calendar" className="lg:col-span-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#DCE2EC] pb-3.5 dark:border-[#1E2C45]">
                <h2 className="font-display text-2xl font-semibold text-[#0F3D6E] dark:text-white">
                  {isAm ? 'የትምህርት ቀን መቁጠሪያ' : 'Academic Calendar'}
                </h2>
                <button
                  type="button"
                  onClick={() => onEnterPortal('calendar')}
                  className="whitespace-nowrap text-xs font-medium text-[#0B63B8] hover:underline dark:text-[#D4A853]"
                >
                  Full schedule
                </button>
              </div>
              <div className="divide-y divide-[#DCE2EC] dark:divide-[#1E2C45]">
                {upcomingEvents.map((ev) => (
                  <div key={ev.id} className="flex items-start justify-between gap-5 py-5">
                    <div className="min-w-0">
                      <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                        <span>{ev.term}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{ev.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{ev.location}</span>
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-[#0F3D6E] dark:text-white">
                        {isAm ? ev.titleAm : ev.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#5C6E85] dark:text-[#98A8C0]">
                        {ev.description}
                      </p>
                    </div>
                    <time className="font-mono tabular-nums shrink-0 whitespace-nowrap pt-0.5 text-xs font-medium text-[#0F3D6E] dark:text-[#D4A853]">
                      {ev.date}
                    </time>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Institutional Mission Band */}
        <section id="mission" className="bg-[#0F3D6E] py-16 text-white dark:bg-[#0D1A2E]">
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <SchoolCrest className="h-16 w-16 rounded-lg bg-white/95 p-1.5 shadow-sm" />
            <p className="mt-5 text-xs font-medium tracking-wide text-[#E6C57E]">
              Our Institutional Mission
            </p>
            <blockquote className="font-display mt-3 text-2xl leading-snug font-medium text-white md:text-3xl">
              “{SCHOOL_INFO.missionAm}”
            </blockquote>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
              {SCHOOL_INFO.missionEn}
            </p>
          </div>
        </section>
      </main>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-[#DCE2EC] bg-[#F4F6F9] py-12 dark:border-[#1E2C45] dark:bg-[#0B1220]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-[#DCE2EC] pb-8 md:grid-cols-3 dark:border-[#1E2C45]">
            <div>
              <div className="flex items-center gap-2.5">
                <SchoolCrest className="h-8 w-8 shrink-0" />
                <p className="font-display text-lg font-semibold text-[#0F3D6E] dark:text-white">
                  {SCHOOL_INFO.fullName}
                </p>
              </div>
              <p className="mt-2 text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
                {SCHOOL_INFO.fullNameAm}
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#42546A] dark:text-[#A8B6CC]">
              <p className="font-semibold text-[#0F3D6E] dark:text-white">Contact</p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#0F3D6E] dark:text-[#D4A853]" aria-hidden="true" />
                <span>{SCHOOL_INFO.poBox}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#0F3D6E] dark:text-[#D4A853]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{SCHOOL_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#0F3D6E] dark:text-[#D4A853]" aria-hidden="true" />
                <span>{SCHOOL_INFO.email}</span>
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#42546A] dark:text-[#A8B6CC]">
              <p className="font-semibold text-[#0F3D6E] dark:text-white">Quick Links</p>
              <div className="flex flex-col items-start gap-1.5">
                <button type="button" onClick={onOpenLogin} className="hover:text-[#0F3D6E] hover:underline dark:hover:text-white">
                  Log in to Portal
                </button>
                <button type="button" onClick={() => onEnterPortal('transcripts')} className="hover:text-[#0F3D6E] hover:underline dark:hover:text-white">
                  Student Transcripts
                </button>
                <button type="button" onClick={() => onEnterPortal('courses')} className="hover:text-[#0F3D6E] hover:underline dark:hover:text-white">
                  Courses & Curriculum
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#5C6E85] sm:flex-row sm:items-center dark:text-[#8E9EB5]">
            <p>© {new Date().getFullYear()} {SCHOOL_INFO.fullName}. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onToggleLanguage}
                className="whitespace-nowrap font-medium text-[#42546A] hover:text-[#0F3D6E] dark:text-[#A8B6CC] dark:hover:text-white"
              >
                {language === 'en' ? 'አማርኛ' : 'English'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#42546A] hover:text-[#0F3D6E] dark:text-[#A8B6CC] dark:hover:text-white"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Dark mode
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    Light mode
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
