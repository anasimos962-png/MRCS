import type {
  Announcement,
  Assignment,
  AttendanceDay,
  CalendarEvent,
  Course,
  Language,
  PortalState,
  StudentRecord,
  TimetableSlot,
} from '../types/portal';

export const SCHOOL_IMAGES = {
  campusHero: '/src/assets/images/campus_courtyard_clean_1798206372777.jpg',
  stemLab: '/src/assets/images/stem_lab_showcase_1798206355779.jpg',
  library: '/src/assets/images/library_study_hall_1798206356780.jpg',
  studentAvatar: '/src/assets/images/avatar_student_portrait_1798206355495.jpg',
  teacherAvatar: '/src/assets/images/avatar_teacher_portrait_1798206357647.jpg',
} as const;

export const SCHOOL_INFO = {
  name: 'Maria Rubatto',
  fullName: 'Saint Maria Rubatto Catholic School',
  fullNameAm: 'ቅድስት ማሪያ ሩባቶ ካቶሊክ ትምህርት ቤት',
  motto: 'Excellence, Competence and Educational Leadership in Science and Technology.',
  mottoAm: 'በሳይንስና ቴክኖሎጂ ልህቀት፣ ብቃትና የትምህርት አመራር።',
  missionEn:
    'To nurture patriotic, competent, competitive citizens with well-rounded, holistic character who carry forward the journey of national renewal.',
  missionAm:
    'ሀገር ወዳጅ ብቁ ተወዳዳሪና ሁለንተናዊ ስብዕናው የተሟላ የህዳሴውን ጉዞ የሚቀጥል ዜጋ ማፍራት፡፡',
  location: 'Bole Sub-City, Woreda 6 · Addis Ababa, Ethiopia',
  poBox: 'P.O. Box 25972, Addis Ababa',
  phone: '+251 11 812 7581',
  email: 'Marianrubatto@gmail.com',
  academicYear: '2026 / 2027 (2019 E.C.)',
  gradesOffered: 'Grades 1–8',
  currentTerm: 'First Semester',
} as const;

export const UI_COPY: Record<
  Language,
  {
    navOverview: string;
    navAcademics: string;
    navCalendar: string;
    navAnnouncements: string;
    openPortal: string;
    enterStudentPortal: string;
    requestTranscript: string;
    backToHome: string;
    roleStudent: string;
    roleTeacher: string;
    roleParent: string;
    sectionLabels: {
      overview: string;
      courses: string;
      assignments: string;
      transcripts: string;
      attendance: string;
      calendar: string;
      announcements: string;
      accounts: string;
    };
  }
> = {
  en: {
    navOverview: 'Overview',
    navAcademics: 'Academics',
    navCalendar: 'Calendar',
    navAnnouncements: 'Announcements',
    openPortal: 'Open Portal',
    enterStudentPortal: 'Enter Student Portal',
    requestTranscript: 'View Transcript',
    backToHome: 'Public Site',
    roleStudent: 'Student',
    roleTeacher: 'Teacher',
    roleParent: 'Parent',
    sectionLabels: {
      overview: 'Overview',
      courses: 'Courses & LMS',
      assignments: 'Assignments',
      transcripts: 'Transcripts',
      attendance: 'Attendance',
      calendar: 'Calendar',
      announcements: 'Announcements',
      accounts: 'User Accounts',
    },
  },
  am: {
    navOverview: 'አጠቃላይ',
    navAcademics: 'ትምህርት',
    navCalendar: 'የቀን መቁጠሪያ',
    navAnnouncements: 'ማስታወቂያዎች',
    openPortal: 'ፖርታል ክፈት',
    enterStudentPortal: 'ወደ ተማሪ ፖርታል ግባ',
    requestTranscript: 'ትራንስክሪፕት እይ',
    backToHome: 'ዋና ገጽ',
    roleStudent: 'ተማሪ',
    roleTeacher: 'መምህር',
    roleParent: 'ወላጅ',
    sectionLabels: {
      overview: 'አጠቃላይ እይታ',
      courses: 'ትምህርቶችና LMS',
      assignments: 'የቤት ሥራዎች',
      transcripts: 'ትራንስክሪፕት',
      attendance: 'መገኘት',
      calendar: 'የቀን መቁጠሪያ',
      announcements: 'ማስታወቂያዎች',
      accounts: 'የተጠቃሚ መለያዎች',
    },
  },
};

