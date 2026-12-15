import type { FaqItem } from '@/lib/schema/jsonld';

export interface BoardRichTable {
  heading: string;
  intro: string;
  columns: string[];
  rows: string[][];
}

export interface BoardQuickFact {
  label: string;
  value: string;
}

export interface BoardCrossLink {
  href: string;
  title: string;
  subtitle: string;
}

export interface BoardPillarRichContent {
  crossHeading: string;
  quickFacts: BoardQuickFact[];
  overviewHeading: string;
  overviewParagraphs: string[];
  patternTable: BoardRichTable;
  secondaryTable: BoardRichTable;
  crossBoardLinks: BoardCrossLink[];
  faqs: FaqItem[];
}

const CBSE_SUBJECT_UNIT_TABLES: Record<
  string,
  {
    name: string;
    code: string;
    classLevel: 'Class 10' | 'Class 12';
    isPractical: boolean;
    intro: string;
    rows: string[][];
    prepNote: string;
  }
> = {
  'cbse-class-10-maths-syllabus-sample-paper': {
    name: 'Mathematics (Standard & Basic)',
    code: '041 / 241',
    classLevel: 'Class 10',
    isPractical: false,
    intro: 'Official 80-mark theory unit weightage shared across Standard (041) & Basic (241) + 20 Internal Assessment.',
    rows: [
      ['Unit I: Number Systems', 'Real Numbers (Fundamental Theorem, Irrationality proofs)', '06 Marks'],
      ['Unit II: Algebra', 'Polynomials, Pair of Linear Eq., Quadratic Eq., AP', '20 Marks'],
      ['Unit III: Coordinate Geometry', 'Distance Formula & Section Formula', '06 Marks'],
      ['Unit IV: Geometry', 'Triangles (BPT, Similarity) & Circles (Tangents)', '15 Marks'],
      ['Unit V: Trigonometry', 'Ratios, Identities, Heights & Distances', '12 Marks'],
      ['Unit VI: Mensuration', 'Areas Related to Circles, Surface Areas & Volumes', '10 Marks'],
      ['Unit VII: Statistics & Probability', 'Mean, Median, Mode & Classical Probability', '11 Marks'],
    ],
    prepNote: 'Choose Maths Standard (041) if planning Class 11 PCM or Core Commerce Mathematics.',
  },
  'cbse-class-10-science-syllabus-sample-paper': {
    name: 'Science',
    code: '086',
    classLevel: 'Class 10',
    isPractical: false,
    intro: 'Official 80-mark theory weightage across Chemistry, Biology & Physics units + 20 Internal Assessment.',
    rows: [
      ['Chemical Substances – Nature & Behaviour', 'Reactions, Acids/Bases, Metals, Carbon & Periodic Concepts', '25 Marks'],
      ['World of Living', 'Life Processes, Control/Coordination, Reproduction & Heredity', '25 Marks'],
      ['Natural Phenomena', 'Light (Reflection/Refraction) & Human Eye', '12 Marks'],
      ['Effects of Current & Natural Resources', 'Electricity, Magnetic Effects & Our Environment', '18 Marks'],
    ],
    prepNote: 'Focus on NCERT chemical equations, ray diagrams, circuit numericals & activity boxes.',
  },
  'cbse-class-10-social-science-syllabus': {
    name: 'Social Science (SST)',
    code: '087',
    classLevel: 'Class 10',
    isPractical: false,
    intro: 'Equal 20-mark distribution across all 4 NCERT books (80 Theory + 20 Internal Assessment).',
    rows: [
      ['History (India & Contemporary World – II)', 'Nationalism in Europe & India, Global World, Print Culture', '20 Marks'],
      ['Geography (Contemporary India – II)', 'Resources, Agriculture, Minerals, Manufacturing & Lifelines', '20 Marks'],
      ['Political Science (Democratic Politics – II)', 'Power-sharing, Federalism, Political Parties & Outcomes', '20 Marks'],
      ['Economics (Understanding Econ. Dev.)', 'Development, Sectors, Money & Credit, Globalisation', '20 Marks'],
    ],
    prepNote: 'Practice CBSE-prescribed History & Geography map-pointing items for guaranteed marks.',
  },
  'cbse-class-10-english-syllabus-sample-paper': {
    name: 'English (Lang & Lit / Communicative)',
    code: '184 / 101',
    classLevel: 'Class 10',
    isPractical: false,
    intro: 'Standard CBSE Class 10 English 80-mark theory division across Reading, Writing/Grammar & Literature.',
    rows: [
      ['Section A: Reading Skills', 'Discursive Passage & Case-Based Factual Passage', '20 Marks'],
      ['Section B: Writing Skills & Grammar', 'Tenses, Modals, Determiners, Analytical Para & Formal Letters', '20 Marks'],
      ['Section C: Literature (First Flight & Footprints)', 'Reference to Context, Short Answers & Long Value Questions', '40 Marks'],
    ],
    prepNote: 'Strict word-limit adherence and formal letter format maximize Section B scoring.',
  },
  'cbse-class-12-physics-syllabus-sample-paper': {
    name: 'Physics',
    code: '042',
    classLevel: 'Class 12',
    isPractical: true,
    intro: 'Official 70-mark theory unit weightage on cbseacademic.nic.in + 30 Marks Practical Assessment.',
    rows: [
      ['Unit I & II: Electrostatics & Current Electricity', 'Charges, Gauss Law, Capacitance, Kirchhoff & Bridges', '16 Marks'],
      ['Unit III & IV: Magnetism, EMI & AC', 'Biot-Savart, Ampere Law, Faraday Law, LCR & Transformers', '17 Marks'],
      ['Unit V & VI: EM Waves & Optics', 'Ray Optics, Optical Instruments, Interference & Diffraction', '18 Marks'],
      ['Unit VII & VIII: Dual Nature, Atoms & Nuclei', 'Photoelectric Effect, Bohr Model & Nuclear Binding Energy', '12 Marks'],
      ['Unit IX: Electronic Devices', 'Intrinsic/Extrinsic Semiconductors & p-n Junction Diode', '07 Marks'],
    ],
    prepNote: 'Requires >=23/70 in Theory AND >=10/30 in Practical separately to pass Class 12 Physics.',
  },
  'cbse-class-12-chemistry-syllabus-sample-paper': {
    name: 'Chemistry',
    code: '043',
    classLevel: 'Class 12',
    isPractical: true,
    intro: 'Official 70-mark Physical, Inorganic & Organic Chemistry weightage + 30 Marks Practical Assessment.',
    rows: [
      ['Physical Chemistry', 'Solutions, Electrochemistry (Nernst Eq.) & Chemical Kinetics', '23 Marks'],
      ['Inorganic Chemistry', 'd- and f-Block Elements & Coordination Compounds (IUPAC/CFT)', '14 Marks'],
      ['Organic Chemistry & Biomolecules', 'Haloalkanes, Alcohols, Aldehydes/Ketones, Amines & Biomolecules', '33 Marks'],
    ],
    prepNote: 'Organic named reactions, IUPAC naming & Electrochemistry numericals carry maximum weight.',
  },
  'cbse-class-12-maths-syllabus-sample-paper': {
    name: 'Mathematics & Applied Maths',
    code: '041 / 241',
    classLevel: 'Class 12',
    isPractical: false,
    intro: 'Official 80-mark Mathematics (041) unit distribution + 20 Marks Internal Assessment.',
    rows: [
      ['Unit I: Relations & Functions', 'Equivalence Relations, Bijective Functions & Inverse Trig', '08 Marks'],
      ['Unit II: Algebra', 'Matrices, Inverse via Adjoint & Determinants System Solving', '10 Marks'],
      ['Unit III: Calculus', 'Continuity, Differentiability, Integrals & Diff. Equations', '35 Marks'],
      ['Unit IV: Vectors & 3D Geometry', 'Dot/Cross Products, Line & Shortest Distance Equations', '14 Marks'],
      ['Unit V: Linear Programming', 'Graphical Feasible Region & Optimal Corner Points', '05 Marks'],
      ['Unit VI: Probability', 'Conditional Probability, Bayes Theorem & Distributions', '08 Marks'],
    ],
    prepNote: 'Calculus alone accounts for 35/80 marks (~44% of theory paper).',
  },
  'cbse-class-12-biology-syllabus-sample-paper': {
    name: 'Biology',
    code: '044',
    classLevel: 'Class 12',
    isPractical: true,
    intro: 'Official 70-mark unit weightage across Genetics, Reproduction, Biotechnology & Ecology + 30 Practical.',
    rows: [
      ['Unit VI: Reproduction', 'Flowering Plants, Human Reproduction & Reproductive Health', '16 Marks'],
      ['Unit VII: Genetics & Evolution', 'Mendelian Inheritance, Molecular Basis (DNA) & Evolution', '20 Marks'],
      ['Unit VIII: Biology & Human Welfare', 'Human Health & Diseases, Microbes in Human Welfare', '12 Marks'],
      ['Unit IX: Biotechnology', 'Recombinant DNA Principles, PCR & Bt/Insulin Applications', '12 Marks'],
      ['Unit X: Ecology & Environment', 'Organisms & Populations, Ecosystem & Biodiversity', '10 Marks'],
    ],
    prepNote: 'Direct NCERT line-by-line mastery powers both CBSE Biology 044 and NEET-UG 50% PCB.',
  },
  'cbse-class-12-accountancy-business-studies-economics': {
    name: 'Commerce (Accountancy, BST & Economics)',
    code: '055 / 054 / 030',
    classLevel: 'Class 12',
    isPractical: false,
    intro: 'Official 80-mark theory splits across Accountancy (055), Business Studies (054) & Economics (030) + 20 Project.',
    rows: [
      ['Accountancy (055) Part A & B', 'Partnership (36M) + Companies (24M) + Cash Flow/Ratios (20M)', '80 Marks'],
      ['Business Studies (054) Part A & B', 'Principles & Management Functions (50M) + Finance & Marketing (30M)', '80 Marks'],
      ['Economics (030) Part A & B', 'Introductory Macroeconomics (40M) + Indian Economic Dev. (40M)', '80 Marks'],
    ],
    prepNote: 'Format accuracy in Partnership/Cash Flow statements and Macro numericals drives 95+ scores.',
  },
  'cbse-class-12-computer-science-ip-syllabus': {
    name: 'Computer Science & Informatics Practices',
    code: '083 / 065',
    classLevel: 'Class 12',
    isPractical: true,
    intro: 'Official 70-mark Computer Science (083) / IP Python & SQL weightage + 30 Marks Lab Practical.',
    rows: [
      ['Unit I: Computational Thinking & Prog. (Python)', 'Functions, File Handling (Text/Binary/CSV) & Stack / Pandas', '40 Marks'],
      ['Unit II: Computer Networks', 'Switching, Protocols (TCP/IP, HTTP), Topologies & Hardware', '10 Marks'],
      ['Unit III: Database Management (SQL)', 'MySQL Queries, Joins, Group By & Python-SQL Connectivity', '20 Marks'],
    ],
    prepNote: 'Practice output tracing in Python functions/files and exact SQL SELECT/GROUP BY syntax.',
  },
};

