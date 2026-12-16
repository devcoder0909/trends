import type { FaqItem } from '@/lib/schema/jsonld';

export interface CbseHighlightRow {
  label: string;
  value: string;
  href?: string;
}

export interface CbseTimelineRow {
  event: string;
  date: string;
  details: string;
  status: 'Completed' | 'Ongoing' | 'Upcoming' | 'Expected';
}

export interface CbseDateSheetRow {
  date: string;
  day: string;
  code: string;
  subject: string;
  timing: string;
}

export interface CbseSqpRow {
  subject: string;
  code: string;
  split: string;
  portalUrl: string;
  portalLabel: string;
}

export interface CbsePatternWeightRow {
  category: string;
  share: string;
  questionTypes: string;
  prepFocus: string;
}

export interface CbseTheoryPracticalRow {
  group: string;
  split: string;
  passNorm: string;
  examples: string;
}

export interface CbseFunnelLink {
  label: string;
  href: string;
  tag: 'Entrance Exam' | 'Odisha Directory';
  detail: string;
}

export const CBSE_OFFICIAL_SQP_X_URL = 'https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html';
export const CBSE_OFFICIAL_SQP_XII_URL = 'https://cbseacademic.nic.in/SQP_CLASSXII_2026-27.html';

export const CBSE_2027_HIGHLIGHTS: CbseHighlightRow[] = [
  { label: 'Board Name', value: 'CBSE' },
  { label: 'Full Form', value: 'Central Board of Secondary Education' },
  { label: 'Examinations Covered', value: 'Class 10 (Secondary, 83 subjects) & Class 12 (Senior Secondary, 121 subjects)' },
  { label: 'Theory Exam Timing', value: '10:30 AM – 1:30 PM IST (15-min reading time from 10:15 AM)' },
  { label: 'Passing Criteria', value: 'Class 10: 33% aggregate (Theory + IA) · Class 12: 33% separately in Theory & Practical' },
  { label: 'Regional Offices', value: '16 Regional Offices across India (Bhubaneswar + 15 others)' },
  { label: 'Official Exam Portal', value: 'cbse.gov.in', href: 'https://www.cbse.gov.in' },
  { label: 'Official SQP & Syllabus Portal', value: 'cbseacademic.nic.in', href: 'https://cbseacademic.nic.in' },
  { label: 'Official Results Portal', value: 'results.cbse.nic.in & DigiLocker', href: 'https://results.cbse.nic.in' },
];

export const CBSE_2027_TIMELINE: CbseTimelineRow[] = [
  {
    event: 'Official 2027 Date Sheet Released',
    date: 'Nov 6, 2026',
    details: 'Published on cbse.gov.in (~101 days before exams start)',
    status: 'Completed',
  },
  {
    event: 'Winter-Bound School Practicals',
    date: 'Nov 9 – Dec 19, 2026',
    details: 'Early practical & internal assessment window for winter-bound schools',
    status: 'Ongoing',
  },
  {
    event: '75% Attendance Calculation Cut-Off',
    date: 'Jan 1, 2027',
    details: 'Schools compile final attendance records for admit card eligibility',
    status: 'Upcoming',
  },
  {
    event: 'Regular School Practicals & IA',
    date: 'Jan 1 – Feb 13, 2027',
    details: 'Mandatory lab practicals, projects & internal assessments (no extensions)',
    status: 'Upcoming',
  },
  {
    event: 'CBSE Admit Card 2027 Release',
    date: 'First Week of Feb 2027',
    details: 'Regular students collect from school; private via Pariksha Sangam',
    status: 'Expected',
  },
  {
    event: 'Class 10 Phase 1 (Main Exams)',
    date: 'Feb 16 – Mar 9, 2027',
    details: 'Compulsory for all Class 10 students across 83 subjects',
    status: 'Upcoming',
  },
  {
    event: 'Class 12 Board Examinations',
    date: 'Feb 16 – Apr 9, 2027',
    details: 'Science, Commerce & Humanities across 121 subjects',
    status: 'Upcoming',
  },
  {
    event: 'Class 10 Phase 1 Results',
    date: 'April 2027',
    details: 'Published on results.cbse.nic.in & DigiLocker; provisional Class 11 starts',
    status: 'Expected',
  },
  {
    event: 'Class 10 Phase 2 (Optional / Improvement)',
    date: 'May 2027',
    details: 'Improve up to 3 subjects or clear 1–2 compartment papers (Best-of-Two applies)',
    status: 'Upcoming',
  },
  {
    event: 'Class 12 & Phase 2 Results',
    date: 'May / June 2027',
    details: 'Consolidated marksheets & migration certificates issued digitally',
    status: 'Expected',
  },
];

