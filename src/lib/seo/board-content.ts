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
  quickFacts: BoardQuickFact[];
  overviewHeading: string;
  overviewParagraphs: string[];
  patternTable: BoardRichTable;
  secondaryTable: BoardRichTable;
  crossBoardLinks: BoardCrossLink[];
  faqs: FaqItem[];
}

export function getBoardPillarRichContent(
  slug: string,
  ctx: { currentYear: number; academicSession: string },
): BoardPillarRichContent {
  const { currentYear, academicSession } = ctx;

  switch (slug) {
    case 'cbse-class-10':
      return {
        quickFacts: [
          { label: 'Conducting Authority', value: 'CBSE (cbse.gov.in)' },
          { label: 'Core Evaluation', value: '80 Theory + 20 Internal' },
          { label: 'Passing Criterion', value: '33% Combined Overall' },
          { label: 'Post-10th Odisha Route', value: 'CBSE +2 / SAMS +2 / Diploma' },
        ],
        overviewHeading: `CBSE Class 10 Exam Overview, Passing Rules & Best-of-5 Guide (${academicSession})`,
        overviewParagraphs: [
          `This CBSE Class 10 pillar hub consolidates NCERT curriculum structure, Mathematics Standard (041) vs Basic (241), 80+20 assessment norms, 9-point relative grading, compartment rules, and Class 11 / Odisha admission pathways for ${academicSession}.`,
          `Under CBSE Class 10 examination bye-laws, candidates need a minimum of 33% combined marks (Theory + Internal Assessment out of 100) per subject to pass. For percentage calculation used by schools and SAMS Odisha +2 Junior Colleges, standard 5-subject or Best-of-5 norms depend on the admitting institution.`,
        ],
        patternTable: {
          heading: `CBSE Class 10 Subject Structure & Exam Pattern (${academicSession})`,
          intro: 'Subject codes, theory/internal mark splits, and Class 11 stream eligibility rules.',
          columns: ['Subject / Paper', 'Official Code(s)', 'Theory + Internal', 'Key Class 11 Impact'],
          rows: [
            ['Mathematics Standard', '041', '80 + 20 = 100', 'Mandatory for Class 11 Core Maths (PCM / Commerce Maths)'],
            ['Mathematics Basic', '241', '80 + 20 = 100', 'Permits Applied Maths (241); not Core Maths unless upgraded'],
            ['Science', '086', '80 + 20 = 100', 'Foundation for Class 11 Physics, Chemistry & Biology'],
            ['Social Science', '087', '80 + 20 = 100', 'History, Geography, Pol. Science & Economics (20 each)'],
            ['English Lang & Lit / Comm.', '184 / 101', '80 + 20 = 100', 'Compulsory 1st Language across streams'],
            ['Computer Applications / AI', '165 / 417', '50 Theory + 50 Practical', 'Skill / Additional subject can replace failed 6th elective'],
          ],
        },
        secondaryTable: {
          heading: 'CBSE Class 10 Grading Scale, Passing Norms & Next Steps',
          intro: 'Reference positional grades and post-result options (verify final circulars on results.cbse.nic.in).',
          columns: ['Grade / Status', 'CBSE Evaluation Basis', 'Student Action / Eligibility'],
          rows: [
            ['A1 – D2 (Passed)', 'Top 1/8th to bottom 1/8th of passed candidates (>=33%)', 'Eligible for Class 11 CBSE or SAMS Odisha +2 CAF'],
            ['Essential Repeat / Comp.', 'Below 33% in 1–2 subjects (Compartment)', 'Eligible for CBSE Supplementary Exam window'],
            ['Skill Subject Substitution', 'Fail in 1 elective among Maths/Science/SST', 'Passed 6th skill subject can substitute per CBSE rule'],
            ['Digital Documents', 'Marksheet-cum-Passing Certificate', 'Issued on DigiLocker & results.cbse.nic.in'],
          ],
        },
        crossBoardLinks: [
          { href: '/boards/', title: 'CBSE vs CHSE & BSE Odisha Hub', subtitle: 'Compare Class 10 & 12 board rules' },
          { href: '/bse-odisha-10th/', title: 'BSE Odisha 10th (HSC) Guide', subtitle: 'Compare 600-mark Odisha Matric norms' },
          { href: '/sams-odisha-plus-2-admission/', title: 'SAMS Odisha +2 Admission', subtitle: 'Apply to Odisha Junior Colleges after 10th' },
        ],
        faqs: [
          {
            question: `What are the passing marks in CBSE Class 10 (${academicSession})?`,
            answer: 'Students must score at least 33% marks in aggregate (Theory + Internal Assessment combined out of 100) in each of the 5 main subjects in CBSE Class 10.',
          },
          {
            question: 'Can a CBSE Class 10 student with Maths Basic (241) take Physics/Maths in Class 11?',
            answer: 'Maths Basic (241) allows Applied Mathematics (241) in Class 11. Core Mathematics (041) for Engineering/PCM requires Mathematics Standard (041) unless CBSE announces a temporary exemption circular.',
          },
          {
            question: 'How do CBSE Class 10 students apply to Odisha +2 Junior Colleges?',
            answer: 'CBSE Class 10 passed students residing in or seeking Odisha Higher Secondary (+2) admission apply through the centralized Common Application Form (CAF) at samsodisha.gov.in.',
          },
          {
            question: 'Does CBSE Class 10 award a percentage or Merit Division?',
            answer: 'CBSE does not declare an official overall percentage, topper list, or First/Second division; schools and admitting colleges compute Best-of-5 or overall percentage based on subject marks.',
          },
        ],
      };

    case 'cbse-class-12':
      return {
        quickFacts: [
          { label: 'Conducting Authority', value: 'CBSE (cbseacademic.nic.in)' },
          { label: 'Assessment Split', value: '70+30 (Labs) / 80+20 (Theory)' },
          { label: 'Passing Criterion', value: '33% Separately in Theory & Practical' },
          { label: 'Key College Cutoffs', value: 'JEE 75% · NEET 50% PCB · SAMS +3' },
        ],
        overviewHeading: `CBSE Class 12 Passing Marks, Stream Rules & Entrance Cutoff Thresholds (${academicSession})`,
        overviewParagraphs: [
          `Unlike Class 10, CBSE Class 12 mandates passing Theory and Practical/Internal Assessment separately with at least 33% in each component (for example, 23/70 in Physics/Chemistry/Biology Theory and 10/30 in Practical, or 27/80 in Maths/Commerce Theory and 7/20 in Internal Assessment).`,
          `Class 12 aggregate percentages also govern national and Odisha college admissions: JoSAA (NIT Rourkela, IIT Bhubaneswar, IIITs) requires 75% overall aggregate (65% SC/ST) or top 20 percentile, NEET-UG requires 50% PCB (40% reserved), and SAMS Odisha +3 degree colleges allot Honours seats directly on +2 marks.`,
        ],
        patternTable: {
          heading: `CBSE Class 12 Stream Evaluation Split & Entrance Eligibility (${currentYear})`,
          intro: 'Minimum Theory + Practical pass marks and admission thresholds by stream.',
          columns: ['Stream / Exam Requirement', 'Paper Split', 'Separate Pass Rule', 'College Admission Threshold'],
          rows: [
            ['Physics / Chemistry / Biology (PCB/PCM)', '70 Theory + 30 Practical', '23/70 Theory & 10/30 Practical', 'NEET 50% PCB (40% SC/ST/OBC); JEE/JoSAA 75%'],
            ['Mathematics (041) / Applied Maths (241)', '80 Theory + 20 Internal', '27/80 Theory & 7/20 Internal', 'Required for BTech, B.Arch, B.Sc Hons Math/CS'],
            ['Accountancy / BST / Economics', '80 Theory + 20 Project', '27/80 Theory & 7/20 Project', 'SAMS +3 B.Com, BBA, Integrated MBA, CA'],
            ['Computer Science (083) / IP (065)', '70 Theory + 30 Practical', '23/70 Theory & 10/30 Practical', 'Supports BTech CSE, BCA, B.Sc CS/IT admissions'],
            ['English Core (301)', '80 Theory + 20 ALS', '27/80 Theory & 7/20 ALS', 'Mandatory pass language for almost all UG degrees'],
          ],
        },
        secondaryTable: {
          heading: `CBSE Class 12 Percentage Benchmarks for Major Exams (${currentYear})`,
          intro: 'Standard eligibility percentages used across Indian & Odisha counselling portals.',
          columns: ['Counselling / Institute', 'Required Class 12 Subjects', 'Minimum Board Percentage'],
          rows: [
            ['JoSAA (NIT Rourkela / IIT / IIIT)', '5 subjects incl. Physics, Maths + Lang', '75% Gen/EWS/OBC (65% SC/ST) or Top 20%ile'],
            ['OJEE BTech / Odisha State Quota', 'Physics, Mathematics + 1 Science/Tech', '45% Aggregate (40% Reserved Categories)'],
            ['NEET-UG MBBS / BDS (85% Odisha & AIQ)', 'Physics, Chemistry, Biology + English', '50% PCB Gen/EWS (40% SC/ST/OBC, 45% PwD)'],
            ['SAMS Odisha +3 (B.Sc / B.Com / BA Hons)', '500/600 normalized +2 aggregate', 'Merit-based cutoffs via degree.samsodisha.gov.in'],
          ],
        },
        crossBoardLinks: [
          { href: '/boards/', title: 'CBSE vs CHSE & BSE Odisha Hub', subtitle: 'Compare CBSE 500 vs CHSE 600 marks' },
          { href: '/chse-odisha-plus-2/', title: 'CHSE Odisha +2 Board Guide', subtitle: 'Odisha state Class 12 (+2) norms & SAMS' },
          { href: '/cbse-10th-12th-percentage-calculator/', title: 'CBSE Best-of-5 Percentage Tool', subtitle: 'Verify 75% JEE & 50% NEET cutoffs' },
        ],
        faqs: [
          {
            question: 'Is separate passing in Theory and Practical mandatory in CBSE Class 12?',
            answer: 'Yes. In Class 12, students must score at least 33% in Theory and 33% in Practical/Internal Assessment separately, plus 33% combined.',
          },
          {
            question: `Does Best-of-5 apply for JEE Main / JoSAA 75% criteria (${currentYear})?`,
            answer: 'JoSAA evaluates aggregate marks across 5 specified subjects: Physics, Chemistry, Mathematics, one Language, and any other 5th subject. Verify exact JoSAA Information Brochure rules before counselling.',
          },
          {
            question: 'How are CBSE Class 12 marks converted for SAMS Odisha +3 admissions?',
            answer: 'CBSE students enter subject-wise marks out of 100 across their 5 main subjects on degree.samsodisha.gov.in, normalized into percentage merit alongside CHSE +2 applicants.',
          },
          {
            question: 'Can Applied Mathematics (241) students take BTech or BCA in Odisha?',
            answer: 'Applied Mathematics supports Commerce, Economics, BBA, and BCA admissions cleanly; for BTech (AICTE/OJEE), verify specific institution eligibility around Mathematics (041) vs Applied Maths.',
          },
        ],
      };

    case 'bse-odisha-10th':
      return {
        quickFacts: [
          { label: 'Board Authority', value: 'BSE Odisha (bseodisha.ac.in)' },
          { label: 'Total Marks', value: '600 Marks (6 × 100)' },
          { label: 'Division Thresholds', value: '1st >=60% · 2nd >=45% · 3rd >=33%' },
          { label: 'Next Admission Portal', value: 'SAMS +2 (samsodisha.gov.in)' },
        ],
        overviewHeading: `BSE Odisha Class 10 (HSC) Pattern, Division Rules, Grading & Result Guide (${currentYear})`,
        overviewParagraphs: [
          `The Board of Secondary Education (BSE), Odisha conducts the annual Class 10 High School Certificate (HSC / Matric) examination across 600 marks (6 subjects of 100 marks each). Student search queries for BSE Odisha 10th syllabus, result, passing marks, A1–F grading scale, and SAMS +2 merit conversion are consolidated on this canonical guide.`,
          `After HSC results are declared on bseodisha.ac.in / orissaresults.nic.in, qualified students apply via the centralized SAMS Odisha +2 portal (samsodisha.gov.in) for Higher Secondary admission in Science, Commerce, Arts, or Vocational streams, or opt for State Diploma/Polytechnic.`,
        ],
        patternTable: {
          heading: `BSE Odisha Class 10 (HSC) 600-Mark Subject Structure (${academicSession})`,
          intro: 'Standard 6-paper HSC scheme (100 marks per paper = 600 total marks).',
          columns: ['Paper Group', 'Subjects Covered', 'Full Marks', 'Minimum Pass Norm'],
          rows: [
            ['First Language (FL)', 'Odia / Hindi / Bengali / Telugu / Urdu / Alt. English', '100', '30–33% per BSE HSC regulation'],
            ['Second Language (SL)', 'English / Environmental & Social Studies (specified streams)', '100', 'Subject to BSE pass rule'],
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
            ['1st Division (A1 / A2 / B1 / B2)', '60% and above (A1: 90–100, A2: 80–89, B1: 70–79, B2: 60–69)', '360 – 600 marks'],
            ['2nd Division (C / D)', '45% to 59.83% (C: 50–59, D: 40–49)', '270 – 359 marks'],
            ['3rd Division (E)', '33% to 44.83% (E: 33–39)', '198 – 269 marks'],
            ['Grade F (Needs Supplementary)', 'Below 33% in paper / overall (<198)', 'Eligible for BSE HSC Supplementary Exam'],
          ],
        },
        crossBoardLinks: [
          { href: '/bse-odisha-10th-syllabus-question-papers/', title: 'BSE 10th Syllabus & Model Papers', subtitle: 'Subject-wise HSC exam blueprint' },
          { href: '/sams-odisha-plus-2-admission/', title: 'SAMS Odisha +2 Admission Guide', subtitle: 'CAF form, Slide/Freeze/Float & merit' },
          { href: '/bse-chse-odisha-percentage-calculator/', title: 'Odisha 600-Mark % Calculator', subtitle: 'Compute HSC percentage & division' },
        ],
        faqs: [
          {
            question: 'How many total marks is the BSE Odisha Class 10 (HSC) exam?',
            answer: 'BSE Odisha Class 10 is conducted for 600 marks across 6 compulsory subjects (First Language, Second Language, Third Language, Mathematics, General Science, and Social Science), each carrying 100 marks.',
          },
          {
            question: 'What marks are needed for First Division in BSE Odisha 10th?',
            answer: 'Scoring 360 marks or more out of 600 (60% and above) awards 1st Division in BSE Odisha HSC, while 270–359 (45%+) is 2nd Division and 198–269 (33%+) is 3rd Division.',
          },
          {
            question: 'Where do BSE Odisha 10th students apply for +2 Science, Commerce, or Arts?',
            answer: 'All government, aided, and self-financing Higher Secondary (+2) schools in Odisha admit students centrally through the SAMS portal (samsodisha.gov.in).',
          },
          {
            question: 'Where are official BSE Odisha 10th results and supplementary notices published?',
            answer: 'Official HSC results, mark-sheets, and supplementary examination notifications are published on www.bseodisha.ac.in and orissaresults.nic.in.',
          },
        ],
      };

    case 'bse-odisha-10th-syllabus-question-papers':
      return {
        quickFacts: [
          { label: 'Board & Portal', value: 'BSE Odisha (bseodisha.ac.in)' },
          { label: 'Total HSC Marks', value: '600 Marks (6 Papers)' },
          { label: 'Paper Split Pattern', value: 'Objective OMR + Subjective' },
          { label: 'Preparation Focus', value: 'SCERT Odisha Class 9 & 10 Texts' },
        ],
        overviewHeading: `BSE Odisha 10th (HSC) Subject-Wise Syllabus & Question Paper Structure (${academicSession})`,
        overviewParagraphs: [
          `BSE Odisha prescribes Odisha State Bureau of Textbook Preparation & Production (SCERT) Class 10 books across all 6 HSC papers. Understanding the Objective (MCQ/OMR) vs Subjective balance in Mathematics, Science, Social Science, English, and Odia helps students maximize A1 (>=90%) scores.`,
          `Verify any annual blueprint updates directly on www.bseodisha.ac.in under the Curriculum / Examination Circulars section before board exams.`,
        ],
        patternTable: {
          heading: `BSE Odisha Class 10 Subject Syllabus & Weightage Overview (${academicSession})`,
          intro: 'Core topics across the 6 HSC papers (100 marks per subject).',
          columns: ['Subject', 'Major Syllabus Units / Areas', 'Marks & Focus'],
          rows: [
            ['Odia (First Language)', 'Gadya (Prose), Padya (Poetry), Byakarana (Grammar), Rachana & Patra', '100 Marks · High scoring with grammar accuracy'],
            ['English (Second Language)', 'Prose, Poetry, Non-Detailed Text, Grammar, Essay & Translation', '100 Marks · Objective + comprehension/writing'],
            ['Hindi / Sanskrit (Third Lang.)', 'Prose/Poetry, Sandhi, Samasa, Karak, Translation & Grammar', '100 Marks · Grammar rules determine A1 grade'],
            ['Mathematics (Algebra & Geometry)', 'Quadratic Equations, AP, Probability, Coordinate, Circles, Trigonometry', '100 Marks · Objective + theorem proofs'],
            ['General Science (PSC & LSC)', 'Chemical Reactions, Metals, Electricity, Optics; Nutrition, Genetics, Ecology', '100 Marks · Equal Physical + Life Science'],
            ['Social Science (History & Geog.)', 'Freedom Movement, Post-1947 India, Indian Constitution, Resources & Maps', '100 Marks · Map/date accuracy boosts score'],
          ],
        },
        secondaryTable: {
          heading: 'BSE HSC Smart Preparation & Post-10th Cutoff Readiness',
          intro: 'Target 600-mark scores aligned with Odisha +2 SAMS cutoffs.',
          columns: ['Target Score Band', 'HSC Division / Grade', 'Typical Odisha SAMS +2 Cutoff Scope'],
          rows: [
            ['510 – 600 (85% – 100%)', '1st Div (A1 / A2)', 'Competitive for Ravenshaw, BJB & top Govt +2 Science'],
            ['420 – 509 (70% – 84.8%)', '1st Div (B1 / A2)', 'Strong range for district Govt +2 Science & Commerce'],
            ['360 – 419 (60% – 69.8%)', '1st Div (B2)', 'Wide eligibility for +2 Science/Commerce/Arts & Diploma'],
          ],
        },
        crossBoardLinks: [
          { href: '/bse-odisha-10th/', title: 'BSE Odisha 10th Main Hub', subtitle: 'Grading, passing marks & result rules' },
          { href: '/sams-odisha-plus-2-admission/', title: 'SAMS Odisha +2 Admission', subtitle: 'CAF submission & Junior College cutoffs' },
          { href: '/cbse-class-10-syllabus/', title: 'Compare: CBSE Class 10 Syllabus', subtitle: 'Side-by-side NCERT Class 10 structure' },
        ],
        faqs: [
          {
            question: 'Where can students get official BSE Odisha 10th syllabus and circulars?',
            answer: 'Official syllabi, sample patterns, and annual HSC notifications are uploaded at www.bseodisha.ac.in.',
          },
          {
            question: 'Which textbooks should BSE Odisha Class 10 students study?',
            answer: 'Questions are based strictly on Odisha Board (BSE / State Textbook Bureau) Class 10 textbooks for Odia, English, Third Language, Mathematics, Physical Science, Life Science, History, and Geography.',
          },
          {
            question: 'How does BSE 10th HSC score affect Polytechnic Diploma admission in Odisha?',
            answer: 'Odisha Diploma (1st year engineering) admissions run via SAMS Diploma based on Class 10 HSC / equivalent aggregate and subject marks.',
          },
        ],
      };

    case 'chse-odisha-plus-2':
      return {
        quickFacts: [
          { label: 'Council Authority', value: 'CHSE Odisha (chseodisha.nic.in)' },
          { label: 'Total Marks Structure', value: '600 Marks (2 Lang + 3 Core + 4th Opt)' },
          { label: 'Passing & Division', value: '33% Aggregate · 1st Div >=360' },
          { label: 'College Admission Hub', value: 'SAMS +3 / OJEE / JEE / NEET' },
        ],
        overviewHeading: `CHSE Odisha +2 (Class 12) Exam Pattern, 4th Optional Rule & Result Guide (${currentYear})`,
        overviewParagraphs: [
          `The Council of Higher Secondary Education (CHSE), Odisha conducts the Annual Higher Secondary (+2) Examination across Science, Commerce, Arts, and Vocational streams. Every candidate appears across 600 marks: 2 Compulsory Languages (English + MIL Odia / Alt. English / Hindi / Sanskrit), 3 Core Electives, and 1 Fourth Optional subject.`,
          `A standout feature of CHSE Odisha +2 evaluation is the 4th Optional substitution rule: if a candidate passes the 4th Optional subject but fails one of the 3 Core Electives, CHSE norms allow replacing the failed elective in pass/aggregate computation. For practical subjects, passing Theory (70) and Practical (30) separately is essential.`,
        ],
        patternTable: {
          heading: `CHSE Odisha +2 Stream Structure & Marks Breakdown (${academicSession})`,
          intro: 'Subject combinations and Theory/Practical split across CHSE +2 Science, Commerce & Arts.',
          columns: ['CHSE +2 Stream', 'Compulsory Languages (200)', 'Core Electives + 4th Optional (400)', 'Primary Degree Pathways'],
          rows: [
            ['Science (PCM / PCB)', 'English (100) + MIL/Alt Eng (100)', 'Physics, Chemistry, Maths / Biology + IT / Biotech / Bio / Math (70T+30P)', 'BTech (JEE/OJEE), MBBS (NEET), OUAT, SAMS +3 B.Sc'],
            ['Commerce', 'English (100) + MIL/Alt Eng (100)', 'Accountancy, Business Studies & Mgt, Business Maths/Stat + Costing/IT', 'SAMS +3 B.Com (Hons), BBA, CA, CS, Law'],
            ['Arts / Humanities', 'English (100) + MIL/Alt Eng (100)', 'History, Pol. Science, Economics, Education, Odia/Eng Opt, Logic, Psychology', 'SAMS +3 BA (Hons), B.Ed, Law (CLAT), Mass Comm'],
          ],
        },
        secondaryTable: {
          heading: 'CHSE Odisha +2 Division Cutoffs & Higher Education Impact',
          intro: 'Standard 600-mark divisions and Odisha college eligibility thresholds.',
          columns: ['CHSE +2 Score / Division', '600-Mark Range', 'Competitive & Odisha SAMS +3 Relevance'],
          rows: [
            ['1st Division (>= 60%)', '360 – 600 marks', 'Target zone for Ravenshaw, BJB, Rama Devi & OUAT weightage'],
            ['2nd Division (45% – 59.8%)', '270 – 359 marks', 'Meets OJEE 45% PCM / reserved NEET 40% PCB norms'],
            ['3rd Division (33% – 44.8%)', '198 – 269 marks', 'Minimum CHSE pass standard (separate Theory & Practical pass)'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-plus-2-syllabus-question-papers/', title: 'CHSE +2 Syllabus & PYQs', subtitle: 'Science, Commerce & Arts unit guide' },
          { href: '/sams-odisha-plus-3-admission/', title: 'SAMS Odisha +3 Degree Admission', subtitle: 'Ravenshaw, BJB & Govt Honours cutoffs' },
          { href: '/cbse-class-12/', title: 'Compare: CBSE Class 12 Hub', subtitle: 'Compare 70+30 & 500 vs 600 rules' },
        ],
        faqs: [
          {
            question: 'What is the passing mark in CHSE Odisha +2 Science, Commerce, and Arts?',
            answer: 'Students need at least 33% aggregate overall (198/600) and must pass Theory (30%–33% as per subject scheme) and Practical (where applicable) separately under CHSE Odisha norms.',
          },
          {
            question: 'How does the 4th Optional subject work in CHSE Odisha +2?',
            answer: 'If a student fails one Core Elective subject while passing the 4th Optional subject, the passed 4th Optional subject replaces the failed elective in the 600-mark pass calculation per CHSE regulations.',
          },
          {
            question: 'Where are CHSE Odisha +2 time tables and results published officially?',
            answer: 'Official CHSE +2 schedules, syllabi, and circulars appear on chseodisha.nic.in, while annual results are hosted on orissaresults.nic.in and DigiLocker.',
          },
          {
            question: 'How do CHSE +2 Science marks affect OUAT and SAMS +3 admissions?',
            answer: 'SAMS +3 Honours seats use +2 aggregate + honours-subject weightage, while OUAT combines +2 marks (or entrance-aligned weightage per current prospectus) with the OUAT Entrance Exam.',
          },
        ],
      };

    case 'chse-odisha-plus-2-syllabus-question-papers':
      return {
        quickFacts: [
          { label: 'Council Portal', value: 'chseodisha.nic.in' },
          { label: 'Curriculum Alignment', value: 'CHSE / NCERT Integrated Core' },
          { label: 'Paper Pattern', value: 'Short Qs + Long Qs (70T / 80T / 100T)' },
          { label: 'Streams Covered', value: 'Science, Commerce & Arts' },
        ],
        overviewHeading: `CHSE Odisha +2 Stream-Wise Syllabus & Question Paper Strategy (${academicSession})`,
        overviewParagraphs: [
          `CHSE Odisha +2 core Science and Commerce syllabi align closely with national NCERT themes—giving Odisha board students simultaneous preparation for JEE Main, NEET-UG, OJEE, CUET, and SAMS +3 Honours admissions.`,
          `In theory papers of 70 marks (Physics, Chemistry, Biology, IT/CS, Geography, Psychology) or 80/100 marks (Maths, English, Accountancy, History, Economics), practicing previous 5-year CHSE question papers improves accuracy on 1-mark objective, 2-mark/3-mark short answers, and 7-mark long questions.`,
        ],
        patternTable: {
          heading: `CHSE +2 Subject-Wise Marks Split & High-Yield Syllabus Focus (${academicSession})`,
          intro: 'Confirm annual syllabus PDFs on chseodisha.nic.in before exam prep.',
          columns: ['Subject', 'Theory / Practical Split', 'High-Priority Unit Themes'],
          rows: [
            ['Physics (+2 Science)', '70 Theory + 30 Practical', 'Electrostatics, Current Electricity, Magnetism, Optics & Semiconductors'],
            ['Chemistry (+2 Science)', '70 Theory + 30 Practical', 'Electrochemistry, Chemical Kinetics, Coordination, Aldehydes & Biomolecules'],
            ['Mathematics (+2 Science)', '80 Theory + 20 Internal/Project', 'Relations, Matrices, Calculus (Continuity/Integrals), Vectors & 3D'],
            ['Biology (Botany + Zoology)', '70 (35+35) Theory + 30 Practical', 'Genetics, Biotechnology, Human Reproduction, Ecology & Plant Physiology'],
            ['Accountancy (+2 Commerce)', '80 Theory + 20 Project', 'Partnership Accounts, Company Shares/Debentures & Financial Statements'],
            ['English & MIL (Odia/Alt Eng)', '80 Theory + 20 Internal (or 100T)', 'Comprehension, Prose/Poetry, Grammar, Essay & Report Writing'],
          ],
        },
        secondaryTable: {
          heading: 'Using CHSE Previous Year Papers to Target 80%+ in Odisha Boards',
          intro: 'Action plan connecting board preparation to SAMS +3 & competitive exams.',
          columns: ['Goal / Target', 'Recommended Paper Practice', 'Linked Odisha Entrance'],
          rows: [
            ['Board 80%+ & SAMS +3 Honours', 'Solve 5 years CHSE question papers + model sets', 'SAMS +3 (Ravenshaw, BJB, GMU, RDWU)'],
            ['Engineering / BTech Seat', 'Align CHSE PCM + NCERT numericals', 'JEE Main & OJEE (OUTR, VSSUT, NITR)'],
            ['Medical / OUAT Seat', 'Master NCERT-aligned CHSE Biology & Chem', 'NEET-UG (SCB, MKCG, AIIMS) & OUAT'],
          ],
        },
        crossBoardLinks: [
          { href: '/chse-odisha-plus-2/', title: 'CHSE +2 Main Pillar Guide', subtitle: '4th Optional, passing marks & divisions' },
          { href: '/sams-odisha-plus-3-admission/', title: 'SAMS +3 Degree Merit Guide', subtitle: 'Turn +2 marks into top Honours seats' },
          { href: '/cbse-class-12-syllabus/', title: 'CBSE Class 12 Syllabus Hub', subtitle: 'Cross-check NCERT Science & Commerce units' },
        ],
        faqs: [
          {
            question: 'Does CHSE Odisha follow the NCERT syllabus for +2 Science?',
            answer: 'Yes, CHSE Odisha aligned its +2 Science (Physics, Chemistry, Mathematics, Biology) core units closely with NCERT so students can prepare smoothly for JEE Main and NEET-UG.',
          },
          {
            question: 'How is CHSE +2 Biology evaluated?',
            answer: 'CHSE +2 Biology theory (70 marks) is divided equally between Botany (35 marks) and Zoology (35 marks), alongside 30 marks of Practical evaluation.',
          },
          {
            question: 'Where can students download official CHSE Odisha +2 syllabus PDFs?',
            answer: 'All updated subject-wise syllabi and question-bank notifications are published officially on chseodisha.nic.in.',
          },
        ],
      };

    case 'sams-odisha-plus-2-admission':
      return {
        quickFacts: [
          { label: 'Admission Portal', value: 'samsodisha.gov.in (+2 HSS)' },
          { label: 'Eligible Boards', value: 'BSE Odisha 10th, CBSE, ICSE' },
          { label: 'Application Mode', value: 'Online CAF (Slide / Freeze / Float)' },
          { label: 'Streams Offered', value: 'Science, Commerce, Arts, Vocational' },
        ],
        overviewHeading: `SAMS Odisha +2 Higher Secondary Admission Process, Merit Rules & Options (${currentYear})`,
        overviewParagraphs: [
          `Student Academic Management System (SAMS), Odisha conducts unified online admission into Class 11 / +2 Higher Secondary Schools (Junior Colleges) across all 30 districts via samsodisha.gov.in. Students from BSE Odisha 10th, CBSE Class 10, and ICSE compete on normalized Class 10 board percentages + applicable weightage.`,
          `Understanding the Slide, Freeze, and Float allotment choices after each selection list prevents accidental seat cancellation.`,
        ],
        patternTable: {
          heading: `SAMS Odisha +2 Allotment Choices (Freeze, Slide, Float) Explained (${currentYear})`,
          intro: 'Choose carefully on the SAMS student login after each merit round.',
          columns: ['SAMS Choice', 'Meaning During Allotment', 'When to Choose It'],
          rows: [
            ['Freeze', 'Accepts the allotted Higher Secondary School & stream permanently', 'When you got your 1st preference or target college'],
            ['Slide', 'Keeps allotted school while allowing higher stream/option inside same HSS', 'When you want Science over Commerce at the same institute'],
            ['Float', 'Holds current seat temporarily while waiting for higher HSS preference', 'When you want an upgrade to a higher-ranked college in next round'],
          ],
        },
        secondaryTable: {
          heading: 'SAMS +2 Eligibility Parity Across Boards (BSE, CBSE, ICSE)',
          intro: 'Documents and aggregate rules verified during admission reporting.',
          columns: ['Board Passed (Class 10)', 'Marks Basis on CAF', 'Required Documents at Reporting'],
          rows: [
            ['BSE Odisha HSC (600 marks)', 'Total marks out of 600', 'HSC Marksheet, CLC, Conduct, Caste/EWS/Weightage'],
            ['CBSE Class 10 (500 marks)', '5 main subjects out of 500', 'CBSE Marksheet (or DigiLocker attested), Migration, TC'],
            ['ICSE Class 10', 'Percentage as per CISCE certificate norms', 'CISCE Statement of Marks, Pass Certificate, TC/CLC'],
          ],
        },
        crossBoardLinks: [
          { href: '/bse-odisha-10th/', title: 'BSE Odisha 10th (HSC) Guide', subtitle: 'Check 600-mark divisions & grades' },
          { href: '/cbse-class-10/', title: 'CBSE Class 10 Board Guide', subtitle: 'CBSE Class 10 passing & stream rules' },
          { href: '/bse-chse-odisha-percentage-calculator/', title: 'Odisha +2 % Calculator', subtitle: 'Check percentage before filling CAF' },
        ],
        faqs: [
          {
            question: `Can CBSE Class 10 students apply for SAMS Odisha +2 admission (${currentYear})?`,
            answer: 'Yes. CBSE, ICSE, and BSE Odisha Class 10 passed students all apply through the same online CAF on samsodisha.gov.in.',
          },
          {
            question: 'How many preferences can be filled in SAMS Odisha +2 CAF?',
            answer: 'Students can select multiple Higher Secondary Schools and streams in order of preference (refer to the official SAMS Common Prospectus of the active session for exact minimum/maximum choices).',
          },
          {
            question: 'What happens if a student fails to take admission or submit Slide/Freeze/Float before the deadline?',
            answer: 'Missing the reporting/intimation window removes the seat allotment for that round; check SAMS Spot Selection rules on samsodisha.gov.in if vacant seats remain.',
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
  const isSubject = slug.startsWith('cbse-class-10-') || slug.startsWith('cbse-class-12-');
  const isClass10 = slug.includes('10');
  const isPractical =
    slug.includes('physics') ||
    slug.includes('chemistry') ||
    slug.includes('biology') ||
    slug.includes('computer-science');

  if (slug === 'cbse-class-10-syllabus' || slug === 'cbse-class-12-syllabus') {
    const cls = isClass10 ? 'Class 10' : 'Class 12';
    return {
      quickFacts: [
        { label: 'Board & Curriculum', value: `CBSE / NCERT (${cls})` },
        { label: 'Official PDF Source', value: 'cbseacademic.nic.in' },
        { label: 'Evaluation Split', value: isClass10 ? '80 Theory + 20 Internal' : '70+30 (Labs) / 80+20 (Theory)' },
        { label: 'Academic Session', value: academicSession },
      ],
      overviewHeading: `CBSE ${cls} Official Syllabus, Subject Codes & Weightage Overview (${academicSession})`,
      overviewParagraphs: [
        `CBSE prescribes NCERT-aligned unit syllabi for ${cls} (${academicSession}) through cbseacademic.nic.in. Every board question paper strictly tests prescribed chapters alongside competency-based (case study, assertion-reason, source-based) questions.`,
        `Pair each subject syllabus below with CBSE's official Sample Question Papers (SQP) and Marking Schemes to target high board percentages and seamless college eligibility.`,
      ],
      patternTable: {
        heading: `CBSE ${cls} Core Subject Codes & Marking Structure (${academicSession})`,
        intro: 'Verify exact unit deletions or practical rubrics on cbseacademic.nic.in.',
        columns: ['Subject', 'CBSE Code(s)', 'Theory + Practical/IA', 'Key Prep Focus'],
        rows: isClass10
          ? [
              ['Mathematics (Std / Basic)', '041 / 241', '80 + 20 = 100', 'Algebra, Geometry, Trigonometry, Mensuration & Stats'],
              ['Science', '086', '80 + 20 = 100', 'Chemical Substances, World of Living, Light & Electricity'],
              ['Social Science', '087', '80 + 20 = 100', '20 marks each: History, Geography, Pol. Science, Economics'],
              ['English Lang & Lit / Comm.', '184 / 101', '80 + 20 = 100', 'Reading Comprehension, Writing Skills, Grammar & Literature'],
            ]
          : [
              ['Physics / Chemistry / Biology', '042 / 043 / 044', '70 + 30 = 100', 'Derivations, Numericals, Reactions & NCERT Diagrams'],
              ['Mathematics / Applied Maths', '041 / 241', '80 + 20 = 100', 'Calculus, Vectors, Linear Programming & Financial Maths'],
              ['Accountancy / BST / Economics', '055 / 054 / 030', '80 + 20 = 100', 'Financial Ratios, Case Studies & Macro/Indian Economy'],
              ['Computer Science / IP', '083 / 065', '70 + 30 = 100', 'Python File Handling, Pandas, SQL Queries & Networking'],
            ],
      },
      secondaryTable: {
        heading: `CBSE ${cls} Question Paper Design & Competency Focus`,
        intro: 'Recent CBSE question paper framework across board papers.',
        columns: ['Question Category', 'Typical Format', 'Student Strategy'],
        rows: [
          ['Competency / Case-Based', 'MCQs, Assertion-Reasoning & Case Passages', 'Read NCERT In-Text Boxes, Activities & Examples thoroughly'],
          ['Short Answer Questions', '2-Mark & 3-Mark Conceptual Questions', 'Use crisp formulas, balanced equations & labelled diagrams'],
          ['Long Answer Questions', '5-Mark Analytical / Derivation Problems', 'Follow stepwise marking scheme published by CBSE'],
        ],
      },
      crossBoardLinks: [
        { href: isClass10 ? '/cbse-class-10/' : '/cbse-class-12/', title: `CBSE ${cls} Main Guide`, subtitle: 'Passing marks, grading & exam rules' },
        { href: '/cbse-sample-papers-class-10-12/', title: 'CBSE Sample Papers (SQP)', subtitle: 'Latest SQP & marking schemes' },
        { href: '/boards/', title: 'Compare CBSE vs CHSE Odisha', subtitle: 'Board comparison hub' },
      ],
      faqs: [
        {
          question: `Where can I download official CBSE ${cls} syllabus PDFs (${academicSession})?`,
          answer: `Official subject-wise curriculum PDFs are published free at cbseacademic.nic.in under the Curriculum (${academicSession}) section.`,
        },
        {
          question: 'Are NCERT textbooks sufficient for CBSE Board Exams?',
          answer: 'Yes. CBSE board question papers are strictly framed around NCERT textbooks, NCERT Exemplar conceptual problems, and official Sample Question Papers (SQP).',
        },
        {
          question: `How is ${cls} internal / practical weightage added?`,
          answer: 'Schools conduct periodic tests, practical experiments, project work, and portfolio/viva internally (or with external examiners in Class 12) for the 20 or 30 mark component.',
        },
      ],
    };
  }

  if (slug === 'cbse-sample-papers-class-10-12' || slug === 'cbse-board-date-sheet-class-10-12') {
    const isSqp = slug.includes('sample-papers');
    return {
      quickFacts: [
        { label: 'Official Release Portal', value: isSqp ? 'cbseacademic.nic.in' : 'cbse.gov.in' },
        { label: 'Applicable Classes', value: 'Class 10 & Class 12' },
        { label: 'Standard Exam Window', value: '10:30 AM – 1:30 PM IST' },
        { label: 'Academic Session', value: academicSession },
      ],
      overviewHeading: isSqp
        ? `CBSE Sample Question Papers (SQP) & Marking Scheme Guide (${academicSession})`
        : `CBSE Class 10 & 12 Board Exam Date Sheet, Timings & Admit Card Guide (${currentYear})`,
      overviewParagraphs: [
        isSqp
          ? `CBSE releases official Sample Question Papers (SQP) and step-wise Marking Schemes (MS) on cbseacademic.nic.in before board examinations. Practicing official SQPs reveals the exact section split, internal choices, and competency-question format.`
          : `CBSE publishes the official Class 10 and Class 12 theory date sheet PDF on cbse.gov.in alongside practical exam windows for winter-bound and regular schools. Most major 3-hour theory papers run from 10:30 AM to 1:30 PM IST with 15 minutes of question-paper reading time (10:15 AM – 10:30 AM).`,
      ],
      patternTable: {
        heading: isSqp ? `CBSE SQP Blueprint Across Class 10 & 12 (${academicSession})` : `CBSE Exam Day Guidelines & Reporting Protocol (${currentYear})`,
        intro: 'Official operational rules verified against CBSE academic/examination circulars.',
        columns: ['Component', 'Class 10 Rule', 'Class 12 Rule'],
        rows: [
          ['Official Source', 'cbseacademic.nic.in / cbse.gov.in', 'cbseacademic.nic.in / cbse.gov.in'],
          ['Question Paper Time', '3 Hours (80M) / 2 Hours (50M Skill)', '3 Hours (70M Labs / 80M Non-Labs)'],
          ['Reading Time', '15 Minutes (10:15 AM – 10:30 AM)', '15 Minutes (10:15 AM – 10:30 AM)'],
          ['Passing Requirement', '33% Combined (Theory + Internal)', '33% Separate in Theory & Practical'],
        ],
      },
      secondaryTable: {
        heading: 'How Board Scores Connect to Odisha & National Admissions',
        intro: 'Use board exam readiness to prepare early for post-board counselling portals.',
        columns: ['Stage', 'CBSE Class 10 Pathway', 'CBSE Class 12 Pathway'],
        rows: [
          ['Primary Admission Portal', 'CBSE Class 11 / SAMS Odisha +2', 'JoSAA, OJEE, NEET MCC & SAMS Odisha +3'],
          ['Scholarship / Cutoff Tool', 'CBSE Best-of-5 % Calculator', 'JEE 75% & NEET 50% PCB Eligibility Check'],
        ],
      },
      crossBoardLinks: [
        { href: '/cbse-class-10/', title: 'CBSE Class 10 Hub', subtitle: 'Syllabus, passing norms & subjects' },
        { href: '/cbse-class-12/', title: 'CBSE Class 12 Hub', subtitle: 'Stream cutoffs & theory/practical rules' },
        { href: '/chse-odisha-plus-2/', title: 'CHSE Odisha +2 Guide', subtitle: 'Odisha state Class 12 date sheet & norms' },
      ],
      faqs: [
        {
          question: 'Where do official CBSE Sample Question Papers (SQP) get published?',
          answer: 'CBSE uploads subject-wise SQPs and Marking Schemes only on cbseacademic.nic.in.',
        },
        {
          question: 'Where can students verify the official CBSE Date Sheet PDF?',
          answer: 'Official Class 10 and 12 board exam schedules are hosted exclusively under Main Website -> Latest @ CBSE on www.cbse.gov.in.',
        },
        {
          question: 'How do students obtain official CBSE Admit Cards?',
          answer: 'Regular students collect signed Admit Cards from their CBSE-affiliated school, while private candidates download them via cbse.gov.in Pariksha Sangam / Private Candidate portal.',
        },
      ],
    };
  }

  if (isSubject) {
    const cls = isClass10 ? 'Class 10' : 'Class 12';
    const shortTopic = slug.replace(/^cbse-class-(10|12)-/, '').replace(/-syllabus.*$/, '').replace(/-/g, ' ').toUpperCase();
    return {
      quickFacts: [
        { label: 'Class & Subject', value: `CBSE ${cls} ${shortTopic}` },
        { label: 'Evaluation Format', value: isPractical ? '70 Theory + 30 Practical' : '80 Theory + 20 Internal' },
        { label: 'Passing Criterion', value: isClass10 ? '33% Combined (Theory + IA)' : '33% Separately in Theory & Practical' },
        { label: 'Official SQP Portal', value: 'cbseacademic.nic.in' },
      ],
      overviewHeading: `CBSE ${cls} ${shortTopic}: Exam Pattern, Passing Marks & SQP Blueprint (${academicSession})`,
      overviewParagraphs: [
        `This dedicated CBSE ${cls} ${shortTopic} syllabus & Sample Question Paper (SQP) page compiles the official subject codes, ${isPractical ? '70+30 Theory and Practical' : '80+20 Theory and Internal Assessment'} pattern, preparation priorities, and direct Odisha college degree pathways.`,
        `Master NCERT examples, back-exercise problems, and competency case-studies before solving timed cbseacademic.nic.in Sample Question Papers.`,
      ],
      patternTable: {
        heading: `CBSE ${cls} ${shortTopic} Assessment & Passing Breakdown`,
        intro: 'Standard CBSE evaluation norms out of 100 marks.',
        columns: ['Component', 'Maximum Marks', 'Pass Requirement', 'Official Reference'],
        rows: isPractical
          ? [
              ['Board Theory Exam (3 Hours)', '70 Marks', 'Min 23 / 70 (33% Theory)', 'NCERT + CBSE SQP'],
              ['Practical / Viva / Project', '30 Marks', 'Min 10 / 30 (33% Practical)', 'CBSE Practical Guidelines'],
              ['Total Subject Score', '100 Marks', 'Min 33 / 100 Aggregate', 'Marks card on DigiLocker'],
            ]
          : [
              ['Board Theory Exam (3 Hours)', '80 Marks', isClass10 ? 'Combined 33/100 overall' : 'Min 27 / 80 (33% Theory)', 'NCERT + CBSE SQP'],
              ['Internal Assessment / Project', '20 Marks', isClass10 ? 'Included in 100 total' : 'Min 7 / 20 (33% IA)', 'Periodic Tests & Project'],
              ['Total Subject Score', '100 Marks', 'Min 33 / 100 Aggregate', 'Marks card on DigiLocker'],
            ],
      },
      secondaryTable: {
        heading: `College & Entrance Pathways Using ${cls} ${shortTopic}`,
        intro: 'Connect board exam marks directly to Odisha and national degree programs.',
        columns: ['Target Degree / Exam', 'Subject Relevance', 'Odisha / National Portal'],
        rows: isClass10
          ? [
              ['CBSE Class 11 / CHSE +2 Streams', 'Determines Science / Commerce / Arts cutoff', 'samsodisha.gov.in'],
              ['Polytechnic / Diploma', 'Foundation for 3-year technical diploma', 'Odisha SAMS Diploma'],
            ]
          : [
              ['BTech / Engineering / BCA', 'Required core weightage in PCM / CS / Maths', 'ojee.nic.in & josaa.admissions.nic.in'],
              ['MBBS / Pharmacy / +3 Honours', 'Required for NEET PCB / SAMS +3 subject merit', 'mcc.nic.in & degree.samsodisha.gov.in'],
            ],
      },
      crossBoardLinks: [
        { href: isClass10 ? '/cbse-class-10/' : '/cbse-class-12/', title: `CBSE ${cls} Master Hub`, subtitle: 'All subjects, passing rules & date sheet' },
        { href: isClass10 ? '/cbse-class-10-syllabus/' : '/cbse-class-12-syllabus/', title: `All CBSE ${cls} Syllabi`, subtitle: 'Compare subject weightage' },
        { href: '/boards/', title: 'CBSE & Odisha Boards Hub', subtitle: 'Explore BSE & CHSE guides' },
      ],
      faqs: [
        {
          question: `What are the passing marks in CBSE ${cls} ${shortTopic}?`,
          answer: isClass10
            ? 'In Class 10, students need 33% combined out of 100 marks (80 Theory + 20 Internal Assessment).'
            : isPractical
              ? 'In Class 12, students must score at least 33% in Theory (23/70) and 33% in Practical (10/30) separately.'
              : 'In Class 12, students must score at least 33% in Theory (27/80) and 33% in Internal Assessment/Project (7/20) separately.',
        },
        {
          question: `Where can I find the latest ${shortTopic} Sample Paper & Marking Scheme (${academicSession})?`,
          answer: 'Official subject-wise SQPs and step-by-step Marking Schemes are released free on cbseacademic.nic.in.',
        },
        {
          question: `How does ${cls} ${shortTopic} help in Odisha college admissions (${currentYear})?`,
          answer: 'Marks in core subjects directly contribute to aggregate cutoffs for SAMS Odisha +2 / +3 merit lists, OJEE, JEE Main, and NEET-UG eligibility.',
        },
      ],
    };
  }

  // Remaining Career Funnel / Region / Calculator pages (CBSE & CHSE)
  return {
    quickFacts: [
      { label: 'Target Audience', value: slug.includes('10') ? 'After Class 10 Students' : 'After Class 12 Students' },
      { label: 'Boards Covered', value: 'CBSE, CHSE +2 & BSE Odisha' },
      { label: 'Odisha Admission Portals', value: 'SAMS, OJEE, OUAT, JoSAA, NEET' },
      { label: 'Verified Session', value: academicSession },
    ],
    overviewHeading: `Career Roadmap, Eligibility Rules & Odisha Admission Guide (${currentYear})`,
    overviewParagraphs: [
      `Choosing the right stream, degree, or percentage conversion formula after Class 10 or Class 12 determines access to government autonomous colleges, National Institutes (IIT, NIT, AIIMS, NISER), and top private universities across Bhubaneswar, Cuttack, Rourkela, Sambalpur, and Berhampur.`,
      `Review verified eligibility benchmarks and official admission portals below before submitting SAMS, OJEE, JoSAA, or NEET choices.`,
    ],
    patternTable: {
      heading: `Verified Admission Routes & Eligibility Benchmarks (${currentYear})`,
      intro: 'Cross-check board percentages and entrance tests across major pathways.',
      columns: ['Degree / Stream Path', 'Qualifying Exam / Portal', 'Minimum Board Eligibility'],
      rows: [
        ['BTech / BE (IIT, NIT, OUTR, VSSUT, KIIT)', 'JEE Main / JoSAA / OJEE / KIITEE / SAAT', '45% PCM (OJEE/State); 75% (JoSAA NIT/IIT)'],
        ['MBBS / BDS / Nursing / B.Pharm', 'NEET-UG / OJEE', '50% PCB Gen (40% SC/ST/OBC) + English'],
        ['B.Sc / B.Com / BA (+3 Honours)', 'SAMS Odisha +3 Merit (degree.samsodisha.gov.in)', 'Class 12 / +2 pass + Honours merit cutoff'],
        ['BBA / BCA / Integrated MBA / Law', 'University Tests / CLAT / +2 Merit', '45%–50% in Class 12 any stream (check college rules)'],
      ],
    },
    secondaryTable: {
      heading: 'Odisha Scholarship & Tuition Waiver Checks',
      intro: 'Reduce total education cost across government and private colleges.',
      columns: ['Scheme / Waiver', 'Official Portal', 'Benefit Summary'],
      rows: [
        ['e-Medhabruti / State Scholarship', 'scholarship.odisha.gov.in', 'Merit-cum-means financial aid for UG/PG & Tech students'],
        ['OJEE TFW (Tuition Fee Waiver)', 'ojee.nic.in', '5% supernumerary seats with full tuition waiver for eligible incomes'],
        ['PM-USP / Central Sector Scheme', 'scholarships.gov.in', 'Merit scholarship for top Class 12 percentile college entrants'],
      ],
    },
    crossBoardLinks: [
      { href: '/boards/', title: 'Master Boards Hub (CBSE & Odisha)', subtitle: 'All Class 10 & 12 guides in one view' },
      { href: '/bse-chse-odisha-percentage-calculator/', title: 'BSE & CHSE 600-Mark Calculator', subtitle: 'Check Odisha board division & %' },
      { href: '/cbse-10th-12th-percentage-calculator/', title: 'CBSE Percentage Calculator', subtitle: 'Check Best-of-5, JEE 75% & NEET 50%' },
    ],
    faqs: [
      {
        question: `Which official portals govern college admissions in Odisha (${currentYear})?`,
        answer: 'Degree (+3) admissions run on degree.samsodisha.gov.in, Higher Secondary (+2) on samsodisha.gov.in, Engineering/MBA/MCA/Pharmacy on ojee.nic.in, NIT/IIT on josaa.admissions.nic.in, and MBBS/BDS on mcc.nic.in / ojee.nic.in.',
      },
      {
        question: 'Are CBSE and CHSE Odisha students treated equally in Odisha college admissions?',
        answer: 'Yes. Both CBSE and CHSE Odisha +2 certificates are fully recognized for SAMS +3, OJEE, OUAT, JEE Main, and NEET-UG admissions, normalized on percentage/marks criteria.',
      },
      {
        question: 'Where can students calculate eligibility before counselling?',
        answer: 'Use our CBSE Percentage Calculator (Best-of-5) or BSE/CHSE 600-Mark Percentage Calculator along with the OJEE Rank Predictor and SAMS +3 Cutoff Checker.',
      },
    ],
  };
}
