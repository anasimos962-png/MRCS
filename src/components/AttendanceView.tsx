import { getAttendanceSummary } from '../data/schoolData';
import type { AttendanceDay, AttendanceStatus, Language, StudentRecord, UserRole } from '../types/portal';

interface AttendanceViewProps {
  role: UserRole;
  language: Language;
  students: StudentRecord[];
  activeStudent: StudentRecord;
  attendanceDays: AttendanceDay[];
  onCycleAttendance: (date: string, studentId: string) => void;
}

const STATUS_META: Record<
  AttendanceStatus,
  { code: string; label: string; cls: string }
> = {
  present: {
    code: 'P',
    label: 'Present',
    cls: 'text-[#15803D] bg-[#EAF6EE] dark:text-[#4ADE80] dark:bg-[#143022]',
  },
  late: {
    code: 'L',
    label: 'Late',
    cls: 'text-[#B45309] bg-[#FDF3E3] dark:text-[#FBBF24] dark:bg-[#33240E]',
  },
  absent: {
    code: 'A',
    label: 'Absent',
    cls: 'text-[#B91C1C] bg-[#FDECEC] dark:text-[#F87171] dark:bg-[#361616]',
  },
  excused: {
    code: 'E',
    label: 'Excused',
    cls: 'text-[#42546A] bg-[#EEF1F6] dark:text-[#A8B6CC] dark:bg-[#1B2840]',
  },
};

export function AttendanceView({
  role,
  language,
  students,
  activeStudent,
  attendanceDays,
  onCycleAttendance,
}: AttendanceViewProps) {
  const isAm = language === 'am';
  const rows = role === 'teacher' ? students : [activeStudent];
  const activeSummary = getAttendanceSummary(attendanceDays, activeStudent.id);

  return (
    <div className="space-y-6">
      {/* Header & Summary */}
      <div className="grid grid-cols-2 divide-x divide-[#E2E6EE] rounded-xl border border-[#E2E6EE] bg-white sm:grid-cols-4 dark:divide-[#1E2C45] dark:border-[#1E2C45] dark:bg-[#111B2E]">
        {[
          { label: isAm ? 'የመገኘት ምጣኔ' : 'Attendance Rate', value: `${activeSummary.rate.toFixed(0)}%`, sub: activeStudent.fullName },
          { label: isAm ? 'ተገኝቷል' : 'Present (P)', value: String(activeSummary.present), sub: 'Full sessions' },
          { label: isAm ? 'ዘግይቷል' : 'Late (L)', value: String(activeSummary.late), sub: 'Counted at 0.5' },
          { label: isAm ? 'ቀርቷል / ፈቃድ' : 'Absent / Excused', value: `${activeSummary.absent} / ${activeSummary.excused}`, sub: 'Across 10 school days' },
        ].map((item, idx) => (
          <div
            key={item.label}
            className={`p-5 ${idx >= 2 ? 'border-t border-[#E2E6EE] sm:border-t-0 dark:border-[#1E2C45]' : ''}`}
          >
            <p className="text-xs text-[#5C6E85] dark:text-[#8E9EB5]">{item.label}</p>
            <p className="font-mono tabular-nums mt-1.5 text-2xl font-semibold text-[#102A43] dark:text-white">
              {item.value}
            </p>
            <p className="mt-0.5 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Legend & Instruction */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C6E85] dark:text-[#8E9EB5]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {(['present', 'late', 'absent', 'excused'] as AttendanceStatus[]).map((st) => (
            <span key={st} className="inline-flex items-center gap-1.5">
              <span className={`font-mono rounded px-1.5 py-0.5 text-[11px] font-semibold ${STATUS_META[st].cls}`}>
                {STATUS_META[st].code}
              </span>
              <span>{STATUS_META[st].label}</span>
            </span>
          ))}
        </div>
        <p>
          {role === 'teacher'
            ? 'Click any cell to cycle attendance status (P → L → A → E).'
            : 'Showing recorded daily attendance for Weeks 14 & 15.'}
        </p>
      </div>

      {/* Attendance Grid */}
      <div className="overflow-x-auto rounded-xl border border-[#E2E6EE] bg-white dark:border-[#1E2C45] dark:bg-[#111B2E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E2E6EE] bg-[#F8F9FB] text-xs font-medium text-[#5C6E85] dark:border-[#1E2C45] dark:bg-[#0E1729] dark:text-[#8E9EB5]">
            <tr>
              <th className="sticky left-0 bg-[#F8F9FB] px-5 py-3 dark:bg-[#0E1729]">
                Student
              </th>
              {attendanceDays.map((day) => (
                <th key={day.date} className="whitespace-nowrap px-2.5 py-3 text-center">
                  <span className="font-mono tabular-nums block text-[11px] font-semibold text-[#102A43] dark:text-white">
                    {day.label}
                  </span>
                </th>
              ))}
              <th className="whitespace-nowrap px-4 py-3 text-right">Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6EE] dark:divide-[#1E2C45]">
            {rows.map((student) => {
              const summary = getAttendanceSummary(attendanceDays, student.id);
              return (
                <tr key={student.id}>
                  <td className="sticky left-0 whitespace-nowrap bg-white px-5 py-3.5 dark:bg-[#111B2E]">
                    <p className="font-medium text-[#102A43] dark:text-white">
                      {isAm ? student.fullNameAm : student.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-[#5C6E85] dark:text-[#8E9EB5]">
                      {student.id}
                    </p>
                  </td>
                  {attendanceDays.map((day) => {
                    const status = day.statusByStudent[student.id] ?? 'present';
                    const meta = STATUS_META[status];
                    return (
                      <td key={day.date} className="px-2 py-3 text-center">
                        {role === 'teacher' ? (
                          <button
                            type="button"
                            onClick={() => onCycleAttendance(day.date, student.id)}
                            title={`${student.fullName} · ${day.label}: ${meta.label} (click to change)`}
                            className={`font-mono inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold transition-transform hover:scale-105 ${meta.cls}`}
                          >
                            {meta.code}
                          </button>
                        ) : (
                          <span
                            title={`${day.label}: ${meta.label}`}
                            className={`font-mono inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold ${meta.cls}`}
                          >
                            {meta.code}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-sm font-semibold text-[#102A43] dark:text-white">
                    {summary.rate.toFixed(0)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
