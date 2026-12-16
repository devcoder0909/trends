import type { FaqItem } from '@/lib/schema/jsonld';

export interface OfficialPortalRow {
  portal: string;
  url: string;
  purpose: string;
  bestFor: string;
}

export interface ClassResourceRow {
  className: string;
  focusSubjects: string;
  ncertResource: string;
  referenceBooks: string;
}

export interface SubjectDetailRow {
  subject: string;
  code: string;
  ncertFocus: string;
  recommendedBooks: string;
  pyqTip: string;
}

export interface DeepGuideLink {
  href: string;
  label: string;
}

export const CBSE_OFFICIAL_PORTALS_TABLE: OfficialPortalRow[] = [
  {
    portal: 'cbse.gov.in (Main Website)',
    url: 'https://www.cbse.gov.in',
    purpose: 'Official CBSE main website for board notifications, circular orders, regional office notices, admit cards (private), and the CBSE board date sheet 2027 PDF.',
    bestFor: 'Exam dates, circulars, SOPs & verified board announcements',
  },
  {
    portal: 'cbseacademic.nic.in (Academic Portal)',
    url: 'https://cbseacademic.nic.in',
    purpose: 'Official CBSE academic website hosting curriculum PDFs for Classes 9–12, cbseacademic nic in class 10 & 12 Sample Question Papers (SQP), Marking Schemes (MS), and question banks.',
    bestFor: 'Syllabus PDFs, SQPs, Marking Schemes & competency guidelines',
  },
  {
    portal: 'cbseresults.nic.in / results.cbse.nic.in',
    url: 'https://results.cbse.nic.in',
    purpose: 'Dedicated NIC result servers publishing the CBSE Class 10 board result, Class 12 CBSE board result, supplementary scorecards, and re-evaluation outcomes.',
    bestFor: 'Checking 10th & 12th CBSE result date & scorecards',
  },
  {
    portal: 'digilocker.gov.in (DigiLocker CBSE)',
    url: 'https://www.digilocker.gov.in',
    purpose: 'Official Government of India digital wallet issuing legally valid DigiLocker CBSE marksheets, passing certificates, and migration certificates.',
    bestFor: 'Downloading digital marksheets for JoSAA, NEET, CUET & SAMS',
  },
  {
    portal: 'saras.cbse.gov.in (SARAS Directory)',
    url: 'https://saras.cbse.gov.in',
    purpose: 'CBSE School Affiliation Re-Engineered Automation System to verify affiliation numbers, streams offered, and search CBSE schools near me by state or district.',
    bestFor: 'Verifying genuine CBSE-affiliated schools & Class 11–12 admissions',
  },
];

export const CBSE_CLASS_9_TO_12_BOOKS: ClassResourceRow[] = [
  {
    className: 'Class 9',
    focusSubjects: 'Maths, Science, Social Science, English, Hindi / Odia',
    ncertResource: 'NCERT Class 9 textbooks & Exemplar problems (cbse syllabus class 9 foundation)',
    referenceBooks: 'NCERT Exemplar + structured competency question banks for Class 9th annual exams',
  },
  {
    className: 'Class 10',
    focusSubjects: 'Maths Standard (041) & Basic (241), Science (086), SST (087), English (184), Hindi/Odia',
    ncertResource: 'NCERT books, NCERT solutions for Class 10 Maths & in-text Science activities',
    referenceBooks: 'Oswaal books for Class 10, Oswaal sample paper Class 10 & Educart Class 10 question banks',
  },
  {
    className: 'Class 11',
    focusSubjects: 'Physics (042), Chemistry (043), Biology (044), Maths (041), Accountancy, Business Studies, Pol. Science',
    ncertResource: 'Class 11 Physics syllabus NCERT Part I & II, Chemistry & Biology conceptual chapters',
    referenceBooks: 'NCERT Exemplar + SL Arora conceptual numericals for Physics & core reference guides',
  },
  {
    className: 'Class 12',
    focusSubjects: 'Physics, Chemistry, Biology, Maths, Business Studies, Accountancy, Political Science, English Core',
    ncertResource: 'NCERT books Class 12 — 12th Physics NCERT, NCERT Chemistry Class 12 & NCERT Biology Class 12',
    referenceBooks: 'SL Arora Physics Class 12, Chemistry reaction notes, Biology Class 12 notes & official SQPs',
  },
];