export const CBSE_2027_CLASS10_DATESHEET: CbseDateSheetRow[] = [
  { date: 'Feb 17, 2027', day: 'Wed', code: '041 / 241', subject: 'Mathematics (Standard & Basic)', timing: '10:30 AM – 1:30 PM' },
  { date: 'Feb 22, 2027', day: 'Mon', code: '086', subject: 'Science', timing: '10:30 AM – 1:30 PM' },
  { date: 'Feb 26, 2027', day: 'Fri', code: '184 / 101', subject: 'English (Lang & Lit / Communicative)', timing: '10:30 AM – 1:30 PM' },
  { date: 'Feb 27, 2027', day: 'Sat', code: '013', subject: 'Odia (Regional Language)', timing: '10:30 AM – 1:30 PM' },
  { date: 'Mar 3, 2027', day: 'Wed', code: '002 / 085', subject: 'Hindi (Course A & Course B)', timing: '10:30 AM – 1:30 PM' },
  { date: 'Mar 8, 2027', day: 'Mon', code: '087', subject: 'Social Science', timing: '10:30 AM – 1:30 PM' },
];

export const CBSE_2027_CLASS12_DATESHEET: CbseDateSheetRow[] = [
  { date: 'Feb 16, 2027', day: 'Tue', code: '042', subject: 'Physics', timing: '10:30 AM – 1:30 PM' },
  { date: 'Feb 23, 2027', day: 'Tue', code: '055', subject: 'Accountancy', timing: '10:30 AM – 1:30 PM' },
  { date: 'Feb 27, 2027', day: 'Sat', code: '043', subject: 'Chemistry', timing: '10:30 AM – 1:30 PM' },
  { date: 'Mar 5, 2027', day: 'Fri', code: '301 / 001', subject: 'English (Core & Elective)', timing: '10:30 AM – 1:30 PM' },
  { date: 'Mar 9, 2027', day: 'Tue', code: '041 / 241', subject: 'Mathematics & Applied Mathematics', timing: '10:30 AM – 1:30 PM' },
  { date: 'Mar 25, 2027', day: 'Thu', code: '044', subject: 'Biology', timing: '10:30 AM – 1:30 PM' },
  { date: 'Apr 1, 2027', day: 'Thu', code: '054', subject: 'Business Studies', timing: '10:30 AM – 1:30 PM' },
];

