import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Circle, Download, Search } from 'lucide-react';
import { COURSES } from '../data/schoolData';
import type { Course, Language } from '../types/portal';

interface CoursesViewProps {
  language: Language;
  completedLessonIds: string[];
  bookmarkedCourseIds: string[];
  onToggleLesson: (lessonId: string) => void;
  onToggleBookmark: (courseId: string) => void;
  onNotify: (msg: string) => void;
}

const DEPARTMENTS: Array<'All' | Course['department']> = [
  'All',
  'Sciences',
  'Mathematics',
  'Languages',
  'Humanities',
  'Values & Tech',
];

export function CoursesView({
  language,
  completedLessonIds,
  bookmarkedCourseIds,
  onToggleLesson,
  onToggleBookmark,
  onNotify,
}: CoursesViewProps) {
  const isAm = language === 'am';
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState<'All' | Course['department']>('All');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchDept = department === 'All' || course.department === department;
      const matchSearch =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.nameAm.includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.teacher.toLowerCase().includes(q);
      return matchDept && matchSearch;
    });
  }, [department, search]);

  const activeCourse =
    filtered.find((c) => c.id === selectedCourseId) ?? filtered[0] ?? COURSES[0];

  const downloadStudyGuide = (course: Course) => {
    const lines = [
      `SAINT MARIA RUBATTO CATHOLIC SCHOOL — STUDY GUIDE`,
      `Course: ${course.name} (${course.code})`,
      `Department: ${course.department}`,
      `Instructor: ${course.teacher}`,
      `Room: ${course.room}`,
      ``,
      course.description,
      ``,
      ...course.lessons.flatMap((l, idx) => [
        `${idx + 1}. ${l.title} (${l.durationMinutes} min)`,
        `   Summary: ${l.summary}`,
        `   Key Takeaways:`,
        ...l.keyTakeaways.map((k) => `   - ${k}`),
        `   Study Note: ${l.studyNote}`,
        ``,
      ]),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.code.toLowerCase()}_study_guide.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded study guide for ${course.name}.`);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6E85]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAm ? 'ኮርስ ወይም መምህር ፈልግ...' : 'Search course, code, or teacher...'}
            className="min-h-10 w-full rounded-lg border border-[#E2E6EE] bg-white pl-9 pr-3 text-sm text-[#102A43] placeholder:text-[#7B8BA0] focus:border-[#102A43] focus:outline-none dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-white dark:placeholder:text-[#6B7C96] dark:focus:border-[#D4A853]"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#EEF1F6] p-1 dark:bg-[#142036]">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDepartment(dept)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                department === dept
                  ? 'bg-white text-[#102A43] shadow-xs dark:bg-[#0E1729] dark:text-[#D4A853]'
                  : 'text-[#5C6E85] hover:text-[#102A43] dark:text-[#8E9EB5] dark:hover:text-white'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Split Master-Detail LMS Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Course List */}
        <div className="space-y-2 lg:col-span-4">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#E2E6EE] bg-white p-6 text-center text-sm text-[#5C6E85] dark:border-[#1E2C45] dark:bg-[#111B2E] dark:text-[#8E9EB5]">
              No courses match your search filter.
            </div>
          ) : (
            <div className="divide-y divide-[#E2E6EE] overflow-hidden rounded-xl border border-[#E2E6EE] bg-white dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
              {filtered.map((course) => {
                const done = course.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
                const isSelected = activeCourse.id === course.id;
                const isBookmarked = bookmarkedCourseIds.includes(course.id);

                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setSelectedCourseId(course.id)}
                    className={`flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#102A43] text-white dark:bg-[#1D3152]'
                        : 'hover:bg-[#F8F9FB] dark:hover:bg-[#16243D]/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-xs ${
                          isSelected ? 'text-white/75' : 'text-[#5C6E85] dark:text-[#8E9EB5]'
                        }`}
                      >
                        <span className="font-mono">{course.code}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{course.department}</span>
                      </p>
                      <p
                        className={`mt-0.5 truncate text-sm font-semibold ${
                          isSelected ? 'text-white' : 'text-[#102A43] dark:text-white'
                        }`}
                      >
                        {isAm ? course.nameAm : course.name}
                      </p>
                      <p
                        className={`mt-1 truncate text-xs ${
                          isSelected ? 'text-white/80' : 'text-[#5C6E85] dark:text-[#8E9EB5]'
                        }`}
                      >
                        {course.teacher}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`font-mono tabular-nums text-xs ${
                          isSelected ? 'text-[#D4A853]' : 'text-[#42546A] dark:text-[#A8B6CC]'
                        }`}
                      >
                        {done}/{course.lessons.length}
                      </span>
                      {isBookmarked && (
                        <Bookmark
                          className={`h-3.5 w-3.5 fill-current ${
                            isSelected ? 'text-[#D4A853]' : 'text-[#93681C] dark:text-[#D4A853]'
                          }`}
                          aria-label="Bookmarked"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Course Detail */}
        <div className="rounded-xl border border-[#E2E6EE] bg-white p-6 lg:col-span-8 dark:border-[#1E2C45] dark:bg-[#111B2E]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6EE] pb-5 sm:flex-row sm:items-start dark:border-[#1E2C45]">
            <div>
              <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                <span className="font-mono">{activeCourse.code}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{activeCourse.department}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{activeCourse.room}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeCourse.periodsPerWeek} periods/week</span>
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-semibold text-[#102A43] dark:text-white">
                {isAm ? activeCourse.nameAm : activeCourse.name}
              </h2>
              <p className="mt-1 text-sm text-[#42546A] dark:text-[#A8B6CC]">
                Instructor: {activeCourse.teacher}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleBookmark(activeCourse.id)}
                className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E6EE] bg-white px-3 py-1.5 text-xs font-medium text-[#102A43] hover:bg-[#F1F4F9] dark:border-[#24344F] dark:bg-[#0E1729] dark:text-[#E6ECF5] dark:hover:bg-[#182640]"
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${
                    bookmarkedCourseIds.includes(activeCourse.id)
                      ? 'fill-[#93681C] text-[#93681C] dark:fill-[#D4A853] dark:text-[#D4A853]'
                      : ''
                  }`}
                  aria-hidden="true"
                />
                {bookmarkedCourseIds.includes(activeCourse.id) ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => downloadStudyGuide(activeCourse)}
                className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#102A43] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Study Guide
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#42546A] dark:text-[#B4C1D6]">
            {activeCourse.description}
          </p>

          <div className="mt-6">
            <h3 className="text-xs font-semibold tracking-wide text-[#5C6E85] dark:text-[#8E9EB5]">
              Lesson Modules ({activeCourse.lessons.filter((l) => completedLessonIds.includes(l.id)).length} of {activeCourse.lessons.length} completed)
            </h3>

            <div className="mt-3 divide-y divide-[#E2E6EE] dark:divide-[#1E2C45]">
              {activeCourse.lessons.map((lesson) => {
                const isDone = completedLessonIds.includes(lesson.id);
                return (
                  <div key={lesson.id} className="py-5 first:pt-2 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h4 className="text-base font-semibold text-[#102A43] dark:text-white">
                          {lesson.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                          <span className="font-mono tabular-nums">{lesson.durationMinutes} min</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{isDone ? 'Completed' : 'In progress'}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleLesson(lesson.id)}
                        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          isDone
                            ? 'bg-[#EAF6EE] text-[#15803D] dark:bg-[#143022] dark:text-[#4ADE80]'
                            : 'border border-[#E2E6EE] bg-[#F8F9FB] text-[#42546A] hover:text-[#102A43] dark:border-[#24344F] dark:bg-[#0E1729] dark:text-[#A8B6CC]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {isDone ? 'Completed' : 'Mark complete'}
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-[#42546A] dark:text-[#B4C1D6]">
                      {lesson.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#42546A] dark:text-[#A8B6CC]">
                      {lesson.keyTakeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#93681C] dark:bg-[#D4A853]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 rounded-lg bg-[#F8F9FB] px-3.5 py-2.5 text-xs leading-relaxed text-[#42546A] dark:bg-[#0E1729] dark:text-[#98A8C0]">
                      <span className="font-semibold text-[#102A43] dark:text-white">Teacher Note: </span>
                      {lesson.studyNote}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