export const COURSES: Course[] = [
  {
    id: 'math-8',
    code: 'MTH-08',
    name: 'Mathematics',
    nameAm: 'ሒሳብ',
    department: 'Mathematics',
    teacher: 'Mr. Abebe Girma',
    room: 'Block A · 204',
    periodsPerWeek: 6,
    description:
      'Algebraic expressions, linear equations, coordinate geometry, Pythagorean theorem, and introductory statistics aligned with the Ethiopian Grade 8 national curriculum.',
    lessons: [
      {
        id: 'mth-1',
        title: 'Unit 1: Squares, Square Roots & Rational Numbers',
        durationMinutes: 45,
        summary: 'Operations on rational numbers, estimation of roots, and decimal conversions.',
        keyTakeaways: [
          'Every terminating or repeating decimal represents a rational number.',
          'Perfect squares yield integer roots; non-perfect squares are bounded by nearest integer squares.',
          'Apply prime factorization to simplify radicals efficiently.',
        ],
        studyNote: 'Practice exercises 1.4 (questions 1–12). Remember to verify signs when dividing negative rational numbers.',
      },
      {
        id: 'mth-2',
        title: 'Unit 2: Linear Equations & Inequalities',
        durationMinutes: 50,
        summary: 'Solving single-variable linear equations, word problems, and graphing solution sets on a number line.',
        keyTakeaways: [
          'Isolate the variable using inverse operations applied equally to both sides.',
          'Reverse the inequality symbol whenever multiplying or dividing by a negative number.',
          'Check solutions by substituting back into the original equation.',
        ],
        studyNote: 'Complete the age-problem and distance-rate word problems prior to Friday quiz.',
      },
      {
        id: 'mth-3',
        title: 'Unit 3: Geometry of Triangles & Pythagoras',
        durationMinutes: 45,
        summary: 'Similarity theorems, perimeter scaling, and right-triangle hypotenuse calculations.',
        keyTakeaways: [
          'In any right triangle, a² + b² = c² where c is the hypotenuse.',
          'Common Pythagorean triples include (3,4,5), (5,12,13), and (8,15,17).',
        ],
        studyNote: 'Bring protractor and ruler for Thursday drafting session in Room 204.',
      },
    ],
  },
  {
    id: 'phys-8',
    code: 'PHY-08',
    name: 'Physics',
    nameAm: 'ፊዚክስ',
    department: 'Sciences',
    teacher: 'Mr. Tewodros Alemayehu',
    room: 'Science Lab 1',
    periodsPerWeek: 4,
    description:
      'Measurement, kinematics, Newton’s laws, work and energy, simple machines, electricity, and magnetism aligned with the Ethiopian Grade 8 national curriculum.',
    lessons: [
      {
        id: 'phy-1',
        title: 'Unit 1: Force, Motion & Kinematics',
        durationMinutes: 45,
        summary: 'Displacement, uniform velocity, acceleration, and interpreting distance-time graphs.',
        keyTakeaways: [
          'Velocity is a vector quantity defined as displacement over time.',
          'Slope of a distance-time graph equals speed; slope of a velocity-time graph equals acceleration.',
        ],
        studyNote: 'Sketch distance-time and speed-time graphs for Review Exercise 1.3 in your Grade 8 Physics workbook.',
      },
      {
        id: 'phy-2',
        title: 'Unit 2: Electric Circuits & Ohm’s Law',
        durationMinutes: 50,
        summary: 'Voltage, electric current, resistance, and series vs parallel resistor networks.',
        keyTakeaways: [
          'Ohm’s Law states V = I × R (Voltage = Current × Resistance).',
          'In parallel circuits, voltage remains equal across branches while current divides.',
          'Power dissipated equals P = V × I measured in Watts (W).',
        ],
        studyNote: 'Calculate total resistance and current for R₁ = 20 Ω and R₂ = 40 Ω connected in series and in parallel across a 12 V battery.',
      },
    ],
  },
  {
    id: 'chem-8',
    code: 'CHM-08',
    name: 'Chemistry',
    nameAm: 'ኬሚስትሪ',
    department: 'Sciences',
    teacher: 'Sr. Meron Tadesse',
    room: 'Science Lab 2',
    periodsPerWeek: 3,
    description:
      'Classification of matter, atomic structure, periodic table fundamentals, chemical formulas, and safe laboratory titration techniques.',
    lessons: [
      {
        id: 'chm-1',
        title: 'Unit 1: Structure of the Atom & Periodic Trends',
        durationMinutes: 45,
        summary: 'Protons, neutrons, electrons, atomic number, and electron shell arrangement.',
        keyTakeaways: [
          'Atomic number Z equals the number of protons in a neutral atom.',
          'Elements in the same group share valence electron counts and chemical properties.',
        ],
        studyNote: 'Memorize symbols and atomic numbers for the first 20 elements.',
      },
      {
        id: 'chm-2',
        title: 'Unit 2: Acids, Bases & Indicators',
        durationMinutes: 45,
        summary: 'pH scale, litmus reactions, neutralization, and everyday household chemistry.',
        keyTakeaways: [
          'Solutions with pH < 7 are acidic; pH = 7 neutral; pH > 7 basic.',
          'Acid + Base produces Salt + Water.',
        ],
        studyNote: 'Wear lab coats during Wednesday’s universal indicator bench experiment.',
      },
    ],
  },
  {
    id: 'bio-8',
    code: 'BIO-08',
    name: 'Biology',
    nameAm: 'ባዮሎጂ',
    department: 'Sciences',
    teacher: 'Mrs. Bethlehem Hailu',
    room: 'Bio Lab · 108',
    periodsPerWeek: 3,
    description:
      'Cell biology, microscope observation, human body systems, plant photosynthesis, ecosystems, and public health awareness.',
    lessons: [
      {
        id: 'bio-1',
        title: 'Unit 1: Microscope Techniques & Cell Structure',
        durationMinutes: 45,
        summary: 'Comparing plant and animal cell organelles using optical compound microscopes.',
        keyTakeaways: [
          'Plant cells possess rigid cell walls and chloroplasts absent in animal cells.',
          'Mitochondria power cellular respiration across eukaryotic organisms.',
        ],
        studyNote: 'Label your onion-epidermis sketch with magnification factor (e.g., 10× × 40× = 400×).',
      },
      {
        id: 'bio-2',
        title: 'Unit 2: Human Circulatory & Respiratory Systems',
        durationMinutes: 45,
        summary: 'Heart chambers, pulmonary gas exchange, and hemoglobin oxygen transport.',
        keyTakeaways: [
          'Arteries carry blood away from the heart; veins return deoxygenated blood.',
          'Alveoli maximize surface area for oxygen diffusion into capillaries.',
        ],
        studyNote: 'Review Figure 3.4 before next Monday’s oral recap.',
      },
    ],
  },
  {
    id: 'eng-8',
    code: 'ENG-08',
    name: 'English Language',
    nameAm: 'እንግሊዝኛ',
    department: 'Languages',
    teacher: 'Mr. Daniel Wolde',
    room: 'Block B · 102',
    periodsPerWeek: 5,
    description:
      'Academic reading comprehension, analytical essay writing, oral debate, active/passive voice, and structured vocabulary mastery.',
    lessons: [
      {
        id: 'eng-1',
        title: 'Unit 1: Expository Essay Structure',
        durationMinutes: 45,
        summary: 'Crafting thesis statements, topic sentences, supporting evidence, and cohesive conclusions.',
        keyTakeaways: [
          'Open each body paragraph with a claim tied back to your central thesis.',
          'Use transitional phrases to connect cause, contrast, and consequence.',
        ],
        studyNote: 'Submit your 350-word draft on renewable energy in Ethiopia via the Assignments tab.',
      },
      {
        id: 'eng-2',
        title: 'Unit 2: Conditional Sentences & Reported Speech',
        durationMinutes: 40,
        summary: 'Zero, first, and second conditionals in formal communication and scientific writing.',
        keyTakeaways: [
          'Shift tense one step back when converting direct speech to past-tense reported speech.',
          'Use first conditional for real future outcomes (If + present, will + verb).',
        ],
        studyNote: 'Complete workbook pages 38–40.',
      },
    ],
  },
  {
    id: 'amh-8',
    code: 'AMH-08',
    name: 'Amharic',
    nameAm: 'አማርኛ',
    department: 'Languages',
    teacher: 'Mrs. Aster Tesfaye',
    room: 'Block B · 105',
    periodsPerWeek: 4,
    description:
      'Ethiopian literary appreciation, grammar, formal composition, oral storytelling, and reading comprehension in Ge’ez script.',
    lessons: [
      {
        id: 'amh-1',
        title: 'ምዕራፍ 1፡ የመጣጥፍ አጻጻፍና የቋንቋ ውበት',
        durationMinutes: 45,
        summary: 'Structured Amharic essay composition, idioms (ፈሊጣዊ አነጋገሮች), and coherent paragraph transitions.',
        keyTakeaways: [
          'መግቢያ፣ ሐተታ እና መደምደሚያ ግልጽና ተያያዥ መሆን አለባቸው።',
          'የተለያዩ ምሳሌያዊ አነጋገሮችን በተገቢው ቦታ መጠቀም ጽሑፍን ያሳምራል።',
        ],
        studyNote: 'ለሚቀጥለው ማክሰኞ ስለ ንባብ ባህል አጭር መጣጥፍ አዘጋጅተው ያምጡ።',
      },
    ],
  },
  {
    id: 'geo-8',
    code: 'GEO-08',
    name: 'Geography',
    nameAm: 'ጂኦግራፊ',
    department: 'Humanities',
    teacher: 'Mr. Solomon Bekele',
    room: 'Block C · 201',
    periodsPerWeek: 3,
    description:
      'Physical features of the Horn of Africa, map reading, latitude/longitude, climate zones, and sustainable resource management.',
    lessons: [
      {
        id: 'geo-1',
        title: 'Unit 1: Topographic Maps & Scale Conversion',
        durationMinutes: 45,
        summary: 'Reading contour intervals, calculating map gradients, and interpreting compass bearings.',
        keyTakeaways: [
          'Closely spaced contour lines indicate steep highland slopes.',
          'Always verify the ratio scale (e.g., 1:50,000) before measuring straight-line distance.',
        ],
        studyNote: 'Complete the Addis Ababa basin elevation worksheet.',
      },
    ],
  },
  {
    id: 'civ-8',
    code: 'CIV-08',
    name: 'Citizenship Education',
    nameAm: 'የዜግነት ትምህርት',
    department: 'Humanities',
    teacher: 'Mrs. Martha Kassahun',
    room: 'Block C · 106',
    periodsPerWeek: 2,
    description:
      'Civic responsibility, ethics, constitutional principles, community leadership, and peaceful conflict resolution.',
    lessons: [
      {
        id: 'civ-1',
        title: 'Unit 1: Integrity, Virtue & Service',
        durationMinutes: 40,
        summary: 'Examining honest civic participation and stewardship within the school and neighborhood.',
        keyTakeaways: [
          'Civic responsibility unites personal rights with community obligations.',
          'Constructive dialogue resolves disagreement respectfully.',
        ],
        studyNote: 'Prepare a 2-minute reflection on one community service initiative in Woreda 6.',
      },
    ],
  },
  {
    id: 'ict-8',
    code: 'ICT-08',
    name: 'Information Technology',
    nameAm: 'ኢንፎርሜሽን ቴክኖሎጂ',
    department: 'Values & Tech',
    teacher: 'Mr. Tewodros Alemayehu',
    room: 'Computer Lab',
    periodsPerWeek: 3,
    description:
      'Computer systems, spreadsheet modeling, algorithmic thinking, web fundamentals, and digital citizenship aligned with the Ethiopian national curriculum.',
    lessons: [
      {
        id: 'ict-1',
        title: 'Unit 1: Spreadsheets, Formulas & Data Charts',
        durationMinutes: 50,
        summary: 'Using SUM, AVERAGE, IF logic, and clean chart layouts to analyze real classroom data.',
        keyTakeaways: [
          'Relative vs absolute cell references ($A$1) prevent formula errors when filling down.',
          'Choose bar charts for categorical comparison and line charts for trends over time.',
        ],
        studyNote: 'Rebuild the Grade 8 temperature dataset using tabular formatting.',
      },
    ],
  },
  {
    id: 'rme-8',
    code: 'RME-08',
    name: 'Religious & Moral Education',
    nameAm: 'የሃይማኖትና የስነ-ምግባር ትምህርት',
    department: 'Values & Tech',
    teacher: 'Sr. Lucia Mulugeta',
    room: 'Chapel Hall',
    periodsPerWeek: 2,
    description:
      'The life and charism of Saint Maria Francesca Rubatto, Catholic social teaching, compassion, prayer, and holistic moral formation.',
    lessons: [
      {
        id: 'rme-1',
        title: 'Unit 1: The Legacy of Saint Maria Rubatto',
        durationMinutes: 40,
        summary: 'Exploring humility, service to the vulnerable, and faith-inspired education.',
        keyTakeaways: [
          'Saint Maria Francesca Rubatto founded the Capuchin Sisters dedicated to youth and the poor.',
          'Compassion expressed through daily study and mutual respect builds strong school communities.',
        ],
        studyNote: 'Read Chapter 2 from the school formation booklet.',
      },
    ],
  },
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'SMR-2026-0842',
    fullName: 'Dawit Bekele',
    fullNameAm: 'ዳዊት በቀለ',
    gradeLevel: 'Grade 8',
    section: 'Section A',
    academicYear: '2026 / 2027',
    guardianName: 'Mrs. Hiwot Bekele',
    guardianPhone: '+251 91 124 8830',
    conduct: 'A (Exemplary)',
    homeroomTeacher: 'Mr. Tewodros Alemayehu',
    grades: [
      { courseId: 'math-8', subjectName: 'Mathematics', semester1: 93, semester2: 95, creditHours: 6, remarks: 'Outstanding analytical rigor' },
      { courseId: 'phys-8', subjectName: 'Physics', semester1: 91, semester2: 94, creditHours: 4, remarks: 'Strong lab experimentation' },
      { courseId: 'chem-8', subjectName: 'Chemistry', semester1: 88, semester2: 90, creditHours: 3, remarks: 'Consistent written work' },
      { courseId: 'bio-8', subjectName: 'Biology', semester1: 89, semester2: 92, creditHours: 3, remarks: 'Thorough microscope notes' },
      { courseId: 'eng-8', subjectName: 'English Language', semester1: 90, semester2: 91, creditHours: 5, remarks: 'Articulate class discussions' },
      { courseId: 'amh-8', subjectName: 'Amharic', semester1: 92, semester2: 94, creditHours: 4, remarks: 'Fluent composition style' },
      { courseId: 'geo-8', subjectName: 'Geography', semester1: 86, semester2: 89, creditHours: 3, remarks: 'Accurate map interpretation' },
      { courseId: 'civ-8', subjectName: 'Citizenship Education', semester1: 95, semester2: 96, creditHours: 2, remarks: 'Exemplary peer leadership' },
      { courseId: 'ict-8', subjectName: 'Information Technology', semester1: 96, semester2: 97, creditHours: 3, remarks: 'Top project submission' },
      { courseId: 'rme-8', subjectName: 'Religious & Moral Education', semester1: 94, semester2: 95, creditHours: 2, remarks: 'Thoughtful reflection' },
    ],
  },
  {
    id: 'SMR-2026-0843',
    fullName: 'Selamawit Getachew',
    fullNameAm: 'ሰላማዊት ጌታቸው',
    gradeLevel: 'Grade 8',
    section: 'Section A',
    academicYear: '2026 / 2027',
    guardianName: 'Mr. Getachew Tsegaye',
    guardianPhone: '+251 91 188 4512',
    conduct: 'A (Exemplary)',
    homeroomTeacher: 'Mr. Tewodros Alemayehu',
    grades: [
      { courseId: 'math-8', subjectName: 'Mathematics', semester1: 90, semester2: 92, creditHours: 6, remarks: 'Steady problem solver' },
      { courseId: 'phys-8', subjectName: 'Physics', semester1: 89, semester2: 90, creditHours: 4, remarks: 'Strong conceptual grasp' },
      { courseId: 'chem-8', subjectName: 'Chemistry', semester1: 94, semester2: 96, creditHours: 3, remarks: 'Excellent lab precision' },
      { courseId: 'bio-8', subjectName: 'Biology', semester1: 95, semester2: 97, creditHours: 3, remarks: 'Top scorer in unit exams' },
      { courseId: 'eng-8', subjectName: 'English Language', semester1: 94, semester2: 95, creditHours: 5, remarks: 'Expressive essayist' },
      { courseId: 'amh-8', subjectName: 'Amharic', semester1: 91, semester2: 93, creditHours: 4, remarks: 'Careful reading analysis' },
      { courseId: 'geo-8', subjectName: 'Geography', semester1: 88, semester2: 90, creditHours: 3, remarks: 'Engaged contributor' },
      { courseId: 'civ-8', subjectName: 'Citizenship Education', semester1: 96, semester2: 96, creditHours: 2, remarks: 'Reliable team leader' },
      { courseId: 'ict-8', subjectName: 'Information Technology', semester1: 91, semester2: 93, creditHours: 3, remarks: 'Clean spreadsheet design' },
      { courseId: 'rme-8', subjectName: 'Religious & Moral Education', semester1: 95, semester2: 96, creditHours: 2, remarks: 'Active service volunteer' },
    ],
  },
  {
    id: 'SMR-2026-0844',
    fullName: 'Yonas Kebede',
    fullNameAm: 'ዮናስ ከበደ',
    gradeLevel: 'Grade 8',
    section: 'Section A',
    academicYear: '2026 / 2027',
    guardianName: 'Mrs. Tigist Alemu',
    guardianPhone: '+251 92 241 6670',
    conduct: 'B (Good)',
    homeroomTeacher: 'Mr. Tewodros Alemayehu',
    grades: [
      { courseId: 'math-8', subjectName: 'Mathematics', semester1: 84, semester2: 87, creditHours: 6, remarks: 'Improving steadily' },
      { courseId: 'phys-8', subjectName: 'Physics', semester1: 86, semester2: 89, creditHours: 4, remarks: 'Enthusiastic during demos' },
      { courseId: 'chem-8', subjectName: 'Chemistry', semester1: 79, semester2: 82, creditHours: 3, remarks: 'Review balancing equations' },
      { courseId: 'bio-8', subjectName: 'Biology', semester1: 81, semester2: 84, creditHours: 3, remarks: 'Solid oral participation' },
      { courseId: 'eng-8', subjectName: 'English Language', semester1: 80, semester2: 83, creditHours: 5, remarks: 'Expand formal vocabulary' },
      { courseId: 'amh-8', subjectName: 'Amharic', semester1: 88, semester2: 90, creditHours: 4, remarks: 'Strong oral recitation' },
      { courseId: 'geo-8', subjectName: 'Geography', semester1: 85, semester2: 88, creditHours: 3, remarks: 'Neat atlas sketches' },
      { courseId: 'civ-8', subjectName: 'Citizenship Education', semester1: 87, semester2: 89, creditHours: 2, remarks: 'Respectful demeanor' },
      { courseId: 'ict-8', subjectName: 'Information Technology', semester1: 92, semester2: 94, creditHours: 3, remarks: 'Natural aptitude in tech' },
      { courseId: 'rme-8', subjectName: 'Religious & Moral Education', semester1: 89, semester2: 91, creditHours: 2, remarks: 'Consistent attendance' },
    ],
  },
  {
    id: 'SMR-2026-0845',
    fullName: 'Hanna Mekonnen',
    fullNameAm: 'ሐና መኮንን',
    gradeLevel: 'Grade 8',
    section: 'Section A',
    academicYear: '2026 / 2027',
    guardianName: 'Dr. Mekonnen Dereje',
    guardianPhone: '+251 91 302 1198',
    conduct: 'A (Exemplary)',
    homeroomTeacher: 'Mr. Tewodros Alemayehu',
    grades: [
      { courseId: 'math-8', subjectName: 'Mathematics', semester1: 95, semester2: 96, creditHours: 6, remarks: 'Exceptional clarity' },
      { courseId: 'phys-8', subjectName: 'Physics', semester1: 93, semester2: 95, creditHours: 4, remarks: 'Sharp quantitative insight' },
      { courseId: 'chem-8', subjectName: 'Chemistry', semester1: 92, semester2: 93, creditHours: 3, remarks: 'Detailed lab reports' },
      { courseId: 'bio-8', subjectName: 'Biology', semester1: 91, semester2: 92, creditHours: 3, remarks: 'Curiosity driven' },
      { courseId: 'eng-8', subjectName: 'English Language', semester1: 93, semester2: 94, creditHours: 5, remarks: 'Debate club finalist' },
      { courseId: 'amh-8', subjectName: 'Amharic', semester1: 90, semester2: 91, creditHours: 4, remarks: 'Clear handwriting & tone' },
      { courseId: 'geo-8', subjectName: 'Geography', semester1: 91, semester2: 93, creditHours: 3, remarks: 'Insightful map work' },
      { courseId: 'civ-8', subjectName: 'Citizenship Education', semester1: 94, semester2: 95, creditHours: 2, remarks: 'Class representative' },
      { courseId: 'ict-8', subjectName: 'Information Technology', semester1: 93, semester2: 95, creditHours: 3, remarks: 'Quick formula mastery' },
      { courseId: 'rme-8', subjectName: 'Religious & Moral Education', semester1: 95, semester2: 96, creditHours: 2, remarks: 'Model student' },
    ],
  },
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg-1',
    courseId: 'phys-8',
    title: 'Ohm’s Law Series & Parallel Lab Report',
    description:
      'Solve textbook problems comparing equivalent resistance and total current for two resistors (20 Ω and 40 Ω) powered by a 12 V battery in series and parallel. Show full Ohm’s Law calculations and explain why parallel branches draw greater current.',
    dueDate: '2026-12-29',
    maxPoints: 20,
    status: 'pending',
  },
  {
    id: 'asg-2',
    courseId: 'eng-8',
    title: 'Expository Essay: Clean Energy in Ethiopia',
    description:
      'Write a structured 300–400 word essay explaining how hydroelectric and solar projects strengthen community development in Ethiopia. Include a clear thesis and two supporting paragraphs.',
    dueDate: '2027-01-04',
    maxPoints: 25,
    status: 'pending',
  },
  {
    id: 'asg-3',
    courseId: 'math-8',
    title: 'Problem Set 4: Pythagorean Theorem Applications',
    description:
      'Solve exercises 1–10 on finding missing side lengths, diagonal campus walkway distances, and ladder height checks. Show all intermediate steps.',
    dueDate: '2026-12-22',
    maxPoints: 15,
    status: 'submitted',
    submittedAt: '2026-12-21',
    submissionText:
      'Completed exercises 1 through 10 in my squared notebook. Summary answers: Q1 = 13 cm, Q2 = 15 m, Q3 = 25 m diagonal, Q4 = 8.49 m ladder height. Verified each triple using a² + b² = c².',
    submissionFileName: 'dawit_pythagoras_set4.pdf',
  },
  {
    id: 'asg-4',
    courseId: 'chem-8',
    title: 'Atomic Structure & First 20 Elements Table',
    description:
      'Compile protons, neutrons, electrons, and valence shell counts for elements Hydrogen (1) through Calcium (20).',
    dueDate: '2026-12-14',
    maxPoints: 20,
    status: 'graded',
    submittedAt: '2026-12-13',
    submissionText: 'Submitted complete element table with valence shell diagrams.',
    score: 18,
    teacherFeedback: 'Clear layout and accurate neutron counts. Double-check Potassium electron shell annotation.',
  },
  {
    id: 'asg-5',
    courseId: 'ict-8',
    title: 'Spreadsheet Grade Average Calculator',
    description:
      'Design a clean workbook using AVERAGE, MIN, MAX, and conditional pass/honor remarks for a mock 10-student class.',
    dueDate: '2026-12-10',
    maxPoints: 25,
    status: 'graded',
    submittedAt: '2026-12-09',
    submissionText: 'Built spreadsheet with locked reference cells and clean conditional column.',
    score: 24,
    teacherFeedback: 'Excellent formula hygiene and readable column alignment.',
  },
  {
    id: 'asg-6',
    courseId: 'bio-8',
    title: 'Microscope Sketch: Onion Epidermis Cell',
    description:
      'Submit a labeled diagram identifying cell wall, plasma membrane, cytoplasm, and nucleus observed under 400× magnification.',
    dueDate: '2027-01-08',
    maxPoints: 15,
    status: 'pending',
  },
];