export const CBSE_2026_27_SQP_CLASS10: CbseSqpRow[] = [
  { subject: 'Science', code: '086', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Mathematics Standard', code: '041', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Mathematics Basic', code: '241', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Social Science', code: '087', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'English (Lang & Lit / Comm.)', code: '184 / 101', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Hindi (Course A & B)', code: '002 / 085', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Odia', code: '013', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_X_URL, portalLabel: 'SQP & MS Portal' },
];

export const CBSE_2026_27_SQP_CLASS12: CbseSqpRow[] = [
  { subject: 'Physics', code: '042', split: '70T + 30 P', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Chemistry', code: '043', split: '70T + 30 P', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Mathematics & Applied Maths', code: '041 / 241', split: '80T + 20 IA', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Biology', code: '044', split: '70T + 30 P', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Accountancy', code: '055', split: '80T + 20 Project', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'Business Studies', code: '054', split: '80T + 20 Project', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
  { subject: 'English Core', code: '301', split: '80T + 20 ALS', portalUrl: CBSE_OFFICIAL_SQP_XII_URL, portalLabel: 'SQP & MS Portal' },
];

export const CBSE_2027_QUESTION_WEIGHTAGE: CbsePatternWeightRow[] = [
  {
    category: 'Competency-Based Questions',
    share: '50%',
    questionTypes: 'Case/source-based integrated questions, data interpretation, assertion-reasoning & real-life application MCQs',
    prepFocus: 'NCERT in-text boxes, activities, graphs & official SQP case passages',
  },
  {
    category: 'Objective Type / MCQs',
    share: '20%',
    questionTypes: 'Standalone multiple-choice & very short objective questions checking core concept clarity',
    prepFocus: 'Formula recall, definitions, chemical equations & direct conceptual facts',
  },
  {
    category: 'Descriptive (Short & Long Answer)',
    share: '30%',
    questionTypes: 'Constructed-response 2-mark, 3-mark & 5-mark analytical or derivation questions',
    prepFocus: 'Stepwise Marking Scheme value points, labeled diagrams & clear formats',
  },
];

export const CBSE_2027_THEORY_PRACTICAL_SPLIT: CbseTheoryPracticalRow[] = [
  {
    group: 'Lab-Based Science & CS (Class 12)',
    split: '70 Theory + 30 Practical',
    passNorm: '23/70 Theory & 10/30 Practical separately',
    examples: 'Physics (042), Chemistry (043), Biology (044), CS (083), IP (065)',
  },
  {
    group: 'Core Non-Lab & Class 10 Papers',
    split: '80 Theory + 20 Internal / Project',
    passNorm: 'Class 12: 27/80 & 7/20 separately · Class 10: 33/100 combined',
    examples: 'Maths (041/241), Accountancy (055), BST (054), English, Class 10 Science/SST',
  },
  {
    group: 'Class 10 Skill & Computer Subjects',
    split: '50 Theory + 50 Practical',
    passNorm: '33% combined out of 100 (can replace 1 failed elective)',
    examples: 'Computer Applications (165), Artificial Intelligence (417), IT (402)',
  },
];

export const CBSE_2027_PRACTICAL_ADMIT_SUMMARY: Array<[string, string, string]> = [
  ['Attendance Requirement', 'Minimum 75% (calculated up to Jan 1, 2027)', 'Up to 25% condonation only for genuine medical/sports cases via school & RO'],
  ['Regular Practical Window', 'Jan 1 – Feb 13, 2027', 'Mandatory SOP; no extensions after Feb 13 as theory begins Feb 16'],
  ['Practical Marks Upload', 'Locked concurrently on CBSE portal', 'Marks treated as final; no correction requests after submission'],
  ['Admit Card Release', 'First week of Feb 2027 (Expected)', 'Regular students collect school-attested copy; private via Pariksha Sangam'],
  ['Exam-Day Entry Items', 'Admit Card + School ID + Transparent Pouch', 'No phones, smartwatches, Bluetooth devices, or opaque stationery boxes'],
];

export const CBSE_2027_RESULTS_SUMMARY: Array<[string, string, string]> = [
  ['Class 10 Phase 1 Result', 'April 2027 (Expected)', 'results.cbse.nic.in & DigiLocker; unlocks provisional Class 11 admissions'],
  ['Class 10 Phase 2 Result', 'June 2027 (Expected)', 'Best-of-Two marks retained across up to 3 improved subjects'],
  ['Class 12 Result & Migration', 'May 2027 (Expected)', 'Digital marksheet + migration certificate via DigiLocker for JoSAA/NEET/SAMS'],
  ['Percentage Calculation', 'No official overall % or division by CBSE', 'Schools & portals use Best-of-5 (check JoSAA PCM + Lang + 5th subject)'],
];

export const CBSE_MICRO_FAQS: Record<
  'dateSheet' | 'samplePapers' | 'examPattern' | 'admitCard' | 'results' | 'twoPhase',
  FaqItem[]
> = {
  dateSheet: [
    {
      question: 'When did CBSE release the 2027 Class 10 and Class 12 Date Sheet?',
      answer: 'CBSE officially released the Class 10 and Class 12 Board Exam 2027 Date Sheet on November 6, 2026 on cbse.gov.in — roughly 101 days before exams start on February 16, 2027.',
    },
    {
      question: 'What are the reporting and writing timings for CBSE 2027 theory exams?',
      answer: 'All standard theory exams run from 10:30 AM to 1:30 PM IST, with a 15-minute question-paper reading window from 10:15 AM to 10:30 AM.',
    },
    {
      question: 'When is the CBSE Class 10 Odia (013) exam scheduled in 2027?',
      answer: 'CBSE Class 10 Odia (Subject Code 013) is scheduled for February 27, 2027 (Saturday) from 10:30 AM to 1:30 PM IST. Always cross-check the final cbse.gov.in PDF for amendments.',
    },
  ],
  samplePapers: [
    {
      question: 'Where can students download official CBSE 2026–27 SQPs and Marking Schemes?',
      answer: 'Official 2026–27 Sample Question Papers (SQP) and stepwise Marking Schemes (MS) are hosted free on cbseacademic.nic.in under SQP_CLASSX_2026-27.html (Class 10) and SQP_CLASSXII_2026-27.html (Class 12).',
    },
    {
      question: 'Are CBSE board questions asked directly from the 2026–27 Sample Papers?',
      answer: 'Exact questions rarely repeat, but the Sample Papers reveal the exact Section A–E blueprint, competency-based question ratio, internal choice pattern, and stepwise marking scheme rules used in board evaluation.',
    },
  ],
  examPattern: [
    {
      question: 'What is the CBSE 2027 competency-based question percentage?',
      answer: 'Theory question papers follow a 50/20/30 structure: 50% competency-based questions (case/source-based, assertion-reasoning, data interpretation), 20% objective MCQs, and 30% descriptive short/long answers.',
    },
    {
      question: 'Is separate passing required in Theory and Practical for CBSE Class 10 and 12?',
      answer: 'In Class 10, students need 33% combined (Theory + Internal Assessment out of 100). In Class 12, students must score 33% separately in Theory (23/70 or 27/80) AND separately in Practical/IA (10/30 or 7/20).',
    },
  ],
  admitCard: [
    {
      question: 'Is 75% attendance mandatory for the CBSE 2027 Admit Card?',
      answer: 'Yes. CBSE requires at least 75% attendance calculated up to January 1, 2027 for regular students. Up to 25% relaxation is allowed only for documented medical emergencies or authorized sports events routed through the school to the Regional Office.',
    },
    {
      question: 'When are CBSE 2027 Regular Practical Exams conducted and can they be postponed?',
      answer: 'Regular school practicals run from January 1 to February 13, 2027. Missed practicals due to valid reasons may only be rescheduled within this window; no extensions are granted after February 13, 2027.',
    },
    {
      question: 'How do regular vs private candidates get their CBSE 2027 Admit Card?',
      answer: 'Regular students receive signed, school-attested admit cards directly from their school in early February 2027. Private candidates download admit cards online through cbse.gov.in Pariksha Sangam.',
    },
  ],
  results: [
    {
      question: 'Does CBSE publish an official percentage or topper list for Class 10 & 12?',
      answer: 'No. CBSE does not calculate or display an overall percentage, division, or merit/topper list. Schools and universities compute Best-of-5 (or exam-specific subject aggregates like JoSAA PCM + Language + 5th subject).',
    },
    {
      question: 'When are CBSE 2027 Class 10 Phase 1, Phase 2, and Class 12 results expected?',
      answer: 'Class 10 Phase 1 results are expected in April 2027 (enabling provisional Class 11 admissions), Class 12 results in May 2027, and Class 10 Phase 2 consolidated results in June 2027 on results.cbse.nic.in and DigiLocker.',
    },
  ],
  twoPhase: [
    {
      question: 'Can a Class 10 student skip Phase 1 (Feb 2027) and write all exams in Phase 2 (May 2027)?',
      answer: 'No. Phase 1 is compulsory for all regular Class 10 students. Candidates who are absent from or fail 3 or more subjects in Phase 1 are placed in Essential Repeat and cannot appear in Phase 2.',
    },
    {
      question: 'How many subjects can a passed student improve in Class 10 Phase 2?',
      answer: 'Passed Class 10 candidates can opt for Phase 2 in up to 3 subjects (from Science, Mathematics, Social Science, and languages) to improve marks. CBSE retains the Best-of-Two score.',
    },
    {
      question: 'Are Class 10 internal assessments repeated in Phase 2 (May 2027)?',
      answer: 'No. Internal assessments and practicals (20 marks) are conducted only once before Phase 1 and are carried forward automatically into Phase 2.',
    },
  ],
};

export const CBSE_MASTER_FAQS: FaqItem[] = [
  {
    question: 'When are CBSE Class 10 and Class 12 Board Exams 2027 scheduled?',
    answer: 'CBSE released the 2027 Date Sheet on November 6, 2026. Class 10 Phase 1 runs Feb 16 – Mar 9, 2027 (83 subjects), optional Class 10 Phase 2 runs in May 2027, and Class 12 runs Feb 16 – Apr 9, 2027 (121 subjects). Regular practicals run Jan 1 – Feb 13, 2027.',
  },
  {
    question: 'What are the official CBSE websites for date sheets, SQPs, and results?',
    answer: 'Use cbse.gov.in for date sheets and exam circulars, cbseacademic.nic.in for 2026–27 syllabi, Sample Question Papers (SQP) and Marking Schemes, and results.cbse.nic.in plus DigiLocker for marksheets and migration certificates.',
  },
  {
    question: 'How does the CBSE Class 10 Two-Phase Exam 2027 work?',
    answer: 'Phase 1 (Feb 16 – Mar 9, 2027) is mandatory for all Class 10 students. Phase 2 (May 2027) is an optional improvement/compartment window for passed students (up to 3 subjects) or those with 1–2 compartments. Best-of-Two scores apply; missing or failing 3+ subjects triggers Essential Repeat.',
  },
  {
    question: 'What is the passing marks rule for CBSE Class 10 vs Class 12 in 2027?',
    answer: 'Class 10 students must score 33% combined (Theory + Internal Assessment out of 100). Class 12 students must score 33% separately in Theory (23/70 or 27/80) AND separately in Practical/Internal Assessment (10/30 or 7/20).',
  },
  {
    question: 'What is the question paper pattern for CBSE Board Exams 2027?',
    answer: 'CBSE theory papers follow a 50% competency-based (case/source-based, assertion-reasoning), 20% objective MCQ, and 30% descriptive short/long answer split under the NEP-aligned assessment framework.',
  },
  {
    question: 'Where is the CBSE Regional Office for Odisha located?',
    answer: 'The CBSE Regional Office, Bhubaneswar is located at Plot No. 4 (Pt.), Shailashree Vihar, Chandrashekharpur, Bhubaneswar, Odisha – 751021, one of 16 CBSE Regional Offices in India.',
  },
  {
    question: 'How is the CBSE Best-of-5 percentage rule applied for college admissions?',
    answer: 'CBSE does not declare an official percentage. Most schools calculate Best-of-5 (1 compulsory language + highest 4 subjects). For JoSAA/NIT/IIT, the 75% criterion counts PCM + one Language + one 5th subject; NEET-UG checks 50% PCB (40% reserved).',
  },
  {
    question: 'What is the minimum attendance required to receive the CBSE 2027 Admit Card?',
    answer: 'Regular students need at least 75% attendance compiled up to January 1, 2027. Condonation up to 25% is granted only for documented medical or authorized sports cases submitted by the school to the Regional Office.',
  },
];

export const CBSE_AFTER_12TH_FUNNEL: CbseFunnelLink[] = [
  { label: 'JEE Main 2027 (Odisha)', href: '/exams/jee-main-odisha/', tag: 'Entrance Exam', detail: 'NIT Rourkela, IIIT, OUTR & VSSUT cutoffs' },
  { label: 'NEET UG 2027 (Odisha)', href: '/exams/neet-ug-odisha/', tag: 'Entrance Exam', detail: '85% State Quota & AIIMS BBSR MBBS seats' },
  { label: 'OJEE 2027 Guide', href: '/exams/ojee/', tag: 'Entrance Exam', detail: 'B.Tech LE, MBA, MCA, B.Pharm & TFW seats' },
  { label: 'KIITEE 2027 Guide', href: '/exams/kiitee/', tag: 'Entrance Exam', detail: 'Free application, slot booking & courses' },
  { label: 'CLAT 2027 (Odisha)', href: '/exams/clat-odisha/', tag: 'Entrance Exam', detail: 'NLUO Cuttack, KIIT & SOA law admissions' },
  { label: 'Odisha B.Tech Colleges', href: '/btech-colleges-odisha/', tag: 'Odisha Directory', detail: 'Fees, placements & JoSAA/OJEE cutoffs' },
  { label: 'Odisha Medical Colleges', href: '/medical-colleges-odisha/', tag: 'Odisha Directory', detail: 'Govt & private MBBS fees and ranks' },
  { label: 'Odisha BBA Colleges', href: '/top-bba-colleges-in-odisha/', tag: 'Odisha Directory', detail: 'Management UG fees & SAMS/+2 entry' },
  { label: 'Odisha BCA Colleges', href: '/bca-colleges-odisha/', tag: 'Odisha Directory', detail: 'Computer applications fees & placements' },
];
