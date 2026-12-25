import { Download, Printer } from 'lucide-react';
import {
  SCHOOL_INFO,
  getAttendanceSummary,
  getLetterGrade,
  getStudentAverage,
  getStudentRank,
} from '../data/schoolData';
import type { AttendanceDay, Language, StudentRecord, UserRole } from '../types/portal';
import { SchoolCrest } from './SchoolCrest';

interface TranscriptViewProps {
  role: UserRole;
  language: Language;
  students: StudentRecord[];
  activeStudent: StudentRecord;
  attendanceDays: AttendanceDay[];
  onSelectStudent: (studentId: string) => void;
  onUpdateGrade: (
    studentId: string,
    courseId: string,
    term: 'semester1' | 'semester2',
    value: number
  ) => void;
  onNotify: (msg: string) => void;
}

export function TranscriptView({
  role,
  language,
  students,
  activeStudent,
  attendanceDays,
  onSelectStudent,
  onUpdateGrade,
  onNotify,
}: TranscriptViewProps) {
  const isAm = language === 'am';
  const sem1Avg = getStudentAverage(activeStudent, 'sem1');
  const sem2Avg = getStudentAverage(activeStudent, 'sem2');
  const yearAvg = getStudentAverage(activeStudent, 'year');
  const rank = getStudentRank(students, activeStudent.id);
  const att = getAttendanceSummary(attendanceDays, activeStudent.id);

  const exportCsv = () => {
    const header = ['Subject', 'Periods', 'Semester 1', 'Semester 2', 'Annual Average', 'Letter Grade', 'Remarks'];
    const rows = activeStudent.grades.map((g) => {
      const avg = (g.semester1 + g.semester2) / 2;
      return [
        `"${g.subjectName}"`,
        g.creditHours,
        g.semester1,
        g.semester2,
        avg.toFixed(1),
        getLetterGrade(avg),
        `"${g.remarks}"`,
      ].join(',');
    });
    const footer = `\nWeighted Average,,${sem1Avg.toFixed(1)},${sem2Avg.toFixed(1)},${yearAvg.toFixed(1)},${getLetterGrade(yearAvg)},"Rank ${rank} of ${students.length}"`;
    const csv = [header.join(','), ...rows, footer].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeStudent.id}_transcript.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onNotify(`Exported CSV transcript for ${activeStudent.fullName}.`);
  };

  return (
    <div className="space-y-6">
      {/* Action Toolbar (hidden when printing) */}
      <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          {role === 'teacher' && (
            <label className="flex items-center gap-2 text-xs font-medium text-[#42546A] dark:text-[#A8B6CC]">
              <span>Student:</span>
              <select
                value={activeStudent.id}
                onChange={(e) => onSelectStudent(e.target.value)}
                className="min-h-9 rounded-lg border border-[#E2E6EE] bg-white px-3 text-xs font-medium text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#24344F] dark:bg-[#111B2E] dark:text-white"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.fullName} ({s.id})
                  </option>
                ))}
              </select>
            </label>
          )}
          <span className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
            {role === 'teacher'
              ? 'Teacher mode: edit any Semester 1 or 2 mark inline to recalculate averages.'
              : 'Preview, download CSV, or print an academic record copy.'}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD3DF] bg-white px-3.5 py-2 text-xs font-medium text-[#102A43] transition-colors hover:bg-[#F1F4F9] dark:border-[#24344F] dark:bg-[#111B2E] dark:text-[#E6ECF5] dark:hover:bg-[#182640]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#102A43] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D3C5B] dark:bg-[#D4A853] dark:text-[#0B1220] dark:hover:bg-[#E0B96B]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print Transcript
          </button>
        </div>
      </div>

      {/* Official Printable Transcript Document */}
      <article className="print-sheet rounded-xl border border-[#E2E6EE] bg-white p-6 sm:p-10 dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {/* Institutional Letterhead */}
        <header className="flex flex-col items-start justify-between gap-4 border-b border-[#102A43] pb-6 sm:flex-row sm:items-center dark:border-[#D4A853]/50">
          <div className="flex items-center gap-4">
            <SchoolCrest className="h-14 w-14 shrink-0" />
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight text-[#102A43] sm:text-2xl dark:text-white">
                {SCHOOL_INFO.fullName}
              </h2>
              <p className="text-sm text-[#42546A] dark:text-[#A8B6CC]">
                {SCHOOL_INFO.fullNameAm}
              </p>
              <p className="mt-0.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                {SCHOOL_INFO.poBox} · {SCHOOL_INFO.phone} · {SCHOOL_INFO.email}
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-semibold tracking-wide text-[#93681C] dark:text-[#D4A853]">
              Academic Transcript
            </p>
            <p className="font-mono tabular-nums mt-0.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
              {activeStudent.academicYear}
            </p>
          </div>
        </header>

        {/* Student Metadata Grid */}
        <section className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 border-b border-[#E2E6EE] pb-6 text-sm sm:grid-cols-4 dark:border-[#1E2C45]">
          <div>
            <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
              {isAm ? 'የተማሪ ስም' : 'Student Name'}
            </p>
            <p className="mt-0.5 font-semibold text-[#102A43] dark:text-white">
              {isAm ? activeStudent.fullNameAm : activeStudent.fullName}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
              {isAm ? 'መታወቂያ ቁጥር' : 'Student ID'}
            </p>
            <p className="font-mono tabular-nums mt-0.5 font-medium text-[#102A43] dark:text-white">
              {activeStudent.id}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
              {isAm ? 'ክፍልና ምድብ' : 'Grade & Section'}
            </p>
            <p className="mt-0.5 font-medium text-[#102A43] dark:text-white">
              {activeStudent.gradeLevel} · {activeStudent.section}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
              {isAm ? 'ጠባይና ሥነ-ምግባር' : 'Conduct'}
            </p>
            <p className="mt-0.5 font-medium text-[#102A43] dark:text-white">
              {activeStudent.conduct}
            </p>
          </div>
        </section>

        {/* Grades Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E2E6EE] text-xs font-semibold text-[#42546A] dark:border-[#1E2C45] dark:text-[#A8B6CC]">
              <tr>
                <th className="py-3 pr-4">Subject</th>
                <th className="px-3 py-3 text-right">Wt.</th>
                <th className="px-3 py-3 text-right">Sem. 1</th>
                <th className="px-3 py-3 text-right">Sem. 2</th>
                <th className="px-3 py-3 text-right">Average</th>
                <th className="px-3 py-3 text-center">Grade</th>
                <th className="py-3 pl-4">Teacher Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EE] dark:divide-[#1E2C45]">
              {activeStudent.grades.map((g) => {
                const avg = (g.semester1 + g.semester2) / 2;
                const letter = getLetterGrade(avg);
                return (
                  <tr
                    key={g.courseId}
                    className="transition-colors hover:bg-[#F8F9FB] dark:hover:bg-[#16243D]/50"
                  >
                    <td className="py-3 pr-4 font-medium text-[#102A43] dark:text-white">
                      {g.subjectName}
                    </td>
                    <td className="font-mono tabular-nums px-3 py-3 text-right text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {g.creditHours}
                    </td>
                    <td className="px-3 py-3 text-right">
                      {role === 'teacher' ? (
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={g.semester1}
                          onChange={(e) => {
                            const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                            onUpdateGrade(activeStudent.id, g.courseId, 'semester1', val);
                          }}
                          aria-label={`${g.subjectName} Semester 1 score`}
                          className="font-mono tabular-nums w-16 rounded border border-[#CBD3DF] bg-white px-1.5 py-0.5 text-right text-xs text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#2C3E5D] dark:bg-[#0E1729] dark:text-white"
                        />
                      ) : (
                        <span className="font-mono tabular-nums text-[#42546A] dark:text-[#B4C1D6]">
                          {g.semester1}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right">
                      {role === 'teacher' ? (
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={g.semester2}
                          onChange={(e) => {
                            const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                            onUpdateGrade(activeStudent.id, g.courseId, 'semester2', val);
                          }}
                          aria-label={`${g.subjectName} Semester 2 score`}
                          className="font-mono tabular-nums w-16 rounded border border-[#CBD3DF] bg-white px-1.5 py-0.5 text-right text-xs text-[#102A43] focus:border-[#102A43] focus:outline-none dark:border-[#2C3E5D] dark:bg-[#0E1729] dark:text-white"
                        />
                      ) : (
                        <span className="font-mono tabular-nums text-[#42546A] dark:text-[#B4C1D6]">
                          {g.semester2}
                        </span>
                      )}
                    </td>
                    <td className="font-mono tabular-nums px-3 py-3 text-right font-semibold text-[#102A43] dark:text-white">
                      {avg.toFixed(1)}
                    </td>
                    <td className="font-mono px-3 py-3 text-center text-xs font-semibold text-[#93681C] dark:text-[#D4A853]">
                      {letter}
                    </td>
                    <td className="py-3 pl-4 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                      {g.remarks}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#102A43] bg-[#F8F9FB] font-semibold dark:border-[#D4A853]/60 dark:bg-[#0E1729]">
                <td className="py-3.5 pl-2 pr-4 text-[#102A43] dark:text-white">
                  Weighted Term Average
                </td>
                <td className="font-mono tabular-nums px-3 py-3.5 text-right text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
                  {activeStudent.grades.reduce((sum, g) => sum + g.creditHours, 0)}
                </td>
                <td className="font-mono tabular-nums px-3 py-3.5 text-right text-[#102A43] dark:text-white">
                  {sem1Avg.toFixed(1)}%
                </td>
                <td className="font-mono tabular-nums px-3 py-3.5 text-right text-[#102A43] dark:text-white">
                  {sem2Avg.toFixed(1)}%
                </td>
                <td className="font-mono tabular-nums px-3 py-3.5 text-right text-[#102A43] dark:text-white">
                  {yearAvg.toFixed(1)}%
                </td>
                <td className="font-mono px-3 py-3.5 text-center text-xs text-[#93681C] dark:text-[#D4A853]">
                  {getLetterGrade(yearAvg)}
                </td>
                <td className="py-3.5 pl-4 text-xs font-normal text-[#42546A] dark:text-[#A8B6CC]">
                  Standing: {rank} of {students.length} · Promoted
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Summary & Signature Block */}
        <footer className="mt-8 grid grid-cols-1 gap-8 border-t border-[#E2E6EE] pt-6 sm:grid-cols-3 dark:border-[#1E2C45]">
          <div className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
            <p className="font-semibold text-[#102A43] dark:text-white">Attendance Summary</p>
            <p className="font-mono tabular-nums mt-1">
              {att.rate.toFixed(0)}% ({att.present}P · {att.late}L · {att.absent}A · {att.excused}E)
            </p>
            <p className="mt-1">Guardian: {activeStudent.guardianName}</p>
          </div>
          <div className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
            <div className="h-8 border-b border-[#CBD3DF] dark:border-[#2C3E5D]" />
            <p className="mt-1.5 font-medium text-[#102A43] dark:text-white">
              {activeStudent.homeroomTeacher}
            </p>
            <p>Homeroom Teacher</p>
          </div>
          <div className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
            <div className="h-8 border-b border-[#CBD3DF] dark:border-[#2C3E5D]" />
            <p className="mt-1.5 font-medium text-[#102A43] dark:text-white">
              Office of the Registrar
            </p>
            <p>Saint Maria Rubatto Catholic School</p>
          </div>
        </footer>
      </article>
    </div>
  );
}