export const INITIAL_ATTENDANCE: AttendanceDay[] = [
  {
    date: '2026-12-14',
    label: 'Mon 14',
    weekLabel: 'Week 14',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-15',
    label: 'Tue 15',
    weekLabel: 'Week 14',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'late', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-16',
    label: 'Wed 16',
    weekLabel: 'Week 14',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-17',
    label: 'Thu 17',
    weekLabel: 'Week 14',
    statusByStudent: { 'SMR-2026-0842': 'late', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'absent', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-18',
    label: 'Fri 18',
    weekLabel: 'Week 14',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-21',
    label: 'Mon 21',
    weekLabel: 'Week 15',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'excused' },
  },
  {
    date: '2026-12-22',
    label: 'Tue 22',
    weekLabel: 'Week 15',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-23',
    label: 'Wed 23',
    weekLabel: 'Week 15',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'late', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-24',
    label: 'Thu 24',
    weekLabel: 'Week 15',
    statusByStudent: { 'SMR-2026-0842': 'present', 'SMR-2026-0843': 'present', 'SMR-2026-0844': 'present', 'SMR-2026-0845': 'present' },
  },
  {
    date: '2026-12-25',
    label: 'Fri 25',
    weekLabel: 'Week 15',
    statusByStudent: { 'SMR-2026-0842': 'excused', 'SMR-2026-0843': 'excused', 'SMR-2026-0844': 'excused', 'SMR-2026-0845': 'excused' },
  },
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-1',
    title: 'First Semester Opening Assembly',
    titleAm: 'የመጀመሪያ መንፈቅ ዓመት መክፈቻ ሥነ-ሥርዓት',
    date: '2026-09-14',
    term: 'Semester 1',
    category: 'Academic',
    description: 'Homeroom orientation, textbook distribution, and welcome remarks by the administration.',
    location: 'Main Courtyard',
  },
  {
    id: 'cal-2',
    title: 'Mid-Semester Assessment Week',
    titleAm: 'የመካከለኛ መንፈቅ ዓመት ፈተና ሳምንት',
    date: '2026-11-09',
    endDate: '2026-11-13',
    term: 'Semester 1',
    category: 'Exam',
    description: 'Written mid-term examinations for Grades 1–8 across all core curriculum subjects.',
    location: 'All Classrooms',
  },
  {
    id: 'cal-3',
    title: 'Science & Technology Exhibition',
    titleAm: 'የሳይንስና ቴክኖሎጂ አውደ ርዕይ',
    date: '2027-01-15',
    term: 'Semester 1',
    category: 'School Life',
    description: 'Student-led physics, robotics, and sustainable energy showcases presented to parents and guests.',
    location: 'Science Lab & Hall',
  },
  {
    id: 'cal-4',
    title: 'First Semester Final Examinations',
    titleAm: 'የመጀመሪያ መንፈቅ ዓመት ማጠቃለያ ፈተና',
    date: '2027-01-25',
    endDate: '2027-01-29',
    term: 'Semester 1',
    category: 'Exam',
    description: 'Final assessments concluding Semester 1 coursework. Updated transcripts release two weeks later.',
    location: 'Exam Halls A–C',
  },
  {
    id: 'cal-5',
    title: 'Ethiopian Genna (Christmas) Break',
    titleAm: 'የገና በዓል ዕረፍት',
    date: '2027-01-07',
    term: 'Semester 1',
    category: 'Holiday',
    description: 'Public holiday observance. School offices and classes remain closed.',
    location: 'School-wide',
  },
  {
    id: 'cal-6',
    title: 'Second Semester Classes Begin',
    titleAm: 'የሁለተኛ መንፈቅ ዓመት ትምህርት ጅምር',
    date: '2027-02-08',
    term: 'Semester 2',
    category: 'Academic',
    description: 'Return from semester break, distribution of Semester 1 report cards, and syllabus launch.',
    location: 'Main Campus',
  },
  {
    id: 'cal-7',
    title: 'Parent–Teacher Academic Consultation',
    titleAm: 'የወላጆችና መምህራን የትምህርት ውይይት',
    date: '2027-03-19',
    term: 'Semester 2',
    category: 'School Life',
    description: 'One-on-one progress meetings reviewing grades, attendance, and Grade 8 regional exam readiness.',
    location: 'Homerooms',
  },
  {
    id: 'cal-8',
    title: 'Grade 8 Model Regional Examinations',
    titleAm: 'የ8ኛ ክፍል የሞዴል ፈተና',
    date: '2027-05-10',
    endDate: '2027-05-14',
    term: 'Semester 2',
    category: 'Exam',
    description: 'Timed mock examinations preparing Grade 8 candidates for the Addis Ababa regional assessment.',
    location: 'Block A Exam Hall',
  },
  {
    id: 'cal-9',
    title: 'Feast of Saint Maria Rubatto Celebration',
    titleAm: 'የቅድስት ማሪያ ሩባቶ በዓል',
    date: '2027-05-15',
    term: 'Semester 2',
    category: 'School Life',
    description: 'Community mass, choir performance, and recognition of student service leaders.',
    location: 'Chapel & Courtyard',
  },
  {
    id: 'cal-10',
    title: 'Summer Tutorial & Remedial Program',
    titleAm: 'የክረምት የማጠናከሪያና የክለሳ ትምህርት ፕሮግራም',
    date: '2027-07-05',
    endDate: '2027-08-13',
    term: 'Summer',
    category: 'Academic',
    description: 'Six-week enrichment covering mathematics fluency, science review, English reading, and Grade 8 regional exam readiness.',
    location: 'Main Campus Classrooms',
  },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'First Semester Final Exam Timetable Released',
    titleAm: 'የመጀመሪያ መንፈቅ ዓመት የፈተና ሰሌዳ ወጥቷል',
    body: 'Written final examinations for Grades 1–8 will take place from January 25 to January 29, 2027. Students are reminded to arrive 20 minutes prior to morning assembly with pens, geometry instruments, and student ID cards.',
    bodyAm: 'ከ1ኛ እስከ 8ኛ ክፍል የመጀመሪያ መንፈቅ ዓመት ማጠቃለያ ፈተናዎች ከጥር 17 እስከ ጥር 21 ቀን 2019 ዓ.ም ይካሄዳሉ። ተማሪዎች መታወቂያና የጽሕፈት መሳሪያ ይዘው በሰዓቱ እንዲገኙ እናሳስባለን።',
    author: 'Office of the Academic Director',
    date: '2026-12-22',
    category: 'Academic',
    pinned: true,
  },
  {
    id: 'ann-2',
    title: 'Registration Open for January Science & Technology Fair',
    titleAm: 'የሳይንስና ቴክኖሎጂ አውደ ርዕይ ምዝገባ ተከፍቷል',
    body: 'Student teams from Grades 5–8 are invited to submit project abstracts in renewable energy, simple circuits, biology models, or spreadsheet tools to Mr. Tewodros Alemayehu before January 6.',
    bodyAm: 'ከ5ኛ እስከ 8ኛ ክፍል ያሉ ተማሪዎች በታዳሽ ኃይል፣ በኤሌክትሪክ ዑደቶች፣ በባዮሎጂ ሞዴሎች እና በኮምፒውተር ፕሮጀክቶች እስከ ጥር 6 ቀን 2019 ዓ.ም ድረስ መመዝገብ ይችላሉ።',
    author: 'Science & Technology Department',
    date: '2026-12-19',
    category: 'Exams',
    pinned: true,
  },
  {
    id: 'ann-3',
    title: 'Updated Student Transcript Verification Workflow',
    titleAm: 'የተሻሻለ የተማሪ ትራንስክሪፕት ማረጋገጫ አሰራር',
    body: 'Guardians and Grade 8 candidates can now preview unofficial weighted averages directly inside the Transcripts tab and print formatted copies for scholarship or transfer reviews. Official stamped copies remain available at the Registrar Office.',
    bodyAm: 'ወላጆችና የ8ኛ ክፍል ተማሪዎች ያልተረጋገጠ አማካይ ውጤት በቀጥታ ከትራንስክሪፕት ክፍል ማየትና ማተም ይችላሉ። ኦፊሴላዊ ማህተም ያለው ቅጂ ከሬጅስትራር ቢሮ ይሰጣል።',
    author: 'Registrar Office',
    date: '2026-12-12',
    category: 'Notice',
    pinned: false,
  },
  {
    id: 'ann-4',
    title: 'Extended Afternoon Hours at the School Library',
    titleAm: 'የትምህርት ቤቱ ቤተ-መጻሕፍት የምሽት ጥናት ሰዓት ተራዝሟል',
    body: 'Ahead of Semester 1 examinations, the main library reading room will stay open Monday through Thursday until 5:00 PM with teacher supervision available for Mathematics and Physics questions.',
    bodyAm: 'ለፈተና ዝግጅት እንዲያመች ዋናው ቤተ-መጻሕፍት ከሰኞ እስከ ሐሙስ እስከ ምሽቱ 11፡00 ሰዓት ድረስ ክፍት ሆኖ ይቆያል።',
    author: 'Library & Learning Commons',
    date: '2026-12-05',
    category: 'Events',
    pinned: false,
  },
];