export const CBSE_CLASS_10_SUBJECT_GUIDE: SubjectDetailRow[] = [
  {
    subject: 'Mathematics Standard & Basic',
    code: '041 / 241',
    ncertFocus: 'NCERT solutions for Class 10 Maths: Algebra (20M), Geometry (15M), Trigonometry (12M), Mensuration (10M), Statistics & Probability (11M).',
    recommendedBooks: 'NCERT + NCERT Exemplar + Oswaal books for Class 10 & Educart Class 10 Maths sample papers.',
    pyqTip: 'Solve 10th CBSE Maths question paper sets from the last 5 years to master 3-mark proofs and case-based problems.',
  },
  {
    subject: 'Science (Physics, Chem & Bio)',
    code: '086',
    ncertFocus: 'Chemical Substances (25M), World of Living (25M), Natural Phenomena (12M), Electricity & Environment (18M) with NCERT activity boxes.',
    recommendedBooks: 'NCERT Science + Oswaal sample paper Class 10 + Educart Class 10 competency bank.',
    pyqTip: 'Practice balanced chemical equations, ray diagrams, circuit numericals, and assertion-reasoning MCQs.',
  },
  {
    subject: 'Social Science (SST)',
    code: '087',
    ncertFocus: 'Equal 20 marks each across History, Geography, Political Science, and Economics (80T + 20 IA).',
    recommendedBooks: 'All 4 NCERT textbooks + official CBSE map-work list + 5-year SST PYQs.',
    pyqTip: 'Write bullet-pointed 3M and 5M answers anchored to dates, terms, and exact prescribed map locations.',
  },
  {
    subject: 'English (Lang & Lit / Comm.)',
    code: '184 / 101',
    ncertFocus: 'Reading (20M), Writing & Grammar (20M), and Literature — First Flight & Footprints (40M).',
    recommendedBooks: 'NCERT readers + Oswaal sample paper Class 10 for unseen passages & formal letters.',
    pyqTip: 'Stick to exact word limits (100–120 words) and official formal letter & analytical paragraph formats.',
  },
  {
    subject: 'Hindi A / B & Odia',
    code: '002 / 085 / 013',
    ncertFocus: 'Comprehension, grammar accuracy, prose/poetry analysis, and structured creative writing.',
    recommendedBooks: 'Prescribed NCERT/CBSE language texts + cbseacademic.nic.in SQPs.',
    pyqTip: 'Revise grammar rules and practice spelling/formatting under timed 3-hour mock runs.',
  },
];

