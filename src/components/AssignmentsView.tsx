import { useMemo, useState } from 'react';
import { Check, Send } from 'lucide-react';
import { COURSES } from '../data/schoolData';
import type { Assignment, AssignmentStatus, Language, UserRole } from '../types/portal';

interface AssignmentsViewProps {
  role: UserRole;
  language: Language;
  assignments: Assignment[];
  onSubmitAssignment: (id: string, text: string, fileName?: string) => void;
  onGradeAssignment: (id: string, score: number, feedback: string) => void;
}

export function AssignmentsView({
  role,
  language,
  assignments,
  onSubmitAssignment,
  onGradeAssignment,
}: AssignmentsViewProps) {
  const isAm = language === 'am';
  const [filter, setFilter] = useState<'all' | AssignmentStatus>('all');
  const [selectedId, setSelectedId] = useState<string>(assignments[0]?.id ?? '');
  const [submissionDraft, setSubmissionDraft] = useState('');
  const [attachedFile, setAttachedFile] = useState('');
  const [gradeScore, setGradeScore] = useState('');
  const [gradeFeedback, setGradeFeedback] = useState('');

  const filtered = useMemo(() => {
    if (filter === 'all') return assignments;
    return assignments.filter((a) => a.status === filter);
  }, [assignments, filter]);

  const active = filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? null;

  const handleSelect = (a: Assignment) => {
    setSelectedId(a.id);
    setSubmissionDraft(a.submissionText ?? '');
    setAttachedFile(a.submissionFileName ?? '');
    setGradeScore(a.score !== undefined ? String(a.score) : '');
    setGradeFeedback(a.teacherFeedback ?? '');
  };

  const statusText = (s: AssignmentStatus) => {
    if (s === 'graded') return { label: 'Graded', cls: 'text-[#15803D] dark:text-[#4ADE80]' };
    if (s === 'submitted') return { label: 'Submitted', cls: 'text-[#0369A1] dark:text-[#38BDF8]' };
    return { label: 'Pending', cls: 'text-[#B45309] dark:text-[#FBBF24]' };
  };

  const counts = {
    all: assignments.length,
    pending: assignments.filter((a) => a.status === 'pending').length,
    submitted: assignments.filter((a) => a.status === 'submitted').length,
    graded: assignments.filter((a) => a.status === 'graded').length,
  };

  return (
    <div className="space-y-6">
      {/* Segmented Status Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 rounded-lg bg-[#EEF1F6] p-1 dark:bg-[#142036]">
          {(['all', 'pending', 'submitted', 'graded'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === key
                  ? 'bg-white text-[#102A43] shadow-xs dark:bg-[#0E1729] dark:text-[#D4A853]'
                  : 'text-[#5C6E85] hover:text-[#102A43] dark:text-[#8E9EB5] dark:hover:text-white'
              }`}
            >
              {key} ({counts[key]})
            </button>
          ))}
        </div>

        <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
          {role === 'teacher'
            ? 'Teacher mode: select a submitted assignment to record a score and feedback.'
            : role === 'parent'
              ? 'Guardian mode: viewing read-only assignment progress and teacher remarks.'
              : 'Student mode: submit homework responses and review teacher feedback.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Queue */}
        <div className="divide-y divide-[#E2E6EE] overflow-hidden rounded-xl border border-[#E2E6EE] bg-white lg:col-span-5 dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
              No assignments in this category.
            </div>
          ) : (
            filtered.map((a) => {
              const course = COURSES.find((c) => c.id === a.courseId);
              const isSelected = active?.id === a.id;
              const st = statusText(a.status);
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => handleSelect(a)}
                  className={`flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#F1F4F9] dark:bg-[#182742]'
                      : 'hover:bg-[#F8F9FB] dark:hover:bg-[#16243D]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      <span>{isAm ? course?.nameAm : course?.name}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">Due {a.dueDate}</span>
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#102A43] dark:text-white">
                      {a.title}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className={`text-xs font-medium ${st.cls}`}>{st.label}</p>
                    <p className="font-mono tabular-nums mt-0.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {a.score !== undefined ? `${a.score}/${a.maxPoints}` : `${a.maxPoints} pts`}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detail / Submission / Grading Panel */}
        <div className="rounded-xl border border-[#E2E6EE] bg-white p-6 lg:col-span-7 dark:border-[#1E2C45] dark:bg-[#111B2E]">
          {!active ? (
            <p className="text-sm text-[#5C6E85] dark:text-[#8E9EB5]">
              Select an assignment to inspect details.
            </p>
          ) : (
            <div className="space-y-6">
              <div className="border-b border-[#E2E6EE] pb-4 dark:border-[#1E2C45]">
                <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                  <span>{COURSES.find((c) => c.id === active.courseId)?.name}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Due {active.dueDate}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{active.maxPoints} points</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className={statusText(active.status).cls}>{statusText(active.status).label}</span>
                </p>
                <h2 className="font-display mt-1.5 text-xl font-semibold text-[#102A43] dark:text-white">
                  {active.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#42546A] dark:text-[#B4C1D6]">
                  {active.description}
                </p>
              </div>

              {/* Existing submission */}
              {active.submissionText && (
                <div>
                  <h3 className="text-xs font-semibold text-[#5C6E85] dark:text-[#8E9EB5]">
                    Student Submission
                    {active.submittedAt ? ` · Sent ${active.submittedAt}` : ''}
                  </h3>
                  <p className="mt-2 rounded-lg bg-[#F8F9FB] p-4 text-sm leading-relaxed text-[#102A43] dark:bg-[#0E1729] dark:text-[#E6ECF5]">
                    {active.submissionText}
                  </p>
                  {active.submissionFileName && (
                    <p className="font-mono mt-2 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      Attachment: {active.submissionFileName}
                    </p>
                  )}
                </div>
              )}

              {/* Teacher Feedback Display */}
              {active.status === 'graded' && (
                <div className="rounded-lg border border-[#E2E6EE] bg-[#F8F9FB] p-4 dark:border-[#1E2C45] dark:bg-[#0E1729]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
                      Evaluated & Graded
                    </span>
                    <span className="font-mono tabular-nums text-lg font-semibold text-[#102A43] dark:text-white">
                      {active.score} / {active.maxPoints}
                    </span>
                  </div>
                  {active.teacherFeedback && (
                    <p className="mt-2 text-sm text-[#42546A] dark:text-[#B4C1D6]">
                      {active.teacherFeedback}
                    </p>
                  )}
                </div>
              )}

              {/* Student Submit Form */}
              {role === 'student' && active.status !== 'graded' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!submissionDraft.trim()) return;
                    onSubmitAssignment(active.id, submissionDraft.trim(), attachedFile.trim() || undefined);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="submission-response"
                      className="block text-xs font-medium text-[#102A43] dark:text-white"
                    >
                      Your Response / Summary
                    </label>
                    <textarea
                      id="submission-response"
                      rows={4}
                      value={submissionDraft}
                      onChange={(e) => setSubmissionDraft(e.target.value)}
                      placeholder="Write your solution steps, essay draft, or lab observations..."
                      className="mt-1.5 w-full rounded-lg border border-[#E2E6EE] bg-white p-3 text-sm text-[#102A43] placeholder:text-[#7B8BA0] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white dark:focus:border-[#D4A853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="submission-file"
                      className="block text-xs font-medium text-[#102A43] dark:text-white"
                    >
                      Reference Filename (optional)
                    </label>
                    <input
                      id="submission-file"
                      type="text"
                      value={attachedFile}
                      onChange={(e) => setAttachedFile(e.target.value)}
                      placeholder="e.g. physics_circuit_lab.pdf"
                      className="font-mono mt-1.5 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-xs text-[#102A43] placeholder:text-[#7B8BA0] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white dark:focus:border-[#D4A853]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    {active.status === 'submitted' ? 'Update Submission' : 'Submit Assignment'}
                  </button>
                </form>
              )}

              {/* Teacher Grading Form */}
              {role === 'teacher' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const numeric = Number(gradeScore);
                    if (Number.isNaN(numeric) || numeric < 0 || numeric > active.maxPoints) return;
                    onGradeAssignment(active.id, numeric, gradeFeedback.trim());
                  }}
                  className="space-y-4 border-t border-[#E2E6EE] pt-4 dark:border-[#1E2C45]"
                >
                  <h3 className="text-sm font-semibold text-[#102A43] dark:text-white">
                    Record Evaluation
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="grade-score"
                        className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]"
                      >
                        Score (0 – {active.maxPoints})
                      </label>
                      <input
                        id="grade-score"
                        type="number"
                        min={0}
                        max={active.maxPoints}
                        value={gradeScore}
                        onChange={(e) => setGradeScore(e.target.value)}
                        required
                        className="font-mono tabular-nums mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white dark:focus:border-[#D4A853]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="grade-feedback"
                        className="block text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]"
                      >
                        Teacher Feedback
                      </label>
                      <input
                        id="grade-feedback"
                        type="text"
                        value={gradeFeedback}
                        onChange={(e) => setGradeFeedback(e.target.value)}
                        placeholder="Constructive remark on work quality..."
                        className="mt-1 w-full rounded-lg border border-[#E2E6EE] bg-white px-3 py-2 text-sm text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#0E1729] dark:text-white dark:focus:border-[#D4A853]"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Save Grade
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