export const WEEKLY_TIMETABLE: TimetableSlot[] = [
  { day: 'Mon', period: 1, time: '08:15 – 09:00', courseId: 'math-8', room: 'Block A · 204' },
  { day: 'Mon', period: 2, time: '09:05 – 09:50', courseId: 'phys-8', room: 'Science Lab 1' },
  { day: 'Mon', period: 3, time: '10:15 – 11:00', courseId: 'eng-8', room: 'Block B · 102' },
  { day: 'Mon', period: 4, time: '11:05 – 11:50', courseId: 'amh-8', room: 'Block B · 105' },
  { day: 'Tue', period: 1, time: '08:15 – 09:00', courseId: 'chem-8', room: 'Science Lab 2' },
  { day: 'Tue', period: 2, time: '09:05 – 09:50', courseId: 'bio-8', room: 'Bio Lab · 108' },
  { day: 'Tue', period: 3, time: '10:15 – 11:00', courseId: 'math-8', room: 'Block A · 204' },
  { day: 'Tue', period: 4, time: '11:05 – 11:50', courseId: 'ict-8', room: 'Computer Lab' },
  { day: 'Wed', period: 1, time: '08:15 – 09:00', courseId: 'eng-8', room: 'Block B · 102' },
  { day: 'Wed', period: 2, time: '09:05 – 09:50', courseId: 'geo-8', room: 'Block C · 201' },
  { day: 'Wed', period: 3, time: '10:15 – 11:00', courseId: 'phys-8', room: 'Science Lab 1' },
  { day: 'Wed', period: 4, time: '11:05 – 11:50', courseId: 'rme-8', room: 'Chapel Hall' },
  { day: 'Thu', period: 1, time: '08:15 – 09:00', courseId: 'math-8', room: 'Block A · 204' },
  { day: 'Thu', period: 2, time: '09:05 – 09:50', courseId: 'amh-8', room: 'Block B · 105' },
  { day: 'Thu', period: 3, time: '10:15 – 11:00', courseId: 'civ-8', room: 'Block C · 106' },
  { day: 'Thu', period: 4, time: '11:05 – 11:50', courseId: 'chem-8', room: 'Science Lab 2' },
  { day: 'Fri', period: 1, time: '08:15 – 09:00', courseId: 'bio-8', room: 'Bio Lab · 108' },
  { day: 'Fri', period: 2, time: '09:05 – 09:50', courseId: 'ict-8', room: 'Computer Lab' },
  { day: 'Fri', period: 3, time: '10:15 – 11:00', courseId: 'eng-8', room: 'Block B · 102' },
  { day: 'Fri', period: 4, time: '11:05 – 11:50', courseId: 'math-8', room: 'Block A · 204' },
];