export const CBSE_CLASS_12_SUBJECT_GUIDE: SubjectDetailRow[] = [
  {
    subject: 'Physics Class 12',
    code: '042',
    ncertFocus: '12th Physics NCERT Part I & II: Electrostatics & Current (16M), Magnetism/EMI/AC (17M), Optics (18M), Dual Nature/Atoms/Nuclei (12M), Semiconductors (7M).',
    recommendedBooks: 'NCERT Physics Class 12 + SL Arora Physics Class 12 for derivations & extra numericals.',
    pyqTip: 'Rehearse ray optics diagrams, Kirchhoff numericals, and graph-based competency questions (min 23/70 Theory + 10/30 Practical).',
  },
  {
    subject: 'Chemistry Class 12',
    code: '043',
    ncertFocus: '12 class Chemistry syllabus: Physical (23M), Inorganic (14M), and Organic Chemistry & Biomolecules (33M) — Solutions Class 12 notes are high yield.',
    recommendedBooks: 'NCERT Chemistry Class 12 (in-text + back exercises) + reaction mechanism charts.',
    pyqTip: 'Master named organic reactions, Nernst equation numericals, and IUPAC coordination nomenclature.',
  },
  {
    subject: 'Biology Class 12',
    code: '044',
    ncertFocus: 'Biology Class 12 syllabus: Reproduction (16M), Genetics & Evolution (20M), Human Welfare (12M), Biotechnology (12M), Ecology (10M).',
    recommendedBooks: 'NCERT Biology Class 12 + self-made Biology Class 12 notes for diagrams & NEET alignment.',
    pyqTip: 'Annotate every NCERT diagram and table; memorize exact processes (PCR, transcription, pedigree analysis).',
  },
  {
    subject: 'Mathematics & Applied Maths',
    code: '041 / 241',
    ncertFocus: 'Calculus (35M / 44%), Vectors & 3D (14M), Algebra (10M), Relations & Functions (8M), Probability (8M), Linear Programming (5M).',
    recommendedBooks: 'NCERT Class 12 Maths + NCERT Exemplar + 2026–27 SQP sets.',
    pyqTip: 'Focus on stepwise integration, differential equations, and Bayes theorem formatting for partial credit.',
  },
  {
    subject: 'Business Studies & Accountancy',
    code: '054 / 055',
    ncertFocus: 'Business Studies Class 12 (Management 50M + Finance/Marketing 30M); Accountancy (Partnership 36M + Companies 24M + Cash Flow/Ratios 20M).',
    recommendedBooks: 'NCERT textbooks + official CBSE Marking Scheme answer keys for ledger & case-study style.',
    pyqTip: 'Underline management principles inside case-study answers and draw clean working notes in Accountancy.',
  },
  {
    subject: 'Political Science & English Class 12',
    code: '028 / 301',
    ncertFocus: 'Political Science Class 12 (Contemporary World Politics & Politics in India); English Class 12 Core (Reading 22M, Writing 18M, Literature 40M).',
    recommendedBooks: 'NCERT Pol. Science & Flamingo/Vistas readers + cbseacademic.nic.in Marking Schemes.',
    pyqTip: 'Practice cartoon/source-based Political Science items and strict notice/report/article formats in English.',
  },
];

export const CBSE_DIGILOCKER_RESULT_STEPS: string[] = [
  'Visit the official CBSE result portal at cbseresults.nic.in or results.cbse.nic.in once the board announces the 10th or 12th CBSE result date (expected April 2027 for Class 10 Phase 1, May 2027 for Class 12, and June 2027 for Class 10 Phase 2).',
  'Click the exact link for "Secondary School Examination (Class X) Results 2027" or "Senior School Certificate Examination (Class XII) Results 2027".',
  'Enter your Roll Number, School Number, Date of Birth (Class 10), and Admit Card ID printed on your official CBSE 2027 hall ticket.',
  'Submit the form, verify subject-wise theory, practical/internal marks, and positional grades (A1–E), and download/print the provisional scorecard.',
  'To download the official DigiLocker CBSE result marksheet and migration certificate, visit digilocker.gov.in (or open the DigiLocker mobile app) and sign in using your Aadhaar-linked mobile number or 6-digit school-issued Security PIN.',
  'Select "Central Board of Secondary Education (CBSE)", enter the exam year (2027) and your Roll Number, and save the digitally signed PDF marksheet, passing certificate, and migration certificate for JoSAA, NEET, CUET, or SAMS Odisha counselling.',
];