export function getBoardPillarRichContent(
  slug: string,
  ctx: { currentYear: number; academicSession: string },
): BoardPillarRichContent {
  const { currentYear, academicSession } = ctx;

  if (slug in CBSE_SUBJECT_UNIT_TABLES) {
    const sub = CBSE_SUBJECT_UNIT_TABLES[slug];
    const is10 = sub.classLevel === 'Class 10';
    return {
      crossHeading: `More CBSE ${sub.classLevel} Guides & Subject Hubs`,
      quickFacts: [
        { label: 'Class & Code(s)', value: `CBSE ${sub.classLevel} · ${sub.code}` },
        { label: 'Assessment Split', value: sub.isPractical ? '70 Theory + 30 Practical' : '80 Theory + 20 Internal/Project' },
        { label: 'Passing Criterion', value: is10 ? '33% Combined (Theory + IA)' : '33% Separately in Theory & Practical' },
        { label: 'Official SQP Portal', value: 'cbseacademic.nic.in' },
      ],
      overviewHeading: `CBSE ${sub.classLevel} ${sub.name}: Unit Weightage, Passing Marks & SQP Blueprint (${academicSession})`,
      overviewParagraphs: [
        `This CBSE ${sub.classLevel} ${sub.name} (Code ${sub.code}) guide consolidates the official NCERT unit-wise marks distribution, Sample Question Paper (SQP) competency structure, and passing criteria for ${academicSession}.`,
        `${sub.prepNote} Always cross-check the active session Sample Question Paper and Marking Scheme PDFs published on cbseacademic.nic.in.`,
      ],
      patternTable: {
        heading: `CBSE ${sub.classLevel} ${sub.name} Official Unit-Wise Marks Distribution (${academicSession})`,
        intro: sub.intro,
        columns: ['Unit / Section', 'Key Chapters / Topics', 'Theory Marks'],
        rows: sub.rows,
      },
      secondaryTable: {
        heading: `CBSE ${sub.classLevel} ${sub.name} Pass Norms & Next Admission Relevance`,
        intro: 'Minimum passing threshold out of 100 marks and post-board linkage.',
        columns: ['Component / Goal', 'Marks / Requirement', 'Key Rule'],
        rows: sub.isPractical
          ? [
              ['Theory Exam (3 Hours)', '70 Marks', 'Min 23 / 70 (33% Theory pass mandatory)'],
              ['Practical & Viva', '30 Marks', 'Min 10 / 30 (33% Practical pass mandatory)'],
              ['College Pathway', 'BTech / MBBS / +3 Merit', 'Counts in JEE 75%, NEET 50% PCB & SAMS +3'],
            ]
          : [
              ['Theory Exam (3 Hours)', '80 Marks', is10 ? '33/100 combined with Internal' : 'Min 27 / 80 (33% Theory pass)'],
              ['Internal / Project Work', '20 Marks', is10 ? 'Included in 100 total' : 'Min 7 / 20 (33% IA/Project pass)'],
              ['College Pathway', is10 ? 'Class 11 / SAMS +2' : 'BBA / BCom / BTech / +3', 'Included in Best-of-5 & stream cutoffs'],
            ],
      },
      crossBoardLinks: [
        { href: '/cbse-board/', title: 'CBSE Board Main Hub', subtitle: 'All CBSE Class 10 & 12 guides' },
        { href: is10 ? '/cbse-class-10-syllabus/' : '/cbse-class-12-syllabus/', title: `CBSE ${sub.classLevel} Syllabus`, subtitle: 'All subjects & weightage' },
        { href: '/cbse-sample-papers-class-10-12/', title: 'CBSE Sample Papers (SQP)', subtitle: 'Official Marking Schemes' },
      ],
      faqs: [
        {
          question: `What are the passing marks in CBSE ${sub.classLevel} ${sub.name} (${academicSession})?`,
          answer: is10
            ? 'In CBSE Class 10, students need 33% combined marks out of 100 (80 Theory + 20 Internal Assessment).'
            : sub.isPractical
              ? 'In CBSE Class 12, students must score >=23/70 in Theory AND >=10/30 in Practical separately.'
              : 'In CBSE Class 12, students must score >=27/80 in Theory AND >=7/20 in Internal Assessment/Project separately.',
        },
        {
          question: `Where can I download official CBSE ${sub.classLevel} ${sub.name} Sample Papers?`,
          answer: 'CBSE publishes subject-wise Sample Question Papers (SQP) and Marking Schemes free at cbseacademic.nic.in.',
        },
        {
          question: `Which units carry the highest marks in CBSE ${sub.classLevel} ${sub.name}?`,
          answer: `Refer to the official unit weightage table above (${sub.rows[0]?.[0]} through ${sub.rows[sub.rows.length - 1]?.[0]}) and prioritize high-weightage NCERT exercises alongside SQP case-studies.`,
        },
      ],
    };
  }

  switch (slug) {
    case 'cbse-class-10':
      return {
        crossHeading: 'More CBSE Class 10 & 12 Guides',
        quickFacts: [
          { label: 'Conducting Authority', value: 'CBSE (cbse.gov.in)' },
          { label: 'Core Evaluation', value: '80 Theory + 20 Internal' },
          { label: 'Passing Criterion', value: '33% Combined Overall' },
          { label: 'Post-10th Path', value: 'Class 11 Streams / Diploma' },
        ],
        overviewHeading: `CBSE Class 10 Result, Passing Marks, Grading & Best-of-5 Guide (${academicSession})`,
        overviewParagraphs: [
          `This CBSE Class 10 pillar consolidates everything students search across cbse.gov.in and cbseacademic.nic.in: NCERT subject codes, 80+20 assessment pattern, Mathematics Standard (041) vs Basic (241), 9-point relative grading (A1–E), compartment/improvement exam rules, DigiLocker digital marksheets, and Class 11 stream selection.`,
          `Under CBSE Class 10 bye-laws, candidates need a minimum of 33% combined marks (Theory + Internal Assessment out of 100) per subject. If a candidate fails 1 main elective among Mathematics, Science, or Social Science, a passed 6th skill subject (such as Computer Applications 165 or AI 417) can substitute under CBSE skill-subject rules.`,
        ],
        patternTable: {
          heading: `CBSE Class 10 Subject Structure & Exam Pattern (${academicSession})`,
          intro: 'Official subject codes, theory/internal splits, and Class 11 stream eligibility rules.',
          columns: ['Subject / Paper', 'Official Code(s)', 'Theory + Internal', 'Key Class 11 Impact'],
          rows: [
            ['Mathematics Standard', '041', '80 + 20 = 100', 'Mandatory for Class 11 Core Maths (PCM / Commerce Maths)'],
            ['Mathematics Basic', '241', '80 + 20 = 100', 'Permits Applied Maths (241); not Core Maths unless upgraded'],
            ['Science', '086', '80 + 20 = 100', 'Foundation for Class 11 Physics, Chemistry & Biology'],
            ['Social Science', '087', '80 + 20 = 100', '20 marks each: History, Geography, Pol. Science & Economics'],
            ['English Lang & Lit / Comm.', '184 / 101', '80 + 20 = 100', 'Compulsory 1st Language across streams'],
            ['Computer Applications / AI', '165 / 417', '50 Theory + 50 Practical', 'Skill / Additional subject can replace failed elective'],
          ],
        },
        secondaryTable: {
          heading: 'CBSE Class 10 Grading Scale, Best-of-5 & Compartment Rules',
          intro: 'Reference positional grades, percentage rules & post-result actions (results.cbse.nic.in).',
          columns: ['Grade / Status', 'CBSE Evaluation Basis', 'Student Action / Eligibility'],
          rows: [
            ['A1 – D2 (Passed)', 'Top 1/8th to bottom 1/8th of passed candidates (>=33%)', 'Eligible for Class 11 Science/Commerce/Arts or +2 CAF'],
            ['Compartment (1–2 Subjects)', 'Below 33% in up to 2 subjects', 'Eligible for CBSE Supplementary Exam window'],
            ['Skill Subject Substitution', 'Fail in 1 elective among Maths/Science/SST', 'Passed 6th skill subject replaces failed subject for PASS'],
            ['DigiLocker Credentials', 'Digital Marksheet & Migration Certificate', 'Verify & download via DigiLocker / results.cbse.nic.in'],
          ],
        },
        crossBoardLinks: [
          { href: '/cbse-board/', title: 'CBSE Board Main Hub', subtitle: 'All CBSE Class 10 & 12 resources' },
          { href: '/cbse-class-10-syllabus/', title: 'CBSE Class 10 Syllabus PDF', subtitle: 'Unit-wise weightage & subjects' },
          { href: '/cbse-10th-12th-percentage-calculator/', title: 'CBSE Best-of-5 % Calculator', subtitle: 'Calculate 5-subject percentage' },
        ],
        faqs: [
          {
            question: `What are the passing marks in CBSE Class 10 (${academicSession})?`,
            answer: 'Students must score at least 33% marks combined (Theory + Internal Assessment out of 100) in each of the 5 main subjects in CBSE Class 10.',
          },
          {
            question: 'Can a CBSE Class 10 student with Maths Basic (241) take Physics/Maths in Class 11?',
            answer: 'Maths Basic (241) allows Applied Mathematics (241) in Class 11. Core Mathematics (041) requires Mathematics Standard (041) unless CBSE notifies an exemption or the student clears Standard in Supplementary.',
          },
          {
            question: 'Does CBSE Class 10 award a percentage or Merit Division?',
            answer: 'CBSE does not award an official overall percentage, topper list, or First/Second division; schools and admitting colleges compute Best-of-5 or 5-subject percentage from subject marks.',
          },
          {
            question: 'How does Best-of-5 percentage work after CBSE Class 10?',
            answer: 'Add English (compulsory language) plus the highest 4 scoring subjects among remaining main/additional subjects and divide by 5.',
          },
          {
            question: 'How many subjects can a student appear in for CBSE Class 10 Compartment / Supplementary?',
            answer: 'Class 10 candidates placed in Compartment in up to 2 subjects can appear in the CBSE Supplementary Examination window notified on cbse.gov.in.',
          },
        ],
      };

    case 'cbse-class-12':
      return {
        crossHeading: 'More CBSE Class 10 & 12 Guides',
        quickFacts: [
          { label: 'Conducting Authority', value: 'CBSE (cbseacademic.nic.in)' },
          { label: 'Assessment Split', value: '70+30 (Labs) / 80+20 (Theory)' },
          { label: 'Passing Criterion', value: '33% Separately in Theory & Practical' },
          { label: 'Major Admission Cutoffs', value: 'JEE 75% · NEET 50% PCB · CUET / +3' },
        ],
        overviewHeading: `CBSE Class 12 Passing Marks, Stream Cutoffs, Practicals & Result Guide (${academicSession})`,
        overviewParagraphs: [
          `CBSE Class 12 strictly mandates passing Theory AND Practical/Internal Assessment separately with at least 33% in each component (23/70 in Theory + 10/30 in Practical for Physics, Chemistry, Biology, CS/IP; 27/80 in Theory + 7/20 in Internal/Project for Maths, Accountancy, BST, Economics, English).`,
          `This canonical hub unifies CBSE Class 12 syllabus, 75% JoSAA/NIT/IIT aggregate rule, 50% NEET-UG PCB requirement, Compartment (1 subject) / Improvement exam guidelines, DigiLocker marksheet/migration rules, and UG admission funnels.`,
        ],
        patternTable: {
          heading: `CBSE Class 12 Stream Evaluation Split & Passing Thresholds (${currentYear})`,
          intro: 'Minimum Theory + Practical pass marks and higher-education eligibility by subject group.',
          columns: ['Stream / Subject Group', 'Paper Split', 'Separate Pass Rule', 'College Admission Impact'],
          rows: [
            ['Physics / Chemistry / Biology', '70 Theory + 30 Practical', '23/70 Theory & 10/30 Practical', 'NEET 50% PCB (40% Reserved); JoSAA JEE 75%'],
            ['Mathematics (041) / Applied (241)', '80 Theory + 20 Internal', '27/80 Theory & 7/20 Internal', 'Mandatory for BTech (041), B.Arch, BCA, Econ'],
            ['Accountancy / BST / Economics', '80 Theory + 20 Project', '27/80 Theory & 7/20 Project', 'CUET / SAMS +3 B.Com, BBA, CA, Integrated MBA'],
            ['Computer Science (083) / IP (065)', '70 Theory + 30 Practical', '23/70 Theory & 10/30 Practical', 'Supports BTech CSE, BCA & B.Sc Data Science'],
            ['English Core (301)', '80 Theory + 20 ALS', '27/80 Theory & 7/20 ALS', 'Mandatory language for all UG admissions'],
          ],
        },
        secondaryTable: {
          heading: `CBSE Class 12 Percentage Criteria for Major Entrance Portals (${currentYear})`,
          intro: 'Verified minimum board percentage thresholds used across national and Odisha portals.',
          columns: ['Counselling / Exam', 'Required Class 12 Subjects', 'Minimum Board Aggregate'],
          rows: [
            ['JoSAA (IIT / NIT / IIIT)', 'Physics, Chemistry, Maths + Language + 5th Subject', '75% Gen/EWS/OBC (65% SC/ST) or Top 20%ile'],
            ['OJEE BTech State Quota', 'Physics, Mathematics + 1 Science/Vocational', '45% Aggregate (40% Reserved Categories)'],
            ['NEET-UG MBBS / BDS', 'Physics, Chemistry, Biology + English', '50% PCB Gen/EWS (40% SC/ST/OBC, 45% PwD)'],
            ['CUET-UG / SAMS +3 Honours', 'Normalized 5-subject Class 12 percentage', 'Subject & college merit cutoffs'],
          ],
        },
        crossBoardLinks: [
          { href: '/cbse-board/', title: 'CBSE Board Main Hub', subtitle: 'All Class 10 & 12 CBSE guides' },
          { href: '/cbse-class-12-syllabus/', title: 'CBSE Class 12 Syllabus Hub', subtitle: 'Stream & unit-wise weightage' },
          { href: '/cbse-10th-12th-percentage-calculator/', title: 'CBSE Best-of-5 & 75% Checker', subtitle: 'Check JEE & NEET eligibility' },
        ],
        faqs: [
          {
            question: 'Is separate passing in Theory and Practical mandatory in CBSE Class 12?',
            answer: 'Yes. Students must score >=33% in Theory and >=33% in Practical/Internal Assessment separately (e.g., 23/70 + 10/30), plus 33% combined.',
          },
          {
            question: `Does Best-of-5 apply for JEE Main / JoSAA 75% criteria (${currentYear})?`,
            answer: 'JoSAA checks aggregate across 5 specific subjects: Physics, Chemistry, Mathematics, one Language, and one other 5th subject. Verify the active JoSAA Information Brochure.',
          },
          {
            question: 'How many subjects can a CBSE Class 12 student take in Compartment / Improvement?',
            answer: 'Class 12 candidates can take Compartment in 1 failed subject in the same-year Supplementary window, or appear for Improvement in 1 subject in Supplementary / multiple subjects next year.',
          },
          {
            question: 'Can Applied Mathematics (241) students pursue BTech or BCA?',
            answer: 'Applied Mathematics works cleanly for BBA, B.Com, Economics, and most BCA programs; for BTech (AICTE/OJEE), verify specific institution eligibility around Mathematics (041).',
          },
        ],
      };

    case 'bse-odisha-10th':
      return {
        crossHeading: 'More BSE Odisha 10th & CHSE +2 Guides',
        quickFacts: [
          { label: 'Board Authority', value: 'BSE Odisha (bseodisha.ac.in)' },
          { label: 'Total Marks', value: '600 Marks (6 × 100)' },
          { label: 'Division Thresholds', value: '1st >=60% · 2nd >=45% · 3rd >=33%' },
          { label: 'Next Admission Portal', value: 'SAMS +2 (samsodisha.gov.in)' },
        ],
        overviewHeading: `BSE Odisha 10th (HSC Matric) Pattern, A1–F Grading, Division & Result Guide (${currentYear})`,
        overviewParagraphs: [
          `The Board of Secondary Education (BSE), Odisha conducts the Class 10 High School Certificate (HSC / Matric) exam across 600 marks (6 compulsory papers of 100 marks each). Queries for bseodisha.ac.in, BSE Odisha 10th result, orissaresults.nic.in matric result, passing marks, A1–F grading scale, supplementary exams, and SAMS +2 merit conversion are consolidated on this page.`,
          `After HSC results are declared on bseodisha.ac.in and orissaresults.nic.in, passed students apply on samsodisha.gov.in for +2 Higher Secondary admissions across Odisha Junior Colleges, or SAMS Diploma for Polytechnic.`,
        ],
        patternTable: {
          heading: `BSE Odisha Class 10 (HSC) 600-Mark Subject Structure (${academicSession})`,
          intro: 'Standard 6-paper HSC scheme (100 marks per paper = 600 total marks).',
          columns: ['Paper Group', 'Subjects Covered', 'Full Marks', 'Minimum Pass Norm'],
          rows: [
            ['First Language (FL)', 'Odia / Hindi / Bengali / Telugu / Urdu / Alt. English', '100', 'Subject & aggregate pass rules'],
            ['Second Language (SL)', 'English / Environmental & Social Studies', '100', 'Subject to BSE pass rule'],
            ['Third Language (TL)', 'Hindi / Sanskrit / Odia / Persian', '100', 'Subject to BSE pass rule'],
            ['Mathematics (MTH)', 'Algebra, Geometry, Mensuration & Trigonometry', '100', 'Essential for +2 Science / Diploma'],
            ['General Science (GSC)', 'Physical Science (Physics/Chem) & Life Science (Bio)', '100', 'Essential for +2 Science'],
            ['Social Science (SSC)', 'History, Civics, Geography & Economics', '100', 'Total 198+/600 overall pass'],
          ],
        },
        secondaryTable: {
          heading: 'BSE Odisha 10th Grading Scale (A1–F) & Division Thresholds',
          intro: 'Standard HSC 600-mark division brackets and subject grade bands.',
          columns: ['Grade / Division', 'Marks / Percentage Range', '600-Mark Score Equivalent'],
          rows: [
            ['1st Division (A1 / A2 / B1 / B2)', '60%+ (A1: 90–100, A2: 80–89, B1: 70–79, B2: 60–69)', '360 – 600 marks'],
            ['2nd Division (C / D)', '45% to 59.83% (C: 50–59, D: 40–49)', '270 – 359 marks'],
            ['3rd Division (E)', '33% to 44.83% (E: 33–39)', '198 – 269 marks'],
            ['Grade F (Supplementary)', 'Below 33% in paper / overall (<198)', 'Eligible for BSE HSC Supplementary Exam'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-board/', title: 'CHSE +2 & BSE 10th Board Hub', subtitle: 'Complete Odisha State Board portal' },
          { href: '/bse-odisha-10th-syllabus-question-papers/', title: 'BSE 10th Syllabus & Model Papers', subtitle: 'Subject-wise HSC exam blueprint' },
          { href: '/sams-odisha-plus-2-admission/', title: 'SAMS Odisha +2 Admission Guide', subtitle: 'CAF form, Slide/Freeze/Float & merit' },
        ],
        faqs: [
          {
            question: 'How many total marks is the BSE Odisha Class 10 (HSC) exam?',
            answer: 'BSE Odisha Class 10 is conducted for 600 marks across 6 compulsory subjects (First Language, Second Language, Third Language, Mathematics, General Science, and Social Science), each carrying 100 marks.',
          },
          {
            question: 'What marks are needed for First Division in BSE Odisha 10th?',
            answer: 'Scoring 360+ out of 600 (60%+) awards 1st Division in BSE Odisha HSC; 270–359 (45%+) is 2nd Division and 198–269 (33%+) is 3rd Division.',
          },
          {
            question: 'Where do BSE Odisha 10th students check results and apply for +2 admission?',
            answer: 'HSC results are published on bseodisha.ac.in and orissaresults.nic.in, while +2 Higher Secondary admissions run through samsodisha.gov.in.',
          },
          {
            question: 'What is Grade F in BSE Odisha HSC and how does Supplementary work?',
            answer: 'Grade F indicates scoring below 33 marks in a paper; candidates can appear in the annual BSE Odisha HSC Supplementary Examination notified on bseodisha.ac.in.',
          },
        ],
      };

    case 'bse-odisha-10th-syllabus-question-papers':
      return {
        crossHeading: 'More BSE Odisha 10th & CHSE +2 Guides',
        quickFacts: [
          { label: 'Board & Portal', value: 'BSE Odisha (bseodisha.ac.in)' },
          { label: 'Total HSC Marks', value: '600 Marks (6 Papers)' },
          { label: 'Paper Pattern', value: 'Objective OMR + Subjective' },
          { label: 'Textbooks', value: 'Odisha State SCERT / BSE Books' },
        ],
        overviewHeading: `BSE Odisha 10th (HSC) Syllabus, Exam Pattern & Model Paper Strategy (${academicSession})`,
        overviewParagraphs: [
          `BSE Odisha prescribes Odisha State Textbook Bureau (SCERT) Class 10 books across all 6 HSC papers. Balancing OMR objective precision with theorem/diagram-based subjective answers determines A1 (>=90%) performance.`,
          `Verify active session blueprints and examination circulars directly on www.bseodisha.ac.in.`,
        ],
        patternTable: {
          heading: `BSE Odisha Class 10 Subject Syllabus Overview (${academicSession})`,
          intro: 'Core topics across the 6 HSC papers (100 marks per subject).',
          columns: ['Subject', 'Major Syllabus Units / Areas', 'Marks & Focus'],
          rows: [
            ['Odia (First Language)', 'Gadya (Prose), Padya (Poetry), Byakarana (Grammar), Rachana & Patra', '100 Marks · Grammar accuracy drives A1 grade'],
            ['English (Second Language)', 'Prose, Poetry, Non-Detailed Text, Grammar, Essay & Translation', '100 Marks · Objective + comprehension/writing'],
            ['Hindi / Sanskrit (Third Lang.)', 'Prose/Poetry, Sandhi, Samasa, Karak, Translation & Grammar', '100 Marks · High-scoring scoring paper'],
            ['Mathematics (Algebra & Geometry)', 'Quadratic Equations, AP, Probability, Coordinate, Circles, Trigonometry', '100 Marks · Objective + theorem proofs'],
            ['General Science (PSC & LSC)', 'Chemical Reactions, Metals, Electricity, Optics; Nutrition, Genetics, Ecology', '100 Marks · Equal Physical + Life Science'],
            ['Social Science (History & Geog.)', 'Freedom Movement, Post-1947 India, Constitution, Resources & Maps', '100 Marks · Map/date accuracy boosts score'],
          ],
        },
        secondaryTable: {
          heading: 'BSE HSC Score Bands & Odisha SAMS +2 Cutoff Readiness',
          intro: 'Target 600-mark brackets aligned with top Odisha Higher Secondary schools.',
          columns: ['Target Score Band', 'HSC Division / Grade', 'SAMS +2 Admission Scope'],
          rows: [
            ['510 – 600 (85% – 100%)', '1st Div (A1 / A2)', 'Competitive for Ravenshaw, BJB & premier Govt +2 Science'],
            ['420 – 509 (70% – 84.8%)', '1st Div (B1 / A2)', 'Strong range for district Govt +2 Science & Commerce'],
            ['360 – 419 (60% – 69.8%)', '1st Div (B2)', 'Wide eligibility for +2 streams & Polytechnic Diploma'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-board/', title: 'CHSE +2 & BSE 10th Hub', subtitle: 'All Odisha State Board guides' },
          { href: '/bse-odisha-10th/', title: 'BSE Odisha 10th Main Guide', subtitle: 'A1–F grading, passing marks & result' },
          { href: '/sams-odisha-plus-2-admission/', title: 'SAMS Odisha +2 Admission', subtitle: 'CAF form & Slide/Freeze/Float' },
        ],
        faqs: [
          {
            question: 'Where can students get official BSE Odisha 10th syllabus and circulars?',
            answer: 'Official HSC syllabi, sample patterns, and notifications are published on www.bseodisha.ac.in.',
          },
          {
            question: 'Which textbooks should BSE Odisha Class 10 students study?',
            answer: 'Study official Odisha Board / State Textbook Bureau Class 10 textbooks across Languages, Mathematics, Science, and Social Science.',
          },
          {
            question: 'How does BSE 10th HSC score affect Polytechnic Diploma admission in Odisha?',
            answer: 'Odisha Diploma admissions run via SAMS Diploma using Class 10 HSC / equivalent merit.',
          },
        ],
      };

    case 'chse-odisha-plus-2':
      return {
        crossHeading: 'More CHSE Odisha +2 & BSE 10th Guides',
        quickFacts: [
          { label: 'Council Authority', value: 'CHSE Odisha (chseodisha.nic.in)' },
          { label: 'Total Marks Structure', value: '600 Marks (incl. 4th Optional)' },
          { label: 'Paper Pattern', value: 'Group A–D (70T+30P / 80T+20IA)' },
          { label: 'Admissions & Grants', value: 'SAMS +3 · OJEE · OSSP Portal' },
        ],
        overviewHeading: `CHSE Odisha +2 Exam Pattern, 4th Optional Rule, Instant Exam & Result Guide (${currentYear})`,
        overviewParagraphs: [
          `The Council of Higher Secondary Education (CHSE), Odisha conducts the Annual +2 Examination across Science, Commerce, Arts, and Vocational streams (600 marks: 2 Compulsory Languages + 3 Core Electives + 1 Fourth Optional). Theory papers follow Groups A–D (MCQs, Very Short, Short, and Long Questions) with zero negative marking.`,
          `Under CHSE regulations, practical subjects (70 Theory + 30 Practical) and non-practical subjects (80 Theory + 20 Internal Assessment) require separate theory pass marks (~24/70 or ~27/80; 30–33% criteria). A passed 4th Optional substitutes a failed Core Elective, and +2 final-year students failing narrowly in 1 subject can appear in the CHSE Instant Exam.`,
        ],
        patternTable: {
          heading: `CHSE Odisha +2 Stream Structure & Evaluation Split (${academicSession})`,
          intro: 'Subject combinations, Group A–D paper split & degree pathways for CHSE +2 Science, Commerce & Arts.',
          columns: ['CHSE +2 Stream', 'Compulsory Languages (200)', 'Core Electives + 4th Optional (400)', 'Primary Degree & OSSP Pathways'],
          rows: [
            ['Science (PCM / PCB)', 'English (80+20) + MIL/Alt Eng (80+20)', 'Physics, Chemistry, Maths (80+20) / Biology (70+30) + IT/Biotech', 'BTech (JEE/OJEE), MBBS (NEET), OUAT, SAMS +3 B.Sc'],
            ['Commerce', 'English (80+20) + MIL/Alt Eng (80+20)', 'Accountancy, Business Studies & Mgt, Business Maths/Stat + IT/Costing', 'SAMS +3 B.Com (Hons), BBA, CA, CS, Law'],
            ['Arts / Humanities', 'English (80+20) + MIL/Alt Eng (80+20)', 'History, Pol. Science, Economics, Education, Odia/Eng Opt, Logic', 'SAMS +3 BA (Hons), B.Ed, Law (CLAT), Mass Comm'],
          ],
        },
        secondaryTable: {
          heading: 'CHSE +2 Divisions, Instant Exam & Higher Education / Scholarship Cutoffs',
          intro: 'Standard 600-mark divisions linking +2 scores directly to SAMS +3 and OSSP scholarships.',
          columns: ['CHSE +2 Score / Rule', '600-Mark / Pass Detail', 'College Admission & OSSP Scholarship Impact'],
          rows: [
            ['1st Division (>= 60%)', '360 – 600 marks', 'Qualifies >=60% benchmark for e-Medhabruti UG/Tech + top SAMS +3'],
            ['2nd Division (45% – 59.8%)', '270 – 359 marks', 'Meets OJEE 45% PCM / reserved NEET 40% PCB norms'],
            ['3rd Division (33% – 44.8%)', '198 – 269 marks', 'Minimum CHSE pass standard (separate Theory pass required)'],
            ['CHSE Instant / Supp. Exam', 'Narrow fail in 1 subject (+2 2nd yr)', 'Fast-track chance to clear single backlog & save academic year'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-board/', title: 'CHSE +2 & BSE 10th Hub', subtitle: 'Dedicated Odisha State Board portal' },
          { href: '/chse-odisha-plus-2-syllabus-question-papers/', title: 'CHSE +2 Syllabus & PYQs', subtitle: 'Science, Commerce & Arts unit guide' },
          { href: '/ossp-odisha-scholarship-portal/', title: 'OSSP Odisha Scholarships', subtitle: 'e-Medhabruti & Godabarisha Laptop DBT' },
        ],
        faqs: [
          {
            question: 'What is the passing mark in CHSE Odisha +2 Science, Commerce, and Arts?',
            answer: 'Students need 30%–33% overall aggregate (198/600) and must pass Theory (separate minimum out of 70/80) and Practical/Internal Assessment separately under CHSE norms.',
          },
          {
            question: 'How does the 4th Optional subject work in CHSE Odisha +2?',
            answer: 'If a candidate passes the 4th Optional subject while failing one Core Elective, the passed 4th Optional replaces the failed elective in the 600-mark pass calculation.',
          },
          {
            question: 'What is the CHSE Odisha +2 Instant Exam?',
            answer: 'CHSE conducts an Instant Examination shortly after +2 annual results for final-year students who failed in only 1 subject so they do not lose an academic year.',
          },
          {
            question: 'Where are CHSE +2 results and time tables published officially?',
            answer: 'Time tables, syllabi, and circulars publish on chseodisha.nic.in; annual results release on orissaresults.nic.in and DigiLocker.',
          },
          {
            question: 'Which scholarships can CHSE +2 students apply for after passing Class 12?',
            answer: 'Meritorious CHSE +2 pass-outs check Godabarisha Vidyarthi Protsahana (Rs 30,000 Laptop DBT), e-Medhabruti (UG Rs 10k / Tech Rs 20k per yr), Post-Matric, and Krishi Vidya Nidhi on scholarship.odisha.gov.in (OSSP).',
          },
        ],
      };

    case 'chse-odisha-plus-2-syllabus-question-papers':
      return {
        crossHeading: 'More CHSE Odisha +2 & BSE 10th Guides',
        quickFacts: [
          { label: 'Council Portal', value: 'chseodisha.nic.in' },
          { label: 'Core Alignment', value: 'CHSE / NCERT Integrated Core' },
          { label: 'Question Structure', value: 'Groups A, B, C & D (70T / 80T)' },
          { label: 'Streams Covered', value: 'Science, Commerce & Arts' },
        ],
        overviewHeading: `CHSE Odisha +2 Stream-Wise Syllabus & Group A–D Question Pattern (${academicSession})`,
        overviewParagraphs: [
          `CHSE Odisha +2 Science and Commerce syllabi align closely with national NCERT units—allowing CHSE students to prepare simultaneously for CHSE boards, JEE Main, NEET-UG, OJEE, OUAT, and SAMS +3 Honours cutoffs.`,
          `Theory papers split cleanly across Groups A–D (MCQs & 1-sentence answers, Very Short Answers, Short Answers, and Long Questions) with zero negative marking. Practical subjects carry 70 Theory + 30 Practical, while Maths, Commerce, Arts & Languages follow 80 Theory + 20 Internal/Project.`,
        ],
        patternTable: {
          heading: `CHSE +2 Subject-Wise Marks Split & High-Yield Syllabus Focus (${academicSession})`,
          intro: 'Confirm annual syllabus PDFs on chseodisha.nic.in before exam prep.',
          columns: ['Subject', 'Theory / Practical Split', 'High-Priority Unit Themes'],
          rows: [
            ['Physics (+2 Science)', '70 Theory + 30 Practical', 'Electrostatics, Current Electricity, Magnetism, Optics & Semiconductors'],
            ['Chemistry (+2 Science)', '70 Theory + 30 Practical', 'Solutions, Electrochemistry, Kinetics, Aldehydes & Biomolecules'],
            ['Mathematics (+2 Science)', '80 Theory + 20 Internal', 'Relations, Matrices, Calculus (Integrals/Diff Eq.), Vectors & 3D'],
            ['Biology (Botany + Zoology)', '70 (35+35) Theory + 30 Practical', 'Genetics, Biotechnology, Human Reproduction & Ecology'],
            ['Accountancy / BST (+2 Comm.)', '80 Theory + 20 Project', 'Partnership Accounts, Company Shares, Ratios & Management'],
            ['English & MIL (Odia / Alt Eng)', '80 Theory + 20 Internal', 'Comprehension, Prose/Poetry, Grammar & Essay/Report Writing'],
          ],
        },
        secondaryTable: {
          heading: 'CHSE Group A–D Strategy & Odisha Admission Target',
          intro: 'Align question-bank practice to SAMS +3 & competitive benchmarks.',
          columns: ['Target Goal', 'Recommended Practice', 'Linked Odisha Portal / Exam'],
          rows: [
            ['CHSE 80%+ & SAMS +3 Honours', 'Solve 5 yrs CHSE PYQs + Group A 1-mark drills', 'SAMS +3 (Ravenshaw, BJB, GMU, RDWU)'],
            ['Engineering / BTech Seat', 'Practice CHSE PCM + NCERT numericals', 'JEE Main & OJEE (OUTR, VSSUT, NITR)'],
            ['Medical / Agriculture Seat', 'NCERT-aligned CHSE Biology & Chemistry', 'NEET-UG & OUAT Entrance'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-board/', title: 'CHSE +2 & BSE 10th Hub', subtitle: 'Dedicated Odisha State Board portal' },
          { href: '/chse-odisha-plus-2/', title: 'CHSE +2 Main Pillar Guide', subtitle: '4th Optional, passing marks & Instant exam' },
          { href: '/sams-odisha-plus-3-admission/', title: 'SAMS +3 Degree Merit Guide', subtitle: 'Convert +2 marks into Honours seats' },
        ],
        faqs: [
          {
            question: 'Does CHSE Odisha follow the NCERT syllabus for +2 Science?',
            answer: 'Yes, CHSE Odisha aligns its +2 Science (Physics, Chemistry, Mathematics, Biology) core units closely with NCERT so students prepare seamlessly for JEE Main and NEET-UG.',
          },
          {
            question: 'How is CHSE +2 Biology evaluated?',
            answer: 'CHSE +2 Biology theory (70 marks) splits equally between Botany (35 marks) and Zoology (35 marks), alongside 30 marks of Practical evaluation.',
          },
          {
            question: 'Where can students download official CHSE Odisha +2 syllabus PDFs?',
            answer: 'Updated subject-wise syllabi and notifications are hosted officially on chseodisha.nic.in.',
          },
        ],
      };

    case 'sams-odisha-plus-2-admission':
      return {
        crossHeading: 'More Odisha +2 & State Board Guides',
        quickFacts: [
          { label: 'Admission Portal', value: 'samsodisha.gov.in (+2 HSS)' },
          { label: 'Eligible Boards', value: 'BSE 10th, CBSE & ICSE' },
          { label: 'Allotment Flow', value: 'CAF + Slide / Freeze / Float' },
          { label: 'Streams Offered', value: 'Science, Commerce, Arts, Vocational' },
        ],
        overviewHeading: `SAMS Odisha +2 Higher Secondary Admission Process, Merit Rules & Choices (${currentYear})`,
        overviewParagraphs: [
          `Student Academic Management System (SAMS), Odisha conducts centralized admission into +2 Higher Secondary Schools (Junior Colleges) across all 30 Odisha districts via samsodisha.gov.in. Class 10 students from BSE Odisha HSC, CBSE, and ICSE apply through one normalized Common Application Form (CAF).`,
          `Selecting Freeze, Slide, or Float properly on the SAMS student login protects seat allotment across First, Second, and Spot rounds.`,
        ],
        patternTable: {
          heading: `SAMS Odisha +2 Allotment Choices (Freeze, Slide, Float) Explained (${currentYear})`,
          intro: 'Confirm choice locking carefully before each SAMS round deadline.',
          columns: ['SAMS Choice', 'Meaning During Allotment', 'When to Choose It'],
          rows: [
            ['Freeze', 'Permanently accepts allotted Higher Secondary School & stream', 'When you get your target school/stream'],
            ['Slide', 'Keeps allotted school while allowing higher stream option in same HSS', 'When upgrading stream (e.g. Commerce -> Science) in same college'],
            ['Float', 'Retains seat provisionally while awaiting higher college preference', 'When waiting for a higher-ranked HSS in next merit list'],
          ],
        },
        secondaryTable: {
          heading: 'SAMS +2 Marks Normalization & Document Checklist',
          intro: 'Documents verified during reporting at the allotted Higher Secondary School.',
          columns: ['Board Passed (Class 10)', 'Marks Basis on CAF', 'Required Documents at Reporting'],
          rows: [
            ['BSE Odisha HSC (600 marks)', 'Total marks out of 600', 'HSC Marksheet, CLC, Conduct, Caste/Weightage'],
            ['CBSE / ICSE Class 10', '5 main subjects out of 500 (normalized %)', 'Marksheet, Migration, TC, Caste/EWS if applicable'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-board/', title: 'CHSE +2 & BSE 10th Hub', subtitle: 'Dedicated Odisha State Board portal' },
          { href: '/bse-odisha-10th/', title: 'BSE Odisha 10th (HSC) Guide', subtitle: 'Check 600-mark divisions & grades' },
          { href: '/bse-chse-odisha-percentage-calculator/', title: 'Odisha 600-Mark % Calculator', subtitle: 'Check percentage before filling CAF' },
        ],
        faqs: [
          {
            question: `Can CBSE Class 10 students apply for SAMS Odisha +2 admission (${currentYear})?`,
            answer: 'Yes. CBSE, ICSE, and BSE Odisha Class 10 passed students all apply through the online CAF on samsodisha.gov.in.',
          },
          {
            question: 'What happens if a student fails to submit Slide/Freeze/Float before the SAMS deadline?',
            answer: 'Missing the online option/reporting deadline forfeits that round’s seat allotment; monitor SAMS Spot Admission notices on samsodisha.gov.in.',
          },
          {
            question: 'Where can students check previous SAMS +2 Higher Secondary cutoffs?',
            answer: 'District-wise and college-wise previous round cutoff percentages are published directly on samsodisha.gov.in under Higher Secondary (+2).',
          },
        ],
      };

    default:
      return buildFallbackBoardContent(slug, currentYear, academicSession);
  }
}

function buildFallbackBoardContent(
  slug: string,
  currentYear: number,
  academicSession: string,
): BoardPillarRichContent {
  const isCbse = slug.startsWith('cbse-') || slug.startsWith('courses-after-');
  const isClass10 = slug.includes('10');

  if (slug === 'cbse-class-10-syllabus' || slug === 'cbse-class-12-syllabus') {
    const cls = isClass10 ? 'Class 10' : 'Class 12';
    return {
      crossHeading: `More CBSE ${cls} Resources`,
      quickFacts: [
        { label: 'Board & Curriculum', value: `CBSE / NCERT (${cls})` },
        { label: 'Official PDF Source', value: 'cbseacademic.nic.in' },
        { label: 'Evaluation Split', value: isClass10 ? '80 Theory + 20 Internal' : '70+30 (Labs) / 80+20 (Theory)' },
        { label: 'Academic Session', value: academicSession },
      ],
      overviewHeading: `CBSE ${cls} Official Syllabus, Subject Codes & Weightage Overview (${academicSession})`,
      overviewParagraphs: [
        `CBSE prescribes NCERT-aligned unit syllabi for ${cls} (${academicSession}) on cbseacademic.nic.in. Board question papers combine direct conceptual testing with 40%–50% competency-based (case study, assertion-reason, source-based) questions.`,
        `Explore each unit-wise subject page linked below alongside CBSE Sample Question Papers (SQP) and Marking Schemes.`,
      ],
      patternTable: {
        heading: `CBSE ${cls} Core Subject Codes & Marking Structure (${academicSession})`,
        intro: 'Verify exact unit rationalisations or practical rubrics on cbseacademic.nic.in.',
        columns: ['Subject', 'CBSE Code(s)', 'Theory + Practical/IA', 'Top Weightage Area'],
        rows: isClass10
          ? [
              ['Mathematics (Std / Basic)', '041 / 241', '80 + 20 = 100', 'Algebra (20M), Geometry (15M), Trig (12M)'],
              ['Science', '086', '80 + 20 = 100', 'Chem Substances (25M), World of Living (25M)'],
              ['Social Science', '087', '80 + 20 = 100', 'History, Geography, Pol. Sci & Econ (20M each)'],
              ['English Lang & Lit / Comm.', '184 / 101', '80 + 20 = 100', 'Literature (40M), Reading (20M), Writing/Grammar (20M)'],
            ]
          : [
              ['Physics / Chemistry / Biology', '042 / 043 / 044', '70 + 30 = 100', 'Optics (18M), Organic Chem (33M), Genetics (20M)'],
              ['Mathematics / Applied Maths', '041 / 241', '80 + 20 = 100', 'Calculus (35M), Vectors & 3D (14M)'],
              ['Accountancy / BST / Economics', '055 / 054 / 030', '80 + 20 = 100', 'Partnership (36M), Management (50M), Macro/IED (40+40M)'],
              ['Computer Science / IP', '083 / 065', '70 + 30 = 100', 'Python Prog. (40M), SQL Database (20M)'],
            ],
      },
      secondaryTable: {
        heading: `CBSE ${cls} Question Paper Design & Competency Focus`,
        intro: 'Competency-focused question framework across CBSE papers.',
        columns: ['Question Category', 'Format Types', 'Scoring Strategy'],
        rows: [
          ['Competency / Case-Based', 'MCQs, Assertion-Reasoning & Case Passages', 'Study NCERT In-Text Boxes, Activities & Diagrams'],
          ['Short Answer Questions', '2-Mark & 3-Mark Conceptual Questions', 'Use crisp formulas, balanced equations & keywords'],
          ['Long Answer Questions', '5-Mark Analytical / Derivation Problems', 'Follow stepwise Marking Scheme value points'],
        ],
      },
      crossBoardLinks: [
        { href: '/cbse-board/', title: 'CBSE Board Main Hub', subtitle: 'All CBSE Class 10 & 12 pages' },
        { href: isClass10 ? '/cbse-class-10/' : '/cbse-class-12/', title: `CBSE ${cls} Main Guide`, subtitle: 'Passing marks, grading & results' },
        { href: '/cbse-sample-papers-class-10-12/', title: 'CBSE Sample Papers (SQP)', subtitle: 'Official SQPs & Marking Schemes' },
      ],
      faqs: [
        {
          question: `Where can I download official CBSE ${cls} syllabus PDFs (${academicSession})?`,
          answer: `Official subject-wise curriculum PDFs are published free at cbseacademic.nic.in under Curriculum (${academicSession}).`,
        },
        {
          question: 'Are NCERT textbooks sufficient for CBSE Board Exams?',
          answer: 'Yes. CBSE board question papers are framed directly around NCERT textbooks, NCERT Exemplar problems, and official Sample Question Papers (SQP).',
        },
        {
          question: `How is ${cls} internal / practical weightage calculated?`,
          answer: 'Schools record periodic tests, lab records, projects, and viva/practical exams internally or with CBSE external examiners for the 20/30-mark component.',
        },
      ],
    };
  }

  if (slug === 'cbse-sample-papers-class-10-12' || slug === 'cbse-board-date-sheet-class-10-12') {
    const isSqp = slug.includes('sample-papers');
    return {
      crossHeading: 'More CBSE Board Preparation Resources',
      quickFacts: [
        { label: 'Official Release Portal', value: isSqp ? 'cbseacademic.nic.in' : 'cbse.gov.in' },
        { label: 'Classes Covered', value: 'CBSE Class 10 & Class 12' },
        { label: 'Exam Timing', value: '10:30 AM – 1:30 PM IST' },
        { label: 'Academic Session', value: academicSession },
      ],
      overviewHeading: isSqp
        ? `CBSE Sample Question Papers (SQP) & Marking Scheme Guide (${academicSession})`
        : `CBSE Class 10 & 12 Board Exam Date Sheet, Timings & Admit Card Guide (${currentYear})`,
      overviewParagraphs: [
        isSqp
          ? `CBSE uploads official Sample Question Papers (SQP) and stepwise Marking Schemes (MS) on cbseacademic.nic.in before board exams. Solving SQPs exposes exact Section A–E blueprint rules, internal choices, and assertion-reason traps.`
          : `CBSE publishes the official Class 10 & 12 Date Sheet PDF on cbse.gov.in alongside practical exam windows. Standard 3-hour theory exams run 10:30 AM – 1:30 PM IST with 15-minute reading time starting at 10:15 AM.`,
      ],
      patternTable: {
        heading: isSqp ? `CBSE SQP Blueprint Across Class 10 & 12 (${academicSession})` : `CBSE Exam Day Protocol & Timings (${currentYear})`,
        intro: 'Operational rules aligned with CBSE examination guidelines.',
        columns: ['Component', 'Class 10 Rule', 'Class 12 Rule'],
        rows: [
          ['Official Portal', 'cbseacademic.nic.in / cbse.gov.in', 'cbseacademic.nic.in / cbse.gov.in'],
          ['Writing Duration', '3 Hours (80M) / 2 Hours (50M)', '3 Hours (70M Labs / 80M Non-Labs)'],
          ['Reading Window', '15 Minutes (10:15 AM – 10:30 AM)', '15 Minutes (10:15 AM – 10:30 AM)'],
          ['Passing Requirement', '33% Combined (Theory + Internal)', '33% Separate in Theory & Practical'],
        ],
      },
      secondaryTable: {
        heading: 'CBSE Admit Card, DigiLocker & Post-Exam Admission Readiness',
        intro: 'Next-step portals once board exams conclude.',
        columns: ['Stage', 'Class 10 Pathway', 'Class 12 Pathway'],
        rows: [
          ['Result & Marksheet', 'results.cbse.nic.in & DigiLocker', 'results.cbse.nic.in & DigiLocker Migration'],
          ['Admission Portals', 'Class 11 Streams / SAMS Odisha +2', 'JoSAA, NEET MCC, OJEE, CUET & SAMS +3'],
        ],
      },
      crossBoardLinks: [
        { href: '/cbse-board/', title: 'CBSE Board Main Hub', subtitle: 'All CBSE guides & 10 subject hubs' },
        { href: '/cbse-class-10/', title: 'CBSE Class 10 Pillar', subtitle: 'Syllabus, passing norms & subjects' },
        { href: '/cbse-class-12/', title: 'CBSE Class 12 Pillar', subtitle: 'Stream cutoffs & theory/practical rules' },
      ],
      faqs: [
        {
          question: 'Where do official CBSE Sample Question Papers (SQP) get published?',
          answer: 'CBSE uploads subject-wise SQPs and Marking Schemes strictly on cbseacademic.nic.in.',
        },
        {
          question: 'Where can students verify the official CBSE Date Sheet PDF?',
          answer: 'Official Class 10 and 12 board exam date sheets publish under Main Website on www.cbse.gov.in.',
        },
        {
          question: 'How do regular vs private CBSE candidates download Admit Cards?',
          answer: 'Regular students receive school-attested Admit Cards from their school, while private candidates download via cbse.gov.in Pariksha Sangam.',
        },
      ],
    };
  }

  return {
    crossHeading: isCbse ? 'Related CBSE Guides & Calculators' : 'Related CHSE +2 & Odisha Guides',
    quickFacts: [
      { label: 'Target Stage', value: slug.includes('10') ? 'After Class 10 Students' : 'After Class 12 Students' },
      { label: 'Board Ecosystem', value: isCbse ? 'CBSE (cbse.gov.in)' : 'CHSE +2 & BSE 10th' },
      { label: 'Admission Portals', value: 'SAMS, OJEE, OUAT, JoSAA, NEET' },
      { label: 'Verified Session', value: academicSession },
    ],
    overviewHeading: `Career Pathways, College Cutoffs & Scholarship Eligibility (${currentYear})`,
    overviewParagraphs: [
      `Choosing the right course or degree after Class 10 or Class 12 determines admission across IITs, NITs, AIIMS, Government Autonomous Colleges, and top universities in Odisha. Always pair your board percentage with state tuition-waiver and scholarship schemes on scholarship.odisha.gov.in (OSSP).`,
    ],
    patternTable: {
      heading: `Verified Admission Routes & Eligibility Benchmarks (${currentYear})`,
      intro: 'Board score eligibility across major entrance and merit portals.',
      columns: ['Degree / Stream Path', 'Qualifying Exam / Portal', 'Minimum Board Eligibility'],
      rows: [
        ['BTech / BE (IIT, NIT, OUTR, VSSUT, KIIT)', 'JEE Main / JoSAA / OJEE / KIITEE / SAAT', '45% PCM (OJEE); 75% (JoSAA NIT/IIT)'],
        ['MBBS / BDS / Nursing / B.Pharm', 'NEET-UG / OJEE', '50% PCB Gen (40% SC/ST/OBC) + English'],
        ['B.Sc / B.Com / BA (+3 Honours)', 'SAMS Odisha +3 Merit (degree.samsodisha.gov.in)', 'Class 12 / +2 pass + Honours merit cutoff'],
        ['BBA / BCA / Integrated MBA / Law', 'University Tests / CLAT / +2 Merit', '45%–50% in Class 12 any stream (check rules)'],
      ],
    },
    secondaryTable: {
      heading: 'OSSP Odisha Scholarships & OJEE Fee Waivers',
      intro: 'Reduce college tuition burden using official state financial aid.',
      columns: ['Scheme / Waiver', 'Official Portal', 'Benefit Summary'],
      rows: [
        ['OSSP e-Medhabruti (UG / PG / Tech)', 'scholarship.odisha.gov.in', 'Rs 10K–Rs 20K/year for Odisha domicile (income <= Rs 8L)'],
        ['OJEE TFW (Tuition Fee Waiver)', 'ojee.nic.in', '5% supernumerary full tuition waiver in BTech/MBA/MCA'],
        ['Nirman Shramik / Krishi Vidya Nidhi', 'scholarship.odisha.gov.in', 'Up to Rs 40K–Rs 1L/yr for eligible worker & farmer wards'],
      ],
    },
    crossBoardLinks: isCbse
      ? [
          { href: '/cbse-board/', title: 'CBSE Board Main Hub', subtitle: 'All CBSE Class 10 & 12 guides' },
          { href: '/cbse-10th-12th-percentage-calculator/', title: 'CBSE Percentage Calculator', subtitle: 'Best-of-5, JEE 75% & NEET 50%' },
          { href: '/ossp-odisha-scholarship-portal/', title: 'OSSP Scholarships Portal', subtitle: 'e-Medhabruti & state schemes' },
        ]
      : [
          { href: '/chse-odisha-board/', title: 'CHSE +2 & BSE 10th Hub', subtitle: 'Dedicated Odisha State Board portal' },
          { href: '/bse-chse-odisha-percentage-calculator/', title: 'Odisha 600-Mark % Calculator', subtitle: 'Check division & SAMS +2/+3 eligibility' },
          { href: '/ossp-odisha-scholarship-portal/', title: 'OSSP Scholarships Portal', subtitle: 'e-Medhabruti & Godabarisha Laptop DBT' },
        ],
    faqs: [
      {
        question: `Which official portals govern college admissions in Odisha (${currentYear})?`,
        answer: 'Degree (+3) admissions run on degree.samsodisha.gov.in, Higher Secondary (+2) on samsodisha.gov.in, Engineering/MBA/MCA/Pharmacy on ojee.nic.in, NIT/IIT on josaa.admissions.nic.in, and state scholarships on scholarship.odisha.gov.in (OSSP).',
      },
      {
        question: 'Where can students check scholarship eligibility alongside college fees?',
        answer: 'Visit our dedicated OSSP Odisha Scholarship Portal guide (/ossp-odisha-scholarship-portal/) and interactive Fee & Scholarship ROI Calculator.',
      },
    ],
  };
}