export const INITIAL_PORTAL_STATE: PortalState = {
  completedLessonIds: ['mth-1', 'phy-1', 'chm-1', 'eng-1', 'ict-1'],
  assignments: INITIAL_ASSIGNMENTS,
  students: INITIAL_STUDENTS,
  selectedStudentId: INITIAL_STUDENTS[0].id,
  attendanceDays: INITIAL_ATTENDANCE,
  calendarEvents: INITIAL_CALENDAR_EVENTS,
  announcements: INITIAL_ANNOUNCEMENTS,
  readAnnouncementIds: ['ann-3', 'ann-4'],
  bookmarkedCourseIds: ['math-8', 'phys-8', 'ict-8'],
};

export function getLetterGrade(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 85) return 'A-';
  if (score >= 80) return 'B+';
  if (score >= 75) return 'B';
  if (score >= 70) return 'B-';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}

export function getStudentAverage(student: StudentRecord, term: 'sem1' | 'sem2' | 'year' = 'year'): number {
  if (!student.grades.length) return 0;
  let totalWeight = 0;
  let weightedSum = 0;
  for (const g of student.grades) {
    const score =
      term === 'sem1' ? g.semester1 : term === 'sem2' ? g.semester2 : (g.semester1 + g.semester2) / 2;
    weightedSum += score * g.creditHours;
    totalWeight += g.creditHours;
  }
  return totalWeight ? weightedSum / totalWeight : 0;
}

export function getStudentRank(students: StudentRecord[], studentId: string): number {
  const sorted = [...students].sort((a, b) => getStudentAverage(b, 'year') - getStudentAverage(a, 'year'));
  const idx = sorted.findIndex((s) => s.id === studentId);
  return idx >= 0 ? idx + 1 : 1;
}

export function getAttendanceSummary(days: AttendanceDay[], studentId: string) {
  let present = 0;
  let late = 0;
  let absent = 0;
  let excused = 0;
  for (const d of days) {
    const s = d.statusByStudent[studentId];
    if (s === 'present') present++;
    else if (s === 'late') late++;
    else if (s === 'absent') absent++;
    else if (s === 'excused') excused++;
  }
  const counted = present + late + absent;
  const rate = counted > 0 ? ((present + late * 0.5) / counted) * 100 : 100;
  return { present, late, absent, excused, total: days.length, rate };
}