export const CBSE_EXTENDED_MASTER_FAQS: FaqItem[] = [
  {
    question: 'When are CBSE Board Exams 2027 scheduled for Class 10 and Class 12?',
    answer: 'CBSE released the official 2027 CBSE board date sheet on November 6, 2026 on cbse.gov.in. Regular practicals run January 1 – February 13, 2027, Class 10 Phase 1 runs February 16 – March 9, 2027 (optional Phase 2 in May 2027), and Class 12 runs February 16 – April 9, 2027.',
  },
  {
    question: 'What is the difference between cbse.gov.in, cbseacademic.nic.in, and cbseresults.nic.in?',
    answer: 'cbse.gov.in is the CBSE main website for date sheets, circulars, and admit cards; cbseacademic.nic.in is the CBSE academic website for Class 9–12 syllabi, Sample Question Papers (SQP), and Marking Schemes; cbseresults.nic.in (and results.cbse.nic.in) publish Class 10 and Class 12 CBSE board results.',
  },
  {
    question: 'How does the CBSE Class 10 Two-Phase Exam 2027 work?',
    answer: 'Phase 1 (Feb 16 – Mar 9, 2027) is mandatory for every regular Class 10 student. Phase 2 (May 2027) lets passed students improve up to 3 subjects or clear 1–2 compartment papers under Best-of-Two scoring. Being absent from or failing 3+ subjects in Phase 1 triggers Essential Repeat.',
  },
  {
    question: 'What is the CBSE passing marks rule for Class 10 vs Class 12 in 2027?',
    answer: 'CBSE Class 10 requires 33% combined marks (Theory + Internal Assessment out of 100) per subject. CBSE Class 12 requires 33% separately in Theory (23/70 or 27/80) AND separately in Practical/Internal Assessment (10/30 or 7/20).',
  },
  {
    question: 'What is the CBSE Board Exam 2027 question paper pattern?',
    answer: 'Theory papers follow a 50/20/30 design: 50% competency-based questions (case/source-based, assertion-reasoning, data interpretation), 20% objective MCQs, and 30% descriptive short/long answers evaluated against official Marking Schemes.',
  },
  {
    question: 'How can I download my CBSE 10th or 12th result using DigiLocker CBSE?',
    answer: 'Sign in to digilocker.gov.in or the DigiLocker app using your school-issued 6-digit Security PIN or Aadhaar-linked mobile number, choose Central Board of Secondary Education (CBSE), enter Roll Number and Year 2027, and save your signed digital marksheet and migration certificate.',
  },
  {
    question: 'What is the expected CBSE Board Result Date 2027 for Class 10 and Class 12?',
    answer: 'Class 10 Phase 1 results are expected in April 2027 (unlocking provisional Class 11 admissions), Class 12 results in May 2027, and Class 10 Phase 2 consolidated results in June 2027 on cbseresults.nic.in and DigiLocker.',
  },
  {
    question: 'Which books are best alongside NCERT for CBSE Class 10 and Class 12 2027?',
    answer: 'Start with NCERT textbooks and NCERT solutions for Class 10 Maths / Class 12 NCERT books first. For extra competency practice, students commonly pair NCERT with Oswaal books for Class 10 (Oswaal sample paper Class 10), Educart Class 10 question banks, and SL Arora Physics Class 12.',
  },
  {
    question: 'How do I verify genuine CBSE schools near me for Class 11–12 admission?',
    answer: 'Use the official CBSE SARAS portal (saras.cbse.gov.in) to search CBSE-affiliated schools by state, district, and pin code, verify active affiliation numbers, and check whether Science (PCM/PCB), Commerce, and Humanities streams are approved.',
  },
  {
    question: 'Where is the CBSE Regional Office for Odisha located?',
    answer: 'The CBSE Regional Office, Bhubaneswar (one of 16 CBSE Regional Offices across India) is located at Plot No. 4 (Pt.), Shailashree Vihar, Chandrashekharpur, Bhubaneswar, Odisha – 751021.',
  },
];

