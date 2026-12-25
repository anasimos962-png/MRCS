export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';
export type Language = 'en' | 'am';
export type ThemeMode = 'light' | 'dark';
export type AppMode = 'landing' | 'login' | 'portal';

export type PortalSection =
  | 'overview'
  | 'courses'
  | 'assignments'
  | 'transcripts'
  | 'attendance'
  | 'calendar'
  | 'announcements'
  | 'accounts';

export interface BilingualText {
  en: string;
  am: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  keyTakeaways: string[];
  studyNote: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  nameAm: string;
  department: 'Sciences' | 'Languages' | 'Humanities' | 'Mathematics' | 'Values & Tech';
  teacher: string;
  room: string;
  periodsPerWeek: number;
  description: string;
  lessons: Lesson[];
}

export type AssignmentStatus = 'pending' | 'submitted' | 'graded';

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  maxPoints: number;
  status: AssignmentStatus;
  submittedAt?: string;
  submissionText?: string;
  submissionFileName?: string;
  score?: number;
  teacherFeedback?: string;
}

export interface SubjectGrade {
  courseId: string;
  subjectName: string;
  semester1: number;
  semester2: number;
  creditHours: number;
  remarks: string;
}

export interface StudentRecord {
  id: string;
  fullName: string;
  fullNameAm: string;
  gradeLevel: string;
  section: string;
  academicYear: string;
  guardianName: string;
  guardianPhone: string;
  conduct: 'A (Exemplary)' | 'B (Good)' | 'C (Satisfactory)';
  homeroomTeacher: string;
  grades: SubjectGrade[];
}

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceDay {
  date: string; // YYYY-MM-DD
  label: string; // e.g. Mon 12
  weekLabel: string;
  statusByStudent: Record<string, AttendanceStatus>;
}

export type CalendarTerm = 'Semester 1' | 'Semester 2' | 'Summer';
export type CalendarCategory = 'Exam' | 'Holiday' | 'Academic' | 'School Life';

export interface CalendarEvent {
  id: string;
  title: string;
  titleAm: string;
  date: string;
  endDate?: string;
  term: CalendarTerm;
  category: CalendarCategory;
  description: string;
  location: string;
}

export type AnnouncementCategory = 'Academic' | 'Notice' | 'Events' | 'Exams';

export interface Announcement {
  id: string;
  title: string;
  titleAm: string;
  body: string;
  bodyAm: string;
  author: string;
  date: string;
  category: AnnouncementCategory;
  pinned: boolean;
}

export interface TimetableSlot {
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
  period: number;
  time: string;
  courseId: string;
  room: string;
}

export interface PortalState {
  completedLessonIds: string[];
  assignments: Assignment[];
  students: StudentRecord[];
  selectedStudentId: string;
  attendanceDays: AttendanceDay[];
  calendarEvents: CalendarEvent[];
  announcements: Announcement[];
  readAnnouncementIds: string[];
  bookmarkedCourseIds: string[];
}

export interface AccountSummary {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  gradeSection?: string;
  studentId?: string;
  isSample: boolean;
  createdAt: string;
}

export interface AuthStatus {
  adminConfigured: boolean;
  envAdminActive: boolean;
  sampleAccountCount: number;
  totalAccounts: number;
}
