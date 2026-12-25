import { ArrowRight, BookOpen, Calendar, ClipboardList } from 'lucide-react';
import {
  COURSES,
  WEEKLY_TIMETABLE,
  getAttendanceSummary,
  getLetterGrade,
  getStudentAverage,
  getStudentRank,
} from '../data/schoolData';
import type {
  Announcement,
  Assignment,
  AttendanceDay,
  CalendarEvent,
  Language,
  PortalSection,
  StudentRecord,
  UserRole,
} from '../types/portal';

interface OverviewViewProps {
  role: UserRole;
  language: Language;
  students: StudentRecord[];
  activeStudent: StudentRecord;
  assignments: Assignment[];
  attendanceDays: AttendanceDay[];
  calendarEvents: CalendarEvent[];
  announcements: Announcement[];
  completedLessonIds: string[];
  onNavigate: (section: PortalSection) => void;
}

export function OverviewView({
  role,
  language,
  students,
  activeStudent,
  assignments,
  attendanceDays,
  calendarEvents,
  announcements,
  completedLessonIds,
  onNavigate,
}: OverviewViewProps) {
  const isAm = language === 'am';
  const totalLessons = COURSES.reduce((acc, c) => acc + c.lessons.length, 0);
  const completedCount = completedLessonIds.length;
  const avgScore = getStudentAverage(activeStudent, 'year');
  const rank = getStudentRank(students, activeStudent.id);
  const att = getAttendanceSummary(attendanceDays, activeStudent.id);
  const pendingAssignments = assignments.filter((a) => a.status === 'pending');
  const submittedAssignments = assignments.filter((a) => a.status === 'submitted');
  const pinnedAnnouncements = announcements.filter((a) => a.pinned).slice(0, 2);
  const nextEvents = calendarEvents.slice(0, 3);
  const mondaySchedule = WEEKLY_TIMETABLE.filter((s) => s.day === 'Mon');

  const greeting =
    role === 'admin'
      ? isAm
        ? 'እንኳን ደህና መጡ፣ አስተዳዳሪ'
        : 'Welcome back, Administrator'
      : role === 'teacher'
        ? isAm
          ? 'እንኳን ደህና መጡ፣ መምህር ቴዎድሮስ'
          : 'Welcome back, Mr. Tewodros'
        : role === 'parent'
          ? isAm
            ? `የ${activeStudent.fullNameAm} የትምህርት እድገት`
            : `${activeStudent.fullName} — Guardian Overview`
          : isAm
            ? `ሰላም፣ ${activeStudent.fullNameAm}`
            : `Good morning, ${activeStudent.fullName}`;

  const kpis =
    role === 'teacher' || role === 'admin'
      ? [
          {
            label: isAm ? 'ተማሪዎች (8ኛ ሀ)' : 'Section Roster',
            value: `${students.length} Students`,
            detail: 'Grade 8 · Section A',
          },
          {
            label: isAm ? 'ለእርማት የቀረቡ' : 'Awaiting Grading',
            value: `${submittedAssignments.length}`,
            detail: `${pendingAssignments.length} still pending`,
          },
          {
            label: isAm ? 'የክፍል አማካይ' : 'Section Average',
            value: `${(
              students.reduce((sum, s) => sum + getStudentAverage(s, 'year'), 0) / students.length
            ).toFixed(1)}%`,
            detail: 'Weighted annual average',
          },
          {
            label: isAm ? 'የመገኘት ምጣኔ' : 'Attendance Rate',
            value: `${att.rate.toFixed(0)}%`,
            detail: 'Current 10-day window',
          },
        ]
      : [
          {
            label: isAm ? 'አማካይ ውጤት' : 'Weighted Average',
            value: `${avgScore.toFixed(1)}%`,
            detail: `Grade ${getLetterGrade(avgScore)} · Sem 1 & 2`,
          },
          {
            label: isAm ? 'የክፍል ደረጃ' : 'Class Standing',
            value: `${rank} / ${students.length}`,
            detail: `${activeStudent.gradeLevel} · ${activeStudent.section}`,
          },
          {
            label: isAm ? 'መገኘት' : 'Attendance Rate',
            value: `${att.rate.toFixed(0)}%`,
            detail: `${att.present} present · ${att.late} late · ${att.absent} absent`,
          },
          {
            label: isAm ? 'የተጠናቀቁ ትምህርቶች' : 'Course Progress',
            value: `${completedCount} / ${totalLessons}`,
            detail: `${Math.round((completedCount / totalLessons) * 100)}% of active units`,
          },
        ];

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6EE] pb-6 sm:flex-row sm:items-end dark:border-[#1E2C45]">
        <div>
          <p className="text-xs font-medium text-[#93681C] dark:text-[#D4A853]">
            <span>{activeStudent.academicYear}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>First Semester</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="font-mono">{activeStudent.id}</span>
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[#102A43] sm:text-3xl dark:text-white">
            {greeting}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD3DF] bg-white px-4 py-2 text-xs font-medium text-[#102A43] transition-colors hover:bg-[#F1F4F9] dark:border-[#24344F] dark:bg-[#111B2E] dark:text-[#E6ECF5] dark:hover:bg-[#182640]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#93681C] dark:text-[#D4A853]" aria-hidden="true" />
            {isAm ? 'ኮርሶችን እይ' : 'Browse Courses'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('transcripts')}
            className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
          >
            {isAm ? 'ትራንስክሪፕት እይ' : 'View Transcript'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Flat Hairline KPI Strip */}
      <div className="grid grid-cols-1 divide-y divide-[#E2E6EE] rounded-xl border border-[#E2E6EE] bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {kpis.map((item, idx) => (
          <div
            key={item.label}
            className={`p-5 ${
              idx > 0 ? 'lg:border-l lg:border-[#E2E6EE] dark:lg:border-[#1E2C45]' : ''
            } ${idx % 2 === 1 ? 'sm:border-l sm:border-[#E2E6EE] dark:sm:border-[#1E2C45]' : ''} ${
              idx >= 2 ? 'sm:border-t sm:border-[#E2E6EE] lg:border-t-0 dark:sm:border-[#1E2C45]' : ''
            }`}
          >
            <p className="text-xs font-medium text-[#5C6E85] dark:text-[#8E9EB5]">{item.label}</p>
            <p className="font-mono tabular-nums mt-2 text-2xl font-semibold text-[#102A43] dark:text-white">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Two-Column Main Workspace Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Assignments & Schedule */}
        <div className="space-y-8 lg:col-span-7">
          <section>
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E6EE] pb-3 dark:border-[#1E2C45]">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#102A43] dark:text-white">
                <ClipboardList className="h-4 w-4 text-[#93681C] dark:text-[#D4A853]" aria-hidden="true" />
                {role === 'teacher'
                  ? isAm
                    ? 'ለእርማት የቀረቡ ሥራዎች'
                    : 'Assignments Queue'
                  : isAm
                    ? 'ቀጣይ የቤት ሥራዎች'
                    : 'Upcoming Assignments'}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('assignments')}
                className="whitespace-nowrap text-xs font-medium text-[#42546A] hover:text-[#102A43] dark:text-[#A8B6CC] dark:hover:text-[#D4A853]"
              >
                {isAm ? 'ሁሉንም እይ' : 'View all'}
              </button>
            </div>
            <div className="divide-y divide-[#E2E6EE] rounded-b-xl border-x border-b border-[#E2E6EE] bg-white dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
              {(role === 'teacher'
                ? [...submittedAssignments, ...pendingAssignments]
                : pendingAssignments
              )
                .slice(0, 4)
                .map((asg) => {
                  const course = COURSES.find((c) => c.id === asg.courseId);
                  return (
                    <div
                      key={asg.id}
                      className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                          <span>{course?.name}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">Due {asg.dueDate}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{asg.maxPoints} pts</span>
                        </p>
                        <p className="mt-1 truncate text-sm font-medium text-[#102A43] dark:text-white">
                          {asg.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('assignments')}
                        className={`shrink-0 self-start whitespace-nowrap text-xs font-medium underline underline-offset-4 sm:self-auto ${
                          asg.status === 'submitted'
                            ? 'text-[#15803D] dark:text-[#4ADE80]'
                            : 'text-[#B45309] dark:text-[#FBBF24]'
                        }`}
                      >
                        {asg.status === 'submitted' ? 'Submitted — Grade' : 'Pending — Open'}
                      </button>
                    </div>
                  );
                })}
              {pendingAssignments.length === 0 && submittedAssignments.length === 0 && (
                <div className="px-5 py-8 text-center text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
                  All assignments are graded and up to date.
                </div>
              )}
            </div>
          </section>

          {/* Daily Timetable */}
          <section>
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E6EE] pb-3 dark:border-[#1E2C45]">
              <h3 className="text-sm font-semibold text-[#102A43] dark:text-white">
                {isAm ? 'የሰኞ ክፍለ ጊዜ ሰሌዳ' : 'Today’s Timetable (Monday Schedule)'}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="whitespace-nowrap text-xs font-medium text-[#42546A] hover:text-[#102A43] dark:text-[#A8B6CC] dark:hover:text-[#D4A853]"
              >
                {isAm ? 'ኮርሶችን እይ' : 'Courses'}
              </button>
            </div>
            <div className="overflow-x-auto rounded-b-xl border-x border-b border-[#E2E6EE] bg-white dark:border-[#1E2C45] dark:bg-[#111B2E]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E2E6EE] bg-[#F8F9FB] text-xs font-medium text-[#5C6E85] dark:border-[#1E2C45] dark:bg-[#0E1729] dark:text-[#8E9EB5]">
                  <tr>
                    <th className="px-5 py-2.5">Period</th>
                    <th className="px-4 py-2.5">Time</th>
                    <th className="px-4 py-2.5">Subject</th>
                    <th className="px-5 py-2.5 text-right">Room</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6EE] dark:divide-[#1E2C45]">
                  {mondaySchedule.map((slot) => {
                    const course = COURSES.find((c) => c.id === slot.courseId);
                    return (
                      <tr
                        key={`${slot.day}-${slot.period}`}
                        className="transition-colors hover:bg-[#F8F9FB] dark:hover:bg-[#16243D]/60"
                      >
                        <td className="font-mono tabular-nums px-5 py-3 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                          P{slot.period}
                        </td>
                        <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3 text-xs text-[#42546A] dark:text-[#A8B6CC]">
                          {slot.time}
                        </td>
                        <td className="px-4 py-3 font-medium text-[#102A43] dark:text-white">
                          {isAm ? course?.nameAm : course?.name}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 text-right text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                          {slot.room}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right: Pinned Announcements & Calendar */}
        <div className="space-y-8 lg:col-span-5">
          <section>
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E6EE] pb-3 dark:border-[#1E2C45]">
              <h3 className="text-sm font-semibold text-[#102A43] dark:text-white">
                {isAm ? 'ዋና ማስታወቂያዎች' : 'Pinned Bulletins'}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('announcements')}
                className="whitespace-nowrap text-xs font-medium text-[#42546A] hover:text-[#102A43] dark:text-[#A8B6CC] dark:hover:text-[#D4A853]"
              >
                {isAm ? 'ሁሉንም' : 'All notices'}
              </button>
            </div>
            <div className="divide-y divide-[#E2E6EE] rounded-b-xl border-x border-b border-[#E2E6EE] bg-white dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
              {pinnedAnnouncements.map((ann) => (
                <article key={ann.id} className="px-5 py-4">
                  <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                    <span className="font-mono tabular-nums">{ann.date}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{ann.category}</span>
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-[#102A43] dark:text-white">
                    {isAm ? ann.titleAm : ann.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C6E85] dark:text-[#98A8C0]">
                    {isAm ? ann.bodyAm : ann.body}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E6EE] pb-3 dark:border-[#1E2C45]">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#102A43] dark:text-white">
                <Calendar className="h-4 w-4 text-[#93681C] dark:text-[#D4A853]" aria-hidden="true" />
                {isAm ? 'ቀጣይ ኩነቶች' : 'Upcoming Dates'}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('calendar')}
                className="whitespace-nowrap text-xs font-medium text-[#42546A] hover:text-[#102A43] dark:text-[#A8B6CC] dark:hover:text-[#D4A853]"
              >
                {isAm ? 'ቀን መቁጠሪያ' : 'Calendar'}
              </button>
            </div>
            <div className="divide-y divide-[#E2E6EE] rounded-b-xl border-x border-b border-[#E2E6EE] bg-white dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
              {nextEvents.map((ev) => (
                <div key={ev.id} className="flex items-start justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {ev.category} · {ev.location}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#102A43] dark:text-white">
                      {isAm ? ev.titleAm : ev.title}
                    </p>
                  </div>
                  <time className="font-mono tabular-nums shrink-0 text-xs text-[#42546A] dark:text-[#D4A853]">
                    {ev.date}
                  </time>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