export function buildDeepPageFaqs(
  existingFaqs: FaqItem[],
  slug: string,
  examYear: number,
  academicSession: string,
): FaqItem[] {
  const isClass10 = slug.includes('10');
  const isClass12 = slug.includes('12');

  const pool: FaqItem[] = [
    {
      question: `Which official CBSE websites should I check for ${examYear} syllabus, date sheets, and results?`,
      answer: `Check cbse.gov.in (main website for circulars & date sheets), cbseacademic.nic.in (${academicSession} syllabus, SQPs & Marking Schemes), cbseresults.nic.in / results.cbse.nic.in (scorecards), and digilocker.gov.in (digital marksheets).`,
    },
    {
      question: `How can students download the DigiLocker CBSE result marksheet and migration certificate in ${examYear}?`,
      answer: `Activate your DigiLocker account at digilocker.gov.in with your school-issued 6-digit Security PIN or registered mobile number, pick Central Board of Secondary Education, enter your Roll Number and Year ${examYear}, and download the digitally signed PDF marksheet.`,
    },
    {
      question: isClass10
        ? `How many previous year question papers and sample papers should Class 10 students solve for ${examYear}?`
        : isClass12
          ? `Which reference books pair best with NCERT books Class 12 for ${examYear} board exams?`
          : `How do Oswaal, Educart, and SL Arora complement NCERT books for CBSE ${examYear}?`,
      answer: isClass10
        ? `First finish NCERT textbooks and NCERT solutions for Class 10 Maths/Science, then solve the official ${academicSession} SQP on cbseacademic.nic.in plus at least 5 years of 10th CBSE previous year question papers (including 10th CBSE Maths question paper sets) under 3-hour exam timing.`
        : isClass12
          ? `Prioritize NCERT Physics, Chemistry, and Biology textbooks plus self-made Solutions Class 12 notes and Biology Class 12 notes. Pair NCERT with SL Arora Physics Class 12 for extra numericals and official ${academicSession} SQPs for 50% competency practice.`
          : `NCERT textbooks remain the primary board exam source. Students add Oswaal books for Class 10 / Educart Class 10 question banks and SL Arora Physics Class 12 strictly for additional competency-based drills and timed mock tests.`,
    },
    {
      question: 'When is the CBSE board result date expected for Class 10 and Class 12 in 2027?',
      answer: 'Class 10 Phase 1 results are expected in April 2027, Class 12 results in May 2027, and Class 10 Phase 2 consolidated results in June 2027 on cbseresults.nic.in and DigiLocker.',
    },
    {
      question: 'How do I search verified CBSE schools near me for Class 9–12 admissions?',
      answer: 'Search by state, district, or pin code on the official CBSE SARAS affiliation directory (saras.cbse.gov.in) to confirm valid affiliation status and approved senior secondary streams before applying.',
    },
    {
      question: 'Is 75% attendance compulsory to appear in CBSE Board Exams 2027?',
      answer: 'Yes. Regular students need at least 75% attendance compiled up to January 1, 2027. Up to 25% condonation is allowed only for documented medical emergencies or authorized sports events routed through the school to the Regional Office.',
    },
    {
      question: 'Does CBSE publish an official percentage or topper list?',
      answer: 'No. CBSE does not publish an overall percentage, division, or topper list. Schools and admission portals compute Best-of-5 (English + highest 4 subjects), while JoSAA checks PCM + Language + 5th subject and NEET-UG checks PCB aggregate.',
    },
  ];

  const merged: FaqItem[] = [];
  const seen = new Set<string>();
  for (const item of [...existingFaqs, ...pool]) {
    const key = item.question.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(item);
    }
    if (merged.length >= 9) break;
  }
  return merged;
}

export function getDeepGuideInternalLinks(slug: string): DeepGuideLink[] {
  const base: DeepGuideLink[] = [
    { href: '/cbse-board/', label: 'CBSE Board Exams 2027 Hub' },
    { href: '/cbse-board-date-sheet-class-10-12/', label: 'CBSE Class 10 & 12 Date Sheet 2027' },
    { href: '/cbse-class-10-two-phase-exam/', label: 'Class 10 Two-Phase Exam Guide' },
    { href: '/cbse-practical-exam-admit-card/', label: 'Practical Exam SOP & Admit Card 2027' },
    { href: '/cbse-sample-papers-class-10-12/', label: 'CBSE 2026–27 Sample Papers (SQP)' },
    { href: '/cbse-10th-12th-percentage-calculator/', label: 'Best-of-5 Percentage Calculator' },
    { href: '/cbse-bhubaneswar-region-odisha/', label: 'CBSE Bhubaneswar Region (Odisha)' },
    { href: '/exams/jee-main-2027/', label: 'JEE Main 2027 Hub' },
    { href: '/exams/neet-ug-2027/', label: 'NEET UG 2027 Hub' },
    { href: '/exams/cuet-ug-2027/', label: 'CUET UG 2027 Hub' },
  ];
  return base.filter((l) => l.href !== `/${slug}/`);
}
