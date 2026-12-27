export type InlineSegment = string | { text: string; href?: string };

export interface CategorySeoSectionTable {
  headers: string[];
  rows: InlineSegment[][][];
}

export interface CategorySeoSection {
  heading: string;
  paragraphs: InlineSegment[][];
  table?: CategorySeoSectionTable;
  bullets?: InlineSegment[][];
}

export interface CategorySeoFaq {
  question: string;
  answer: string;
}

export interface CategorySeoArticle {
  key: string;
  title: string;
  sections: CategorySeoSection[];
  faqs?: CategorySeoFaq[];
}

function l(text: string, href: string): InlineSegment {
  return { text, href };
}

export const CATEGORY_SEO_ARTICLES: Record<string, CategorySeoArticle> = {
  medical: {
    key: 'medical',
    title: 'Odisha Medical, MBBS & Allied Health Admissions Guide (2026-27)',
    sections: [
      {
        heading: "Which medical colleges in Odisha top NIRF 2025 rankings?",
        paragraphs: [
          [
            'Medical education in Odisha combines one of India’s premier central Institutes of National Importance, long-standing state government medical colleges, and top-tier deemed universities. ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ' anchors the state at ',
            'NIRF 2025 Medical #14 (#100 Overall), while statutory state medical campuses such as ',
            l('SCB Medical College, Cuttack', '/colleges/scb-medical-college-cuttack/'),
            ' (NAAC Grade A++) and ',
            l('MKCG Medical College, Berhampur', '/colleges/mkcg-medical-college-berhampur/'),
            ' (NAAC Grade A+) lead clinical training across coastal and southern Odisha.',
          ],
        ],
        bullets: [
          [
            'Top Government MBBS Institutions: ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ', ',
            l('SCB Medical College, Cuttack', '/colleges/scb-medical-college-cuttack/'),
            ', ',
            l('MKCG Medical College, Berhampur', '/colleges/mkcg-medical-college-berhampur/'),
            ', ',
            l('VIMSAR Burla, Sambalpur', '/colleges/vimsar-burla-sambalpur/'),
            ', and new regional GMC campuses in Balasore, Balangir, Koraput, Puri, and Baripada.',
          ],
          [
            'Leading Deemed Medical Universities: ',
            l('IMS & SUM Hospital (SOA)', '/colleges/ims-sum-hospital/'),
            ' ranks NIRF 2025 Medical #15, followed by ',
            l('KIMS Bhubaneswar (KIIT)', '/colleges/kims-bhubaneswar/'),
            ' at NIRF 2025 Medical #24 alongside Hi-Tech and DRIEMS medical campuses.',
          ],
        ],
      },
      {
        heading: "What is the total MBBS fee in Odisha government vs deemed colleges?",
        paragraphs: [
          [
            'Total MBBS and B.Sc Nursing expenditure in Odisha varies sharply between central/state government seats and deemed university management seats, making state-quota rank optimization crucial for medical aspirants.',
          ],
        ],
        bullets: [
          [
            'Central & State Government Fee Range: ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ' charges approximately ₹5,856 for the full MBBS program (and ₹4.18K–₹42.88K for B.Sc Nursing), with a verified ₹26,300/month compulsory internship stipend. State government medical colleges under DMET Odisha charge nominal statutory tuition.',
          ],
          [
            'Deemed & Private MBBS Range: Deemed universities (IMS & SUM and KIMS) and private medical colleges typically range higher per academic year under MCC and state regulatory fee schedules, balanced by high-volume teaching hospital case loads.',
          ],
          [
            'Financial Support & Stipends: Eligible Odisha domiciled students studying in recognised medical and nursing tracks can verify scholarship rules through the ',
            l('OSSP Odisha Scholarship Portal', '/ossp-odisha-scholarship-portal/'),
            ' and central ',
            l('NSP', '/national-scholarship-portal/'),
            ' schemes.',
          ],
        ],
      },
      {
        heading: "How are 85% Odisha State Quota MBBS seats filled?",
        paragraphs: [
          [
            'All MBBS and BDS admissions in Odisha require qualifying NEET-UG followed by centralized seat allotment across national and state counselling portals.',
          ],
        ],
        bullets: [
          [
            '15% All India Quota (AIQ), AIIMS & Deemed Seats: Conducted centrally by MCC (Medical Counselling Committee) for AIIMS Bhubaneswar, 15% state GMC AIQ seats, and deemed seats at ',
            l('IMS & SUM Hospital', '/colleges/ims-sum-hospital/'),
            ' and ',
            l('KIMS Bhubaneswar', '/colleges/kims-bhubaneswar/'),
            '.',
          ],
          [
            '85% Odisha State Quota: Managed through ',
            l('OJEE & DMET Odisha NEET-UG Counselling', '/odisha-neet-ug-counselling/'),
            ' covering state GMCs plus 85% state-quota seats in private medical/dental colleges; check seat distribution on the ',
            l('Odisha MBBS Seat Matrix', '/odisha-mbbs-seat-matrix/'),
            ' page and verify ranks via the ',
            l('NEET-UG Odisha Exam Hub', '/exams/neet-ug-odisha/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best MBBS and clinical scope?",
        paragraphs: [
          [
            'Medical hubs span Bhubaneswar (AIIMS, KIMS, IMS & SUM, Hi-Tech), Cuttack (SCB Medical College, Acharya Harihar Regional Cancer ecosystem), Sambalpur-Burla (VIMSAR), and Berhampur (MKCG), supported by newer district medical centres in Puri, Balasore, Balangir, Baripada, and Koraput. Graduates progress into NEET-PG / INI-CET residencies, Odisha PSC Medical Officer services, and tertiary hospital care across eastern India.',
          ],
        ],
      },
    ],
  },

  engineering: {
    key: 'engineering',
    title: 'Engineering Colleges in Odisha 2026-27: Rankings, Fees & Admission Guide',
    sections: [
      {
        heading: "Which engineering colleges in Odisha lead NIRF 2025 rankings?",
        paragraphs: [
          [
            'Odisha offers one of eastern India’s deepest engineering ecosystems, led by national Institutes of National Importance, autonomous state technological universities, and NIRF-ranked deemed universities. At the top sit ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (NIRF 2025 Engineering #13) and ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (NIRF 2025 Engineering #39).',
          ],
        ],
        bullets: [
          [
            'Premier Public & State Campuses: ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ', ',
            l('OUTR Bhubaneswar (formerly CET)', '/colleges/outr-bhubaneswar/'),
            ' (NAAC Grade A), ',
            l('VSSUT Burla, Sambalpur', '/colleges/vssut-burla-sambalpur/'),
            ', ',
            l('IGIT Sarang', '/colleges/igit-sarang/'),
            ', and ICT-IOC Bhubaneswar anchor affordable, merit-driven technical education.',
          ],
          [
            'NIRF-Ranked Private & Deemed Universities: ',
            l('SOA University (ITER), Bhubaneswar', '/colleges/soa-university-bhubaneswar/'),
            ' (NIRF 2025 Engineering #22, NAAC Grade A++), ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ' (NIRF 2025 Engineering #36, NAAC Grade A++), and ',
            l('C.V. Raman Global University (CGU)', '/colleges/cv-raman-global/'),
            ' (NIRF 2025 Engineering #95), along with ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ' and autonomous colleges in Bhubaneswar and Cuttack.',
          ],
        ],
      },
      {
        heading: "What is the total B.Tech and M.Tech fee range and ROI in Odisha?",
        paragraphs: [
          [
            'Tuition and return on investment span three clear tiers across government, state-autonomous, and private engineering campuses in Odisha:',
          ],
        ],
        bullets: [
          [
            'High-ROI State & Central Govt Tier: ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' reports ~₹3.21L–₹3.25L B.Tech total fees against ~₹7.00L–₹7.33L average packages, while ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (~₹5.00L tuition, ₹15.33L–₹18.37L avg package) and ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (~₹9.07L–₹11.30L total fees) deliver national-tier core and software placements.',
          ],
          [
            'Private & Autonomous Tier: Private autonomous colleges (Trident, GIFT, GITA, GEC, EAST) range between ₹2.24L and ₹5.60L total B.Tech fees, whereas Deemed universities (SOA, KIIT, CGU) range from ₹11.90L to ₹18.75L depending on branch and hostel choices.',
          ],
        ],
      },
      {
        heading: "How are JoSAA and OJEE engineering seats allotted in Odisha?",
        paragraphs: [
          [
            'Seat allocation runs across central, state, and university-level portals depending on institution type:',
          ],
        ],
        bullets: [
          [
            'JoSAA & CSAB Counselling: Mandatory for JEE Advanced (IIT Bhubaneswar) and JEE Main All-India / Home-State seats at ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' and ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            '.',
          ],
          [
            'OJEE Centralized State Counselling: Allocates JEE Main rank holders into state govt campuses (OUTR, VSSUT, IGIT, PMEC, GCE) and OJEE-affiliated private colleges, plus Diploma-to-B.Tech Lateral Entry and M.Tech via GATE/OJEE; review rules in our ',
            l('OJEE Counselling Guide', '/ojee-counselling-odisha/'),
            ' and ',
            l('Odisha B.Tech Cutoff Guide', '/odisha-btech-cutoff-jee-main/'),
            '.',
          ],
          [
            'University Entrance & Fee Waivers: KIITEE and SAAT govern private deemed intake, while ',
            l('OSSP e-Medhabruti', '/ossp-odisha-scholarship-portal/'),
            ' and OJEE TFW tuition waivers cut fees significantly for eligible Odisha families.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities host top engineering campuses and recruiters?",
        paragraphs: [
          [
            'Major clusters operate in ',
            l('Bhubaneswar Engineering Colleges', '/engineering/bhubaneswar/'),
            ' (IIT, IIIT, OUTR, KIIT, SOA, CGU, Silicon, and ',
            l('Trident Academy', '/colleges/trident-academy/'),
            '), Rourkela (NIT Rourkela, BPUT headquarters), Sambalpur-Burla (VSSUT), Berhampur (PMEC, NIST), and Cuttack (DRIEMS, ABIT). Branch seekers can also inspect our ',
            l('Best CSE Colleges in Bhubaneswar Salary Report', '/top-cse-colleges-in-bhubaneswar/'),
            ' and ',
            l('Top M.Tech Colleges in Odisha Guide', '/top-mtech-colleges-in-odisha/'),
            '.',
          ],
        ],
      },
    ],
  },

  btech: {
    key: 'btech',
    title: 'B.Tech Colleges in Odisha 2026-27: Fees, Placements & Cutoff Guide',
    sections: [
      {
        heading: "Which B.Tech colleges in Odisha rank highest in 2026-27?",
        paragraphs: [
          [
            'Four-year B.Tech programs in Computer Science (CSE), AI & ML, ECE, Electrical, Mechanical, Mining, Metallurgical, and Civil Engineering form the backbone of undergraduate technical admissions across Odisha. Top NIRF 2025 Engineering institutions include ',
            l('NIT Rourkela (#13)', '/colleges/nit-rourkela/'),
            ', ',
            l('ITER Bhubaneswar — SOA (#22)', '/colleges/soa-university-iter-bhubaneswar/'),
            ', ',
            l('KIIT Bhubaneswar (#36)', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('IIT Bhubaneswar (#39)', '/colleges/iit-bhubaneswar/'),
            ', and ',
            l('C.V. Raman Global University (#95)', '/colleges/cv-raman-global/'),
            '.',
          ],
        ],
        bullets: [
          [
            'State Govt B.Tech Leaders: ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ' (focus on CSE/CE/IT/ECE), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (Odisha’s highest-cutoff state university), ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ', ',
            l('IGIT Sarang', '/colleges/igit-sarang/'),
            ', PMEC Berhampur, GCE Keonjhar, and GCE Kalahandi.',
          ],
          [
            'Affordable Private & Deemed B.Tech Options: ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ', Trident Academy of Technology, GITA Autonomous, GIFT Autonomous, and Centurion University.',
          ],
        ],
      },
      {
        heading: "What is the total 4-year B.Tech fee and placement ROI at top colleges?",
        paragraphs: [
          [
            'Comparing 4-year B.Tech total tuition against verified placement outcomes helps isolate true return on investment across Odisha:',
          ],
        ],
        bullets: [
          [
            'Top ROI Govt Benchmarks: ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' charges ₹3.21L total B.Tech fees with ₹7.00L–₹7.33L average CTC (over 215% first-year salary ROI), while ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (₹5.00L tuition, ₹15.33L–₹18.37L avg) and ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (₹11.30L total fees, ₹18.9L–₹19.4L avg) lead statewide compensation.',
          ],
          [
            'Private & Mid-Fee B.Tech Range: Private autonomous institutes span ₹2.24L–₹5.60L (EAST, GITAM, GIET, Trident, GITA, GIFT), while deemed B.Tech CSE tracks at ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ' (~₹18.51L) and ',
            l('SOA ITER', '/colleges/soa-university-bhubaneswar/'),
            ' (~₹18.75L) pair higher tuition with large-scale campus recruitment drives.',
          ],
        ],
      },
      {
        heading: "How do JEE Main, JoSAA, and OJEE B.Tech admissions work in Odisha?",
        paragraphs: [
          [
            'Students target B.Tech seats in Odisha via national tests, state counselling, and university scholarship-linked exams:',
          ],
        ],
        bullets: [
          [
            'JEE Main & Advanced: Essential for ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ', ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (50% Odisha Home State quota), ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ', and all OJEE state government colleges; inspect round-wise ranks via the ',
            l('OJEE Rank & College Predictor', '/tools/ojee-rank-college-predictor/'),
            '.',
          ],
          [
            'OJEE Counselling & Lateral Entry: Manages JEE Main state-quota seat allotment for OUTR, VSSUT, IGIT, and BPUT-affiliated colleges alongside OJEE Lateral Entry; view full rules on the ',
            l('OJEE Exam Hub', '/exams/ojee/'),
            ' and apply for tuition waivers through ',
            l('OSSP Odisha', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the strongest B.Tech placements and CSE scope?",
        paragraphs: [
          [
            'Explore ',
            l('B.Tech Colleges in Bhubaneswar', '/btech/bhubaneswar/'),
            ' and our ',
            l('Best CSE Colleges in Bhubaneswar Salary Report', '/top-cse-colleges-in-bhubaneswar/'),
            ' for capital IT hiring, while Rourkela leads heavy-industry NIT placements and Sambalpur-Burla excels in core PSU engineering.',
          ],
        ],
      },
    ],
  },

  mtech: {
    key: 'mtech',
    title: 'M.Tech Colleges in Odisha 2026-27: GATE, OJEE PGAT & Fees Guide',
    sections: [
      {
        heading: "Which M.Tech colleges in Odisha rank best for postgraduate research?",
        paragraphs: [
          [
            'Postgraduate M.Tech and M.E. engineering education in Odisha focuses on specialised tracks in Computer Science, VLSI & Embedded Systems, Power Electronics, Structural Engineering, Thermal Engineering, and Data Science. Top national research campuses include ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (NIRF 2025 Engineering #13) and ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (NIRF 2025 Engineering #39).',
          ],
        ],
        bullets: [
          [
            'State Govt & Technical Universities: ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ', ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ', ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ', and ',
            l('OUAT Bhubaneswar', '/colleges/ouat-bhubaneswar/'),
            ' (Agricultural Engineering PG).',
          ],
          [
            'Deemed & Private M.Tech Campuses: ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ' (NIRF #22 Engg), ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ' (NIRF #36 Engg), Silicon University, CV Raman Global University, Trident, GIFT, GITA, and GEC Autonomous.',
          ],
        ],
      },
      {
        heading: "What is the total M.Tech fee range vs GATE stipends in Odisha?",
        paragraphs: [
          [
            'Two-year M.Tech tuition in Odisha remains accessible in government institutes, especially when paired with AICTE/MoE GATE monthly assistantships (₹12,400/month for eligible GATE-qualified full-time scholars):',
          ],
        ],
        bullets: [
          [
            'Government & INI M.Tech Total Fees: ',
            l('OUAT Bhubaneswar', '/colleges/ouat-bhubaneswar/'),
            ' (~₹80.88K), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (~₹1.70L), ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (~₹2.19L), ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (~₹2.25L), and ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ' (~₹5.71L).',
          ],
          [
            'Private & Deemed M.Tech Fees: Autonomous BPUT colleges (GIFT, GITA, GEC, GIET) range between ₹1.10L and ₹2.33L, while ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ' (~₹3.11L), ',
            l('KIIT', '/colleges/kiit-bhubaneswar/'),
            ' (~₹5.63L), and ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ' (~₹6.55L) offer research-lab intensive postgraduate seats.',
          ],
        ],
      },
      {
        heading: "How do GATE, COAP, CCMT, and OJEE PGAT M.Tech admissions work?",
        paragraphs: [
          [
            'M.Tech seat filling in Odisha prioritises valid GATE scores before OJEE PGAT / institutional merit rounds:',
          ],
        ],
        bullets: [
          [
            'COAP & CCMT Central Portals: Valid GATE scores are mandatory for ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (COAP) and ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (CCMT).',
          ],
          [
            'OJEE PGAT State Counselling: Governs M.Tech admissions across OUTR, VSSUT, IGIT, PMEC, and private engineering colleges (first preference to GATE qualifiers, followed by OJEE PGAT rank holders). Review seat timelines on our ',
            l('OJEE Counselling Hub', '/ojee-counselling-odisha/'),
            ' and scholarship options on ',
            l('OSSP', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best M.Tech labs and career pathways?",
        paragraphs: [
          [
            'Rourkela, Bhubaneswar, and Sambalpur-Burla host Odisha’s strongest M.Tech research infrastructure. Postgraduates target VLSI design houses, AI/ML engineering teams, PSU R&D units, higher technical teaching roles, and funded PhD fellowships.',
          ],
        ],
      },
    ],
  },

  polytechnic: {
    key: 'polytechnic',
    title: 'Diploma & Polytechnic Colleges in Odisha 2026-27: SCTE&VT & SAMS Guide',
    sections: [
      {
        heading: "Which polytechnic and diploma colleges in Odisha are best ranked?",
        paragraphs: [
          [
            'Three-year Diploma in Engineering and Technology programmes under SCTE&VT (State Council for Technical Education and Vocational Training), Odisha prepare Class 10 and ITI/12th students for junior engineer roles and B.Tech Lateral Entry seats. State-run polytechnics and ',
            l('top & best diploma colleges in Bhubaneswar', '/top-diploma-colleges-in-bhubaneswar/'),
            ' lead demand due to rock-bottom government fees and strong campus recruitment in manufacturing and infrastructure.',
          ],
        ],
        bullets: [
          [
            'Flagship State Government Polytechnics: ',
            l('Government Polytechnic Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            ' and ',
            l('IGIT Sarang', '/colleges/igit-sarang/'),
            ' (diploma wing) headline public sector technical training across Civil, Mechanical, Electrical, Electronics, and Computer Science.',
          ],
          [
            'Private & University Polytechnic Wings: ',
            l('Centurion University (CUTM)', '/colleges/centurion-university/'),
            ', ',
            l('C.V. Raman Global University', '/colleges/cv-raman-global/'),
            ', ',
            l('Trident Academy of Technology', '/colleges/trident-academy/'),
            ', ',
            l('GIET Bhubaneswar', '/colleges/giet-bhubaneswar/'),
            ', GIFT Autonomous, GEC Autonomous, EAST Bhubaneswar, and GITAM Bhubaneswar.',
          ],
        ],
      },
      {
        heading: "What is the total 3-year diploma fee and placement ROI in Odisha?",
        paragraphs: [
          [
            'Diploma in Engineering is Odisha’s most cost-effective technical qualification, offering immediate job readiness or direct 2nd-year B.Tech entry:',
          ],
        ],
        bullets: [
          [
            'Unmatched Govt ROI: ',
            l('Government Polytechnic Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            ' reports a verified 3-year total fee of ~₹17.70K against a highest placement package of ₹4.75 LPA—delivering exceptional affordability and return.',
          ],
          [
            'Private Polytechnic Range: Private polytechnics typically charge ₹79.50K to ₹2.13L for the 3-year diploma across Bhubaneswar and Cuttack; eligible SC/ST/OBC/SEBC/minority and labour-card families can offset tuition via ',
            l('OSSP Scholarships (Nirman Shramik & Post-Matric)', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "How are Class 10 and Lateral Entry polytechnic seats filled via SAMS?",
        paragraphs: [
          [
            'Odisha runs centralized merit-based admissions without a separate state entrance test for Class 10 Diploma entry:',
          ],
        ],
        bullets: [
          [
            'SAMS Odisha Skill Portal (skill.samsodisha.gov.in): Class 10 (BSE HSC / CBSE) graduates with at least 35% aggregate enter 1st-year Diploma strictly based on matriculation marks.',
          ],
          [
            '2nd-Year Lateral Entry & B.Tech Progression: +2 Science / ITI pass-outs join 2nd-year Diploma directly via SAMS; after finishing their Diploma, graduates compete in ',
            l('OJEE B.Tech Lateral Entry Counselling', '/ojee-counselling-odisha/'),
            ' to enter top B.Tech colleges directly in Semester 3.',
          ],
        ],
      },
      {
        heading: "Which Odisha industrial hubs hire polytechnic diploma graduates?",
        paragraphs: [
          [
            'Bhubaneswar, Cuttack, Dhenkanal (Sarang), Rourkela, and Berhampur form Odisha’s core industrial-diploma belt. Diploma holders are hired by L&T, Tata Steel, Jindal Steel, NALCO, OPTCL/GRIDCO contractors, and railway/SSC JE recruitment pipelines.',
          ],
        ],
      },
    ],
  },

  'top-diploma-colleges-in-bhubaneswar': {
    key: 'top-diploma-colleges-in-bhubaneswar',
    title: 'Top Diploma Colleges in Bhubaneswar 2026-27: Govt Polytechnic, Private Campuses & SAMS Guide',
    sections: [
      {
        heading: 'Which are the top and best diploma colleges in Bhubaneswar in 2026-27?',
        paragraphs: [
          [
            'The top diploma colleges in Bhubaneswar combine one flagship State Government polytechnic and nine established private, autonomous, and university-wing campuses affiliated with SCTE&VT Odisha under AICTE norms. ',
            l('Government Polytechnic, Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            ' (Chandrasekharpur) ranks #1 for affordability and placement ROI, while ',
            l('Trident Academy of Technology', '/colleges/trident-academy/'),
            ', ',
            l('EAST Bhubaneswar', '/colleges/east-bhubaneswar/'),
            ' (Phulnakhara), ',
            l('GITAM Bhubaneswar', '/colleges/gitam-bhubaneswar/'),
            ' (Gangapada), ',
            l('GIET Bhubaneswar', '/colleges/giet-bhubaneswar/'),
            ' (Baniatangi), ',
            l('GIFT Autonomous', '/colleges/gift-autonomous/'),
            ', ',
            l('GEC Autonomous', '/colleges/gec-autonomous/'),
            ', and ',
            l('C.V. Raman Global University (CGU)', '/colleges/cv-raman-global/'),
            ' anchor private diploma seats across greater Bhubaneswar and Khordha.',
          ],
        ],
        bullets: [
          [
            'Best Government Option in Bhubaneswar: ',
            l('Government Polytechnic, Bhubaneswar (Chandrasekharpur)', '/colleges/government-polytechnic-bhubaneswar/'),
            ' — State Government institute under DTE&T / SCTE&VT Odisha offering 3-year AICTE-approved diplomas with verified ~₹17.70K total fee and highest reported package up to ₹4.75 LPA.',
          ],
          [
            'Top Private & Autonomous Diploma Campuses in Bhubaneswar: ',
            l('EAST Bhubaneswar', '/colleges/east-bhubaneswar/'),
            ' (est. 2001, Diploma ~₹79.50K), ',
            l('GITAM Bhubaneswar', '/colleges/gitam-bhubaneswar/'),
            ' (est. 2008, Diploma ~₹79.50K), ',
            l('GIET Baniatangi', '/colleges/giet-bhubaneswar/'),
            ' (est. 2009, Diploma ~₹1.20L), alongside ',
            l('Trident Academy', '/colleges/trident-academy/'),
            ', ',
            l('GIFT Autonomous', '/colleges/gift-autonomous/'),
            ', ',
            l('GEC Autonomous', '/colleges/gec-autonomous/'),
            ', ',
            l('CEB / COEB', '/colleges/ce-bhubaneswar/'),
            ', and ',
            l('Bhubaneswar Polytechnic', '/colleges/bhubaneswar-polytechnic/'),
            '. Compare broader city options on our ',
            l('Bhubaneswar Colleges Directory', '/colleges-bhubaneswar/'),
            '.',
          ],
        ],
      },
      {
        heading: 'How much do diploma and polytechnic courses cost in Bhubaneswar (Govt vs Private)?',
        paragraphs: [
          [
            'Total 3-year diploma fees in Bhubaneswar range from ~₹17.70K in State Government seats to ₹79.50K–₹1.20L+ across private polytechnics, making the capital far cheaper than an immediate 4-year private B.Tech.',
          ],
        ],
        bullets: [
          [
            'Government Seat Fee Benchmark: ',
            l('Government Polytechnic Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            ' follows Odisha government polytechnic fee norms (~₹17.70K total course tuition), delivering standout return for Mechanical, Electrical, Civil, Electronics, and Computer Science diploma holders.',
          ],
          [
            'Private Bhubaneswar Fee Benchmark & Aid: Private institutes like ',
            l('EAST Bhubaneswar', '/colleges/east-bhubaneswar/'),
            ' (~₹79.50K) and ',
            l('GITAM Bhubaneswar', '/colleges/gitam-bhubaneswar/'),
            ' (~₹79.50K) keep 3-year diploma costs under ₹1 Lakh, while ',
            l('GIET Bhubaneswar', '/colleges/giet-bhubaneswar/'),
            ' lists ~₹1.20L. Eligible families offset tuition via Post-Matric and Nirman Shramik scholarships on ',
            l('OSSP Odisha Scholarship Portal', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: 'Which Bhubaneswar localities host polytechnic campuses and lateral entry B.Tech pathways?',
        paragraphs: [
          [
            'Bhubaneswar polytechnics sit along three key transit and industrial corridors—Chandrasekharpur–Patia in the north IT zone, Mancheswar–Phulnakhara along NH-16 toward Cuttack, and Gangapada–Gohiria–Baniatangi along the Khordha industrial belt. Most autonomous and university-group campuses let diploma graduates step directly into 2nd-year B.Tech seats inside Bhubaneswar via ',
            l('OJEE Lateral Entry Counselling', '/ojee-counselling-odisha/'),
            ' or pursue higher degrees at ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' and city B.Tech colleges. Candidates can also browse statewide peers on ',
            l('Top Diploma Colleges in Odisha', '/top-diploma-colleges-in-odisha/'),
            '.',
          ],
        ],
      },
    ],
  },

  'top-diploma-colleges-in-odisha': {
    key: 'top-diploma-colleges-in-odisha',
    title: 'Best Diploma Engineering Colleges in Odisha (2026-27): SAMS Merit, Core Branches & ROI Guide',
    sections: [
      {
        heading: 'Why pursue a Diploma in Engineering across Odisha’s industrial corridors?',
        paragraphs: [
          [
            'Odisha drives Eastern India’s industrial growth across steel, aluminium, power generation, and IT services. Therefore, enrolling in one of the best diploma engineering colleges in Odisha creates a fast, affordable 3-year pathway into floor-ready engineering careers.',
          ],
          [
            'Meanwhile, heavy industrial hubs in Angul, Jharsuguda, Kalinganagar, and Paradeep operate around the clock and hire thousands of Junior Engineers (JEs). Major employers such as Tata Steel, Vedanta, JSPL, NALCO, and Mahanadi Coalfields regularly recruit practical polytechnic graduates ahead of general science peers.',
          ],
        ],
        bullets: [
          [
            'Top Statewide Government Polytechnics: ',
            l('Government Polytechnic, Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            ' (~₹17.70K verified 3-year tuition, packages up to ₹4.75 LPA) and ',
            l('IGIT Sarang', '/colleges/igit-sarang/'),
            ' headline low-cost public engineering diplomas across Civil, Mechanical, Electrical, Electronics, and Computer Science.',
          ],
          [
            'Key Criteria Before Locking Choices: Verify NBA program accreditation, hands-on CNC and electrical machines laboratories, active 6-month industrial MoUs, and dedicated polytechnic job fairs. You can also filter capital-city options on ',
            l('Top Diploma Colleges in Bhubaneswar', '/top-diploma-colleges-in-bhubaneswar/'),
            ' or browse ',
            l('Odisha Polytechnic Campuses', '/polytechnic-colleges-in-odisha/'),
            '.',
          ],
        ],
      },
      {
        heading: 'Which Diploma Engineering branches, fee slabs, and recruiters offer the best ROI?',
        paragraphs: [
          [
            'Branch demand in Odisha depends heavily on regional plant hiring and Bhubaneswar IT expansion. Specifically, Mechanical, Electrical, and Mining diplomas command strong core-sector demand, whereas Computer Science suits urban IT support roles.',
          ],
        ],
        table: {
          headers: ['Diploma Branch / Track', 'Primary Odisha Recruiters', 'Fee Benchmark (3 Yrs)', 'Starter Junior Engineer ROI'],
          rows: [
            [
              ['Mechanical & Electrical'],
              ['Tata Steel, JSPL, Vedanta, L&T, OPTCL contractors'],
              ['Govt ~₹17.7K · Pvt ₹79.5K–₹2.13L'],
              ['₹2.5L–₹4.5L/yr private; eligible for SSC JE & RRB JE'],
            ],
            [
              ['Mining & Metallurgical'],
              ['Mahanadi Coalfields (MCL), NALCO, SAIL steel plants'],
              ['Govt state quota subsidized slabs'],
              ['High PSU & mineral-belt absorption across Angul–Rourkela'],
            ],
            [
              ['Computer Science & IT'],
              ['TCS, Tech Mahindra, Bhubaneswar InfoCity support teams'],
              ['Govt ~₹17.7K · Pvt ₹79.5K–₹2.03L'],
              ['Software testing, network admin, or OJEE B.Tech Lateral Entry'],
            ],
          ],
        },
      },
      {
        heading: 'How does SAMS Odisha Diploma admission work after DET discontinuation?',
        paragraphs: [
          [
            'Odisha discontinued the standalone Diploma Entrance Test (DET) for regular 1st-year engineering admissions. Instead, DTE&T Odisha runs centralized, transparent merit seat allotment on skill.samsodisha.gov.in strictly from Class 10 board percentages.',
          ],
          [
            'First, Class 10 (BSE HSC, CBSE, or ICSE) students need 35% aggregate marks including Math, Science, and English, with no upper age limit. Next, +2 Science and ITI graduates apply for 2nd-year Lateral Entry on SAMS, while passing diploma holders unlock direct 2nd-year B.Tech seats through ',
            l('OJEE 2027 Lateral Entry', '/exams/ojee-2027/'),
            ' and ',
            l('OJEE Counselling Odisha', '/ojee-counselling-odisha/'),
            '.',
          ],
        ],
        bullets: [
          [
            'Tuition Waivers & Financial Aid: Eligible families reduce private diploma costs (`EAST ~₹79.50K`, `GITAM BBSR ~₹79.50K`, `Trident ~₹90K`, `GIET ~₹1.20L`, `Centurion ~₹2.13L`) through Post-Matric and Nirman Shramik scholarships on the ',
            l('OSSP Odisha Scholarship Portal', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
          [
            'Public-Sector Exam Eligibility: Three-year SCTE&VT diploma holders directly qualify for SSC Junior Engineer (JE), RRB JE Railways, Odisha PWD, and OPTCL technical recruitments.',
          ],
        ],
      },
    ],
  },

  'engineering-colleges-in-bhubaneswar': {
    key: 'engineering-colleges-in-bhubaneswar',
    title: 'Top 10 Engineering Colleges in Bhubaneswar (2026-27): Placements, Fees & NIRF Guide',
    sections: [
      {
        heading: 'Why Bhubaneswar leads Eastern India as a B.Tech and M.Tech hub',
        paragraphs: [
          [
            'Bhubaneswar has grown into Eastern India’s premier engineering and IT corridor, anchoring campus recruitment from TCS, Infosys, Wipro, Tech Mahindra, Microsoft, and Deloitte. Consequently, the top 10 engineering colleges in Bhubaneswar convert Infocity and Info Valley tech proximity directly into Pre-Placement Offers (PPOs) and core R&D careers.',
          ],
          [
            'However, smart applicants bypass marketing brochures and weigh verified median salaries, NIRF 2025 rankings, NAAC grades, and total multi-year tuition together. For dedicated IT branch benchmarks, also inspect our ',
            l('Best CSE Colleges in Bhubaneswar Salary Report', '/top-cse-colleges-in-bhubaneswar/'),
            ' and ',
            l('Top M.Tech Colleges in Odisha Guide', '/top-mtech-colleges-in-odisha/'),
            '.',
          ],
        ],
      },
      {
        heading: 'Top 10 Engineering Colleges in Bhubaneswar (2026-27 Verified Benchmarks)',
        paragraphs: [
          [
            'Specifically, this table compares central Institutes of National Importance, State Government universities, NIRF-ranked deemed universities, and high-ROI BPUT autonomous campuses located across Bhubaneswar:',
          ],
        ],
        table: {
          headers: ['Rank & Institute', 'Type & Rank', 'Entrance Route', 'B.Tech Fees (Ref)', 'Verified Placement Benchmark'],
          rows: [
            [
              ['#1 ', l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/')],
              ['Govt INI · NIRF Engg #39'],
              [l('JEE Advanced 2027', '/exams/jee-advanced-2027/')],
              ['₹8.00L–₹11.30L'],
              ['Median ₹14.0L · Avg ₹18.9L–19.4L'],
            ],
            [
              ['#2 ', l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/')],
              ['State Govt PPP Univ'],
              [l('JEE Main 2027', '/exams/jee-main-2027/')],
              ['~₹13.04L'],
              ['Median ₹7.8L · Avg ₹8.50L'],
            ],
            [
              ['#3 ', l('OUTR Bhubaneswar (CET)', '/colleges/outr-bhubaneswar/')],
              ['State Govt · NAAC A'],
              ['JEE Main / ', l('OJEE', '/exams/ojee-2027/')],
              ['₹3.21L (Govt ref)'],
              ['Avg ₹6.7L–7.0L (Top Govt ROI)'],
            ],
            [
              ['#4 ', l('SOA University (ITER)', '/colleges/soa-university-bhubaneswar/')],
              ['Deemed · NIRF #22 · A++'],
              [l('SAAT 2027', '/exams/saat-2027/'), ' / JEE Main'],
              ['₹9.40L–₹12.60L tuition'],
              ['Median ₹5.7L · Avg ₹5.75L–6.75L'],
            ],
            [
              ['#5 ', l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/')],
              ['Deemed · NIRF #36 · A++'],
              [l('KIITEE 2027', '/exams/kiitee-2027/'), ' / JEE Main'],
              ['₹14.0L–₹18.51L'],
              ['Avg ₹8.5L · Median ₹6.5L–9.0L'],
            ],
            [
              ['#6 ', l('C.V. Raman Global University', '/colleges/cv-raman-global/')],
              ['Private Univ · NIRF #95'],
              ['CGET / JEE Main / OJEE'],
              ['₹7.0L–₹12.29L'],
              ['Avg ₹4.5L–6.5L'],
            ],
            [
              ['#7 ', l('Silicon University', '/colleges/silicon-university-bhubaneswar/')],
              ['Private Univ · NIRF 201–300'],
              ['JEE Main / OJEE'],
              ['~₹9.81L'],
              ['Median ₹4.0L–4.5L · Avg ₹5.0L–7.0L'],
            ],
            [
              ['#8 ', l('Trident Academy of Technology', '/colleges/trident-academy/')],
              ['Private BPUT · NAAC B+'],
              ['OJEE / JEE Main'],
              ['~₹3.40L–₹4.00L'],
              ['Median ₹4.50L (NIRF 2025 UG)'],
            ],
            [
              ['#9 ', l('GITA Autonomous College', '/colleges/gita-autonomous/')],
              ['Private Autonomous'],
              ['OJEE / JEE Main'],
              ['~₹3.24L–₹3.60L'],
              ['Structured BPUT/IT drive ROI'],
            ],
            [
              ['#10 ', l('GIFT Autonomous College', '/colleges/gift-autonomous/')],
              ['Private Autonomous'],
              ['OJEE / JEE Main'],
              ['~₹3.00L–₹3.60L'],
              ['Affordable B.Tech & TFW seats'],
            ],
          ],
        },
      },
      {
        heading: 'How to avoid admission myths and prepare for Day-Zero recruiters',
        paragraphs: [
          [
            'Many engineering aspirants hurt their career ROI by believing common counselling myths. For instance, autonomous status alone never guarantees stronger coding outcomes than disciplined BPUT-affiliated colleges such as ',
            l('Trident Academy', '/colleges/trident-academy/'),
            '.',
          ],
          [
            'Furthermore, never judge an institute solely by one advertised highest international package. Instead, check median CTC, batch placement ratio, and Day-Zero readiness in DSA, Cloud Computing (AWS/Azure), Full-Stack React/Node.js, and AI/ML tracks via ',
            l('OJEE Counselling & Cutoffs', '/ojee-counselling-odisha/'),
            ' and ',
            l('Odisha B.Tech Cutoffs', '/odisha-btech-cutoff-jee-main/'),
            '.',
          ],
        ],
        bullets: [
          [
            'Entrance Pathways Explained: JEE Main All-India/State quotas and JoSAA control IIT, IIIT, and NIT Rourkela seats, while ',
            l('OJEE Counselling', '/ojee-counselling-odisha/'),
            ' allots state-quota seats in OUTR and affiliated Bhubaneswar BPUT/autonomous institutes.',
          ],
          [
            'M.Tech & Scholarship Boosts: Postgraduates access ₹12,400/month AICTE GATE stipends at IIT, IIIT, and OUTR, whereas UG families cut net costs via OJEE TFW and ',
            l('OSSP Odisha Scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
    ],
    faqs: [
      {
        question: 'Which is the No. 1 engineering college in Bhubaneswar?',
        answer:
          'IIT Bhubaneswar ranks as the clear #1 engineering institute in Bhubaneswar (NIRF 2025 Engineering #39), offering central INI research facilities and verified ₹14.0 LPA median (₹18.9L–₹19.4L average) campus packages.',
      },
      {
        question: 'What is the average placement package in Bhubaneswar engineering colleges?',
        answer:
          'Verified averages range from ₹5.75L–₹8.5L at leading deemed universities like SOA (ITER) and KIIT, ₹6.7L–₹8.5L at state institutions like OUTR and IIIT Bhubaneswar, and ₹18.9L–₹19.4L overall at IIT Bhubaneswar.',
      },
      {
        question: 'Do private engineering colleges in Bhubaneswar accept JEE Main?',
        answer:
          'Yes. Top private universities and autonomous colleges—including KIIT, SOA (ITER), C.V. Raman Global University, Silicon University, Trident Academy, GITA, and GIFT—fill designated B.Tech seats directly from JEE Main ranks.',
      },
      {
        question: 'Which is better for CSE: ITER (SOA University) or KIIT Bhubaneswar?',
        answer:
          'Both hold NIRF Top 40 Engineering ranks (#22 and #36). KIIT attracts higher peak corporate volume and ₹8.5L average B.Tech offers, whereas ITER (SOA) provides lower baseline tuition slabs with consistent IT/core recruitment.',
      },
      {
        question: 'Is OJEE mandatory for B.Tech admission in Odisha?',
        answer:
          'No—OJEE is not mandatory for 1st-year B.Tech if you hold a valid JEE Main score. However, you must register in centralized OJEE counselling on ojee.nic.in to claim Odisha state-quota seats in OUTR, state colleges, and affiliated private institutes.',
      },
      {
        question: 'Which college records the highest placement package in Bhubaneswar?',
        answer:
          'IIT Bhubaneswar leads with verified domestic packages reaching ₹74.3 LPA. Among private deemed universities, KIIT reports peak offers of ₹44L–₹53L+ and SOA ITER up to ₹43L–₹46L.',
      },
    ],
  },

  'btech-colleges-in-bhubaneswar': {
    key: 'btech-colleges-in-bhubaneswar',
    title: 'B.Tech Colleges in Bhubaneswar 2026-27: Fee ROI, Specializations & JoSAA/OJEE Guide',
    sections: [
      {
        heading: 'How do 4-year B.Tech fee tiers compare across Bhubaneswar campuses?',
        paragraphs: [
          [
            'Bhubaneswar lets B.Tech applicants choose across three distinct tuition bands—subsidized State Government universities, affordable BPUT autonomous/private colleges, and NIRF-ranked deemed campuses. As a result, comparing net 4-year fees against verified median salaries protects families from over-borrowing.',
          ],
          [
            'First, review ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (~₹3.21L regular State Govt fees vs ~₹6.7L–₹7.0L average salary) for top ROI. Next, compare affordable private options like ',
            l('Trident Academy', '/colleges/trident-academy/'),
            ' (~₹3.40L–₹4.00L total) and ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ' (~₹9.81L) against full university guides on ',
            l('KIIT vs SOA University', '/compare/kiit-vs-soa-university/'),
            '.',
          ],
        ],
      },
      {
        heading: 'Which B.Tech specializations deliver strong Infocity PPO conversions?',
        paragraphs: [
          [
            'Standard Computer Science now branches into high-growth tracks including Artificial Intelligence & Machine Learning (AI/ML), Data Science, Cybersecurity, and Cloud Engineering. Moreover, Infocity and Info Valley tech parks allow 7th-semester Bhubaneswar undergraduates to complete live internships that convert into Pre-Placement Offers (PPOs).',
          ],
        ],
        bullets: [
          [
            'Software & AI Branch Deep Dive: Inspect verified CSE-specific salary averages, hiring sectors, and peak domestic CTC on our ',
            l('Best CSE Colleges in Bhubaneswar Report', '/top-cse-colleges-in-bhubaneswar/'),
            '.',
          ],
          [
            'Broader Engineering & PG Pathways: View all city rankings on ',
            l('Top 10 Engineering Colleges in Bhubaneswar', '/engineering/bhubaneswar/'),
            ' or check postgraduate GATE routes via ',
            l('M.Tech Colleges in Bhubaneswar', '/mtech/bhubaneswar/'),
            '.',
          ],
          [
            'State Quotas & Tuition Waivers: Claim 5% TFW zero-tuition seats through ',
            l('OJEE Counselling', '/ojee-counselling-odisha/'),
            ' and stack annual aid via ',
            l('OSSP Odisha Scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Bhubaneswar B.Tech colleges offer the best low-fee ROI?',
        answer:
          'OUTR Bhubaneswar (Ghatikia) delivers top public ROI (~₹3.21L regular tuition vs ₹6.7L–₹7.0L average CTC), while Trident Academy (~₹3.40L–₹4.00L), GITA, and GIFT lead affordable private options.',
      },
      {
        question: 'Can OJEE rank holders enter Silicon University, OUTR, and Trident B.Tech seats?',
        answer:
          'First-year B.Tech seats allocate through JEE Main inside OJEE centralized counselling on ojee.nic.in, whereas Diploma holders write OJEE directly for 2nd-year B.Tech Lateral Entry into OUTR, Silicon, CGU, and Trident.',
      },
    ],
  },

  'mtech-colleges-in-bhubaneswar': {
    key: 'mtech-colleges-in-bhubaneswar',
    title: 'M.Tech Colleges in Bhubaneswar 2026-27: GATE Stipend ROI, COAP & OJEE PGAT Guide',
    sections: [
      {
        heading: 'Which Bhubaneswar M.Tech colleges offer funded GATE research vs private seats?',
        paragraphs: [
          [
            'Bhubaneswar concentrates Odisha’s premier M.Tech specializations across VLSI & Embedded Systems, Power Systems, AI & Data Science, and Structural Engineering. Crucially, full-time GATE-qualified scholars receive the ₹12,400/month MoE/AICTE teaching assistantship (~₹2.97L over 24 months), offsetting most public tuition fees.',
          ],
        ],
        bullets: [
          [
            'Public M.Tech Research Campuses: ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (~₹2.19L via GATE COAP), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (~₹1.70L via GATE/OJEE PGAT), ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ' (~₹5.71L), ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ', and ',
            l('OUAT Bhubaneswar', '/colleges/ouat-bhubaneswar/'),
            '.',
          ],
          [
            'Deemed & Private M.Tech Options: ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ' (~₹3.11L), ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ' (~₹5.63L), ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ' (~₹6.55L), ',
            l('Trident Academy', '/colleges/trident-academy/'),
            ', and GEC/GIFT Autonomous accept GATE scores first, followed by ',
            l('OJEE PGAT 2027', '/exams/ojee-2027/'),
            ' and ',
            l('GATE 2027 Cutoffs', '/exams/gate-2027/'),
            '. Compare statewide campuses on ',
            l('Top M.Tech Colleges in Odisha', '/top-mtech-colleges-in-odisha/'),
            '.',
          ],
        ],
      },
    ],
  },

  'top-cse-colleges-in-bhubaneswar': {
    key: 'top-cse-colleges-in-bhubaneswar',
    title: 'Best CSE Colleges in Bhubaneswar (2026-27): Placement Report, Median Salaries & Cutoffs',
    sections: [
      {
        heading: 'Why Bhubaneswar’s Infocity corridor drives record CSE placement offers',
        paragraphs: [
          [
            'Bhubaneswar—widely recognized as the Silicon Valley of the East—continues expanding campus hiring as TCS, Infosys, Wipro, Accenture, and Deloitte scale engineering centers in Infocity and Info Valley. Consequently, students graduating from the best CSE colleges in Bhubaneswar access high-value software, AI/ML, cloud, and FinTech roles without leaving Eastern India.',
          ],
          [
            'Moreover, top recruiters now prioritize product-based engineering and specialized tech stacks over generic mass hiring. Therefore, active GitHub repositories, MERN full-stack builds, Data Engineering projects, and semester-long Infocity internships have pushed Pre-Placement Offers (PPOs) sharply upward.',
          ],
        ],
      },
      {
        heading: 'Verified CSE Campus Placement & Fee Benchmarks in Bhubaneswar (2026-27)',
        paragraphs: [
          [
            'Specifically, this verified comparison tracks median/average compensation and total B.Tech tuition across public INIs, state tech universities, deemed campuses, and BPUT colleges in Bhubaneswar:',
          ],
        ],
        table: {
          headers: ['Bhubaneswar CSE Campus', 'NIRF / NAAC', 'B.Tech Fees (Ref)', 'Verified Salary Benchmark', 'Admission Exam'],
          rows: [
            [
              [l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/')],
              ['NIRF Engg #39'],
              ['₹8.00L–₹11.30L'],
              ['Highest ₹74.3L · Median ₹14.0L · Avg ₹18.9L–19.4L'],
              ['JEE Advanced'],
            ],
            [
              [l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/')],
              ['NIRF 201–300'],
              ['~₹13.04L'],
              ['Median ₹7.8L · Avg ₹8.50L'],
              ['JEE Main (JoSAA/Odisha)'],
            ],
            [
              [l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/')],
              ['NAAC Grade A'],
              ['₹3.21L (Govt ref)'],
              ['Avg ₹6.7L–7.0L (Top Govt ROI)'],
              ['JEE Main / OJEE'],
            ],
            [
              [l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/')],
              ['NIRF #36 · A++'],
              ['₹14.0L–₹18.51L'],
              ['Highest ₹44L–53L+ · Avg ₹8.5L · Median ₹6.5L–9.0L'],
              ['KIITEE / JEE Main'],
            ],
            [
              [l('SOA University (ITER)', '/colleges/soa-university-bhubaneswar/')],
              ['NIRF #22 · A++'],
              ['₹9.40L–₹12.60L'],
              ['Highest ₹43L–46L · Median ₹5.7L · Avg ₹5.75L–6.75L'],
              ['SAAT / JEE Main'],
            ],
            [
              [l('C.V. Raman Global University', '/colleges/cv-raman-global/')],
              ['NIRF Engg #95'],
              ['₹7.0L–₹12.29L'],
              ['Avg ₹4.5L–6.5L'],
              ['CGET / JEE Main / OJEE'],
            ],
            [
              [l('Silicon University', '/colleges/silicon-university-bhubaneswar/')],
              ['NIRF 201–300'],
              ['~₹9.81L'],
              ['Median ₹4.0L–4.5L · Avg ₹5.0L–7.0L'],
              ['JEE Main / OJEE'],
            ],
            [
              [l('Trident Academy of Technology', '/colleges/trident-academy/')],
              ['NAAC B+ · 6 NBA'],
              ['~₹3.40L–₹4.00L'],
              ['Median ₹4.50L (NIRF 2025 UG)'],
              ['OJEE / JEE Main'],
            ],
          ],
        },
      },
      {
        heading: 'Top Recruiting Sectors, 2027 Tech Trends & CSE Admission Strategy',
        paragraphs: [
          [
            'Recruiters across Bhubaneswar’s leading CSE departments absorb talent through three distinct hiring tracks. First, product giants such as Microsoft, Amazon, and SAP select competitive programmers from top coding clubs; second, FinTech banks hire for secure backend engineering; third, Deloitte, PwC, and EY hire Tech Consultants directly on campus.',
          ],
          [
            'To secure top CSE seats, lock competitive percentiles in ',
            l('JEE Main 2027', '/exams/jee-main-2027/'),
            ' or ',
            l('OJEE 2027', '/exams/ojee-2027/'),
            ', alongside deemed tests like ',
            l('KIITEE 2027', '/exams/kiitee-2027/'),
            ' and ',
            l('SAAT 2027', '/exams/saat-2027/'),
            '. Next, explore full campus breakdowns on ',
            l('Top 10 Engineering Colleges in Bhubaneswar', '/engineering/bhubaneswar/'),
            ', ',
            l('B.Tech in Bhubaneswar', '/btech/bhubaneswar/'),
            ', and ',
            l('OSSP Odisha Scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
    ],
  },

  'mba-colleges-in-bhubaneswar': {
    key: 'mba-colleges-in-bhubaneswar',
    title: 'MBA Colleges in Bhubaneswar 2026-27: XIMB, IMI, KIIT, SOA & OJEE MBA Guide',
    sections: [
      {
        heading: 'Which are the top MBA colleges in Bhubaneswar by NIRF rank and entrance exam?',
        paragraphs: [
          [
            'Bhubaneswar is Odisha’s premier corporate management education hub, hosting NIRF-ranked national business schools alongside OJEE-participating university MBA departments. Students target the capital for corporate guest series, summer internship proximity across Eastern India, and direct ',
            l('MBA comparisons like XIMB vs IIM Sambalpur', '/compare/ximb-vs-iim-sambalpur/'),
            ' (compare statewide options on ',
            l('MBA Colleges in Odisha', '/mba-colleges-odisha/'),
            ').',
          ],
        ],
        bullets: [
          [
            'Tier-1 & National Entrance B-Schools (CAT / XAT / XGMT): ',
            l('XIM University / XIMB', '/colleges/xim-university-bhubaneswar/'),
            ' (NIRF 2025 Management #45) and ',
            l('IMI Bhubaneswar', '/colleges/imi-bhubaneswar/'),
            ' lead national-exam MBA admissions in Bhubaneswar.',
          ],
          [
            'University & OJEE MBA Campuses in Bhubaneswar: ',
            l('SOA University (IBCS)', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('KIIT School of Management', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('Utkal University (Vani Vihar)', '/colleges/utkal-university-bhubaneswar/'),
            ', ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('Birla Global University', '/colleges/birla-global-university/'),
            ', RCM, IMIS, and ASBM University accept OJEE / CAT / MAT / XAT scores.',
          ],
        ],
      },
      {
        heading: 'What is the MBA fee and ROI spectrum inside Bhubaneswar?',
        paragraphs: [
          [
            'MBA tuition inside Bhubaneswar spans ultra-low state university fees at Utkal University and OUTR up to national private B-school tuition at XIMB, IMI, and KSOM. Always pair verified 2-year total fees with median placement disclosures and check ',
            l('OSSP e-Medhabruti Technical/PG grants', '/ossp-odisha-scholarship-portal/'),
            ' plus ',
            l('National Scholarship Portal', '/national-scholarship-portal/'),
            ' schemes before finalizing your shortlist.',
          ],
        ],
      },
    ],
  },

  management: {
    key: 'management',
    title: 'Management Colleges in Odisha 2026-27: MBA, PGDM, BBA & MHA Guide',
    sections: [
      {
        heading: "Which management colleges in Odisha top NIRF 2025 rankings?",
        paragraphs: [
          [
            'Odisha’s management education portfolio extends from national-level IIM and premier B-schools to state university MBA departments and high-volume BBA/PGDM programs. Verified NIRF 2025 Management rankings are led by ',
            l('IIM Sambalpur (#34)', '/colleges/iim-sambalpur/'),
            ', ',
            l('XIM University / XIMB (#45)', '/colleges/xim-university-bhubaneswar/'),
            ', ',
            l('SOA University (#66)', '/colleges/soa-university-bhubaneswar/'),
            ', and ',
            l('KIIT School of Management (#68)', '/colleges/kiit-bhubaneswar/'),
            '.',
          ],
        ],
        bullets: [
          [
            'Autonomous & Private Management Leaders: ',
            l('IMI Bhubaneswar', '/colleges/imi-bhubaneswar/'),
            ' (NIRF #61 in 2024 PGDM cohort), ',
            l('Birla Global University', '/colleges/birla-global-university/'),
            ', RCM Bhubaneswar, IMIS Bhubaneswar, and ASBM University.',
          ],
          [
            'State Public Universities & Govt Colleges: ',
            l('Utkal University (Vani Vihar)', '/colleges/utkal-university-bhubaneswar/'),
            ', ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('Ravenshaw University', '/colleges/ravenshaw-university-cuttack/'),
            ', and ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ' (strictly State Government Autonomous for BBA/MBA tracks).',
          ],
        ],
      },
      {
        heading: "What is the total fee range and salary ROI across Odisha B-schools?",
        paragraphs: [
          [
            'Management tuition and packages across Odisha vary dramatically between public universities, mid-tier OJEE MBA colleges, and national PGDM/MBA institutes:',
          ],
        ],
        bullets: [
          [
            'Flagship Placement Tier: ',
            l('XIM University', '/colleges/xim-university-bhubaneswar/'),
            ' (~₹28.2L–₹28.4L fees, ₹18.25L–₹19.05L avg), ',
            l('IIM Sambalpur', '/colleges/iim-sambalpur/'),
            ' (~₹21.13L fees, ₹15.03L–₹15.65L avg), and ',
            l('IMI Bhubaneswar', '/colleges/imi-bhubaneswar/'),
            ' (~₹19.58L PGDM fees, ₹12.74L–₹14.35L avg) place across BFSI, consulting, IT product, and FMCG.',
          ],
          [
            'Affordable Public MBA & BBA Tier: ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (~₹98.02K regular MBA), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (~₹1.70L MBA), ',
            l('BJB Autonomous', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ' (~₹75.00K BBA), and ',
            l('Rajdhani College', '/colleges/rajdhani-college/'),
            ' (~₹90.00K BBA) offer minimal student debt.',
          ],
        ],
      },
      {
        heading: "How do CAT, XAT, XGMT, OJEE, and SAMS management admissions work?",
        paragraphs: [
          [
            'Admission routes split cleanly across national management aptitude tests, state counselling, and +2 merit portals:',
          ],
        ],
        bullets: [
          [
            'CAT, XAT, XGMT, CMAT & MAT: Accepted by IIM Sambalpur (CAT), XIMB (XAT/CAT/GMAT/XGMT), IMI, KIIT (KIITEE Management/CAT/MAT), and SOA; explore cutoffs on the ',
            l('XGMT, CAT & XAT Odisha Hub', '/exams/xgmt-cat-xat-odisha/'),
            '.',
          ],
          [
            'OJEE MBA Counselling & SAMS BBA/UG: State university MBA and BPUT-affiliated MBA seats fill through ',
            l('OJEE Counselling', '/ojee-counselling-odisha/'),
            ', while govt autonomous BBA/UG merit seats run through ',
            l('SAMS Odisha +3 Admissions', '/sams-odisha-plus-3-admission/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best management campuses and recruiters?",
        paragraphs: [
          [
            'Bhubaneswar concentrates most PGDM, BBA, and Hospital Administration (MHA) campuses, while Sambalpur hosts IIM Sambalpur and Sambalpur University, Cuttack hosts Ravenshaw University, and Berhampur serves regional commerce/management cohorts. Graduates enter consulting, corporate banking, HR analytics, healthcare administration, and Odisha’s industrial supply chains.',
          ],
        ],
      },
    ],
  },

  mba: {
    key: 'mba',
    title: 'Top MBA & PGDM Colleges in Odisha 2026-27: Fees, Packages & Cutoffs',
    sections: [
      {
        heading: "Which MBA and PGDM colleges in Odisha lead NIRF 2025 rankings?",
        paragraphs: [
          [
            'Two-year MBA and AICTE-approved PGDM programs in Odisha cater to both national CAT/XAT qualifiers and state-level OJEE/MAT aspirants across Finance, Marketing, Human Resources, Rural Management, Business Analytics, and Operations. ',
            l('IIM Sambalpur', '/colleges/iim-sambalpur/'),
            ' ranks NIRF 2025 Management #34 and ',
            l('XIM University (XIMB)', '/colleges/xim-university-bhubaneswar/'),
            ' ranks NIRF 2025 Management #45.',
          ],
        ],
        bullets: [
          [
            'Private & Autonomous PGDM Campuses: ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ' (NIRF 2025 Management #66), ',
            l('KIIT School of Management', '/colleges/kiit-bhubaneswar/'),
            ' (NIRF 2025 Management #68), ',
            l('IMI Bhubaneswar', '/colleges/imi-bhubaneswar/'),
            ', Birla Global University, RCM, IMIS, and ASBM.',
          ],
          [
            'Low-Fee Government MBA Universities: ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (NAAC Grade A+), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('Ravenshaw University', '/colleges/ravenshaw-university-cuttack/'),
            ', Sambalpur University, Berhampur University, and GM University.',
          ],
        ],
      },
      {
        heading: "What is the total MBA fee and median package at top Odisha B-schools?",
        paragraphs: [
          [
            'B-school ROI in Odisha lets candidates choose between high-CTC national recruiters and debt-free public university degrees:',
          ],
        ],
        bullets: [
          [
            'Premier Package Tier: ',
            l('XIM University', '/colleges/xim-university-bhubaneswar/'),
            ' (~₹28.2L–₹28.4L total fee, ₹18.25L–₹19.05L average CTC), ',
            l('IIM Sambalpur', '/colleges/iim-sambalpur/'),
            ' (~₹21.13L fee, ₹15.03L–₹15.65L avg CTC), and ',
            l('IMI Bhubaneswar', '/colleges/imi-bhubaneswar/'),
            ' (~₹19.58L fee, ₹12.74L–₹14.35L avg CTC).',
          ],
          [
            'Value & State Govt MBA Tier: ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (~₹98.02K regular MBA) and ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (~₹1.70L MBA) sit well under ₹2 Lakh total fee, while OJEE private MBA colleges typically fall in the ₹1.5L–₹4.5L band.',
          ],
        ],
      },
      {
        heading: "How do CAT, XAT, XGMT, and OJEE MBA cutoffs work in Odisha?",
        paragraphs: [
          [
            'MBA/PGDM shortlisting combines national percentile cutoffs, GD/PI performance, and centralized OJEE seat allotment:',
          ],
        ],
        bullets: [
          [
            'CAT, XAT & XGMT Pathways: ',
            l('IIM Sambalpur', '/colleges/iim-sambalpur/'),
            ' shortlists via CAP/CAT percentiles; ',
            l('XIMB', '/colleges/xim-university-bhubaneswar/'),
            ' accepts XAT, CAT, GMAT, and XGMT (with Odisha domicile reservation on select seats). Compare percentiles on the ',
            l('XGMT, CAT & XAT Hub', '/exams/xgmt-cat-xat-odisha/'),
            '.',
          ],
          [
            'OJEE MBA Counselling: Required for state university MBA departments and BPUT-affiliated private colleges; estimate seat chances with our ',
            l('OJEE Rank & College Predictor', '/tools/ojee-rank-college-predictor/'),
            ' and calculate net cost after ',
            l('OSSP Scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities drive MBA corporate hiring and career growth?",
        paragraphs: [
          [
            'Bhubaneswar and Sambalpur anchor Odisha’s MBA recruitment calendar, supplemented by Cuttack and Rourkela. Leading recruiters span Deloitte, ICICI, HDFC, Axis Bank, EY, Infosys Consulting, Vedanta, and Tata Group companies.',
          ],
        ],
      },
    ],
  },

  bba: {
    key: 'bba',
    title: 'Top BBA Colleges in Odisha 2026-27: SAMS Cutoff, Fees & Career Guide',
    sections: [
      {
        heading: "Which BBA colleges in Odisha top merit and autonomous rankings?",
        paragraphs: [
          [
            'Three-year and NEP four-year Honours BBA programmes in Odisha combine foundational business accounting, marketing, operations, and analytics for +2 students from Commerce, Science, and Arts streams. Leading institutions balance reputed state government autonomous colleges with large private universities.',
          ],
        ],
        bullets: [
          [
            'Government Autonomous BBA Leaders: ',
            l('BJB Autonomous College, Bhubaneswar', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ' (NAAC Grade A), ',
            l('Rajdhani College, Bhubaneswar', '/colleges/rajdhani-college/'),
            ' (NAAC Grade A), ',
            l('Ravenshaw University, Cuttack', '/colleges/ravenshaw-university-cuttack/'),
            ', and Gangadhar Meher University, Sambalpur.',
          ],
          [
            'Private & Deemed BBA Universities: ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('XIM University', '/colleges/xim-university-bhubaneswar/'),
            ', ',
            l('Birla Global University', '/colleges/birla-global-university/'),
            ', Centurion University, and RCM Bhubaneswar.',
          ],
        ],
      },
      {
        heading: "What is the total 3-year BBA fee in Odisha government vs private colleges?",
        paragraphs: [
          [
            'BBA fee structures in Odisha make selecting between public self-financing seats and private university campuses straightforward:',
          ],
        ],
        bullets: [
          [
            'Low-Fee Government BBA: ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ' (~₹75.00K total) and ',
            l('Rajdhani College', '/colleges/rajdhani-college/'),
            ' (~₹90.00K total) enable strong undergraduate ROI before pursuing CAT/OJEE MBA.',
          ],
          [
            'Private & University BBA Tier: Private colleges such as Centurion (~₹4.53L), Birla Global University, ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ' (~₹10.35L), and ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ' (~₹11.37L) include global exchange or integrated placement cell tracks.',
          ],
        ],
      },
      {
        heading: "How are BBA seats filled through SAMS Odisha +3 and university tests?",
        paragraphs: [
          [
            'BBA admissions follow state +2 merit counselling in public colleges and institutional entrance/interview tests in universities:',
          ],
        ],
        bullets: [
          [
            'SAMS Odisha +3 E-Admission: Governs self-financing and regular BBA seats across BJB, Rajdhani, and state colleges strictly by Class 12 marks; track cutoffs in our ',
            l('SAMS Odisha +3 Admission Guide', '/sams-odisha-plus-3-admission/'),
            ' and ',
            l('SAMS Cutoff Checker', '/tools/sams-odisha-plus-3-cutoff-checker/'),
            '.',
          ],
          [
            'University Entrance & Scholarships: KIITEE, SAAT, XUCET, and BGU tests run separately. Eligible SC/ST/OBC and merit students can apply via ',
            l('OSSP', '/ossp-odisha-scholarship-portal/'),
            ' or ',
            l('NSP', '/national-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best BBA exposure and MBA progression?",
        paragraphs: [
          [
            'Bhubaneswar and Cuttack account for the majority of BBA seats, supported by Sambalpur and Berhampur. Graduates qualify for entry-level roles in retail banking, digital marketing, sales operations, and supply chains—or fast-track into CAT, XAT, and OJEE MBA cohorts.',
          ],
        ],
      },
    ],
  },

  mca: {
    key: 'mca',
    title: 'MCA Colleges in Odisha 2026-27: OJEE Rank Cutoffs, Fees & Placements',
    sections: [
      {
        heading: "Which MCA colleges in Odisha have the toughest OJEE cutoffs and rankings?",
        paragraphs: [
          [
            'Two-year Master of Computer Applications (MCA) programmes across Odisha remain one of the highest-demand IT career pathways for BCA, B.Sc Computer Science, and mathematics graduates. Government institutions hold the toughest cutoffs and highest placement consistency.',
          ],
        ],
        bullets: [
          [
            'Top Merit & Government MCA Campuses: ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (via NIMCET national quota), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (highest OJEE MCA cutoff, typically Rank 39–100), ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (regular & DDCE), ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ', IGIT Sarang, and BJB Autonomous College.',
          ],
          [
            'Leading Private & Deemed MCA Colleges: ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ', SOA University, CV Raman Global University, Trident Academy, GIFT, GITA, and Gandhi Engineering College (GEC).',
          ],
        ],
      },
      {
        heading: "What is the total MCA fee at OUTR, Utkal University, and private colleges?",
        paragraphs: [
          [
            'Government university MCA seats in Odisha offer exceptional software-career return on investment under ₹1 Lakh:',
          ],
        ],
        bullets: [
          [
            'Government MCA Benchmarks: ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (~₹50.00K regular / ₹73.00K DDCE) and ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (~₹85.22K total fee) deliver major IT placements at a fraction of private fees.',
          ],
          [
            'Private & Autonomous MCA Fees: Private colleges span ₹1.50L–₹2.23L (GEC, GIET Ghangapatna, Centurion) up to ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ' (~₹3.51L) and ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ' (~₹5.63L).',
          ],
        ],
      },
      {
        heading: "How do OJEE MCA, NIMCET, and Odisha CPET admissions work?",
        paragraphs: [
          [
            'Prospective MCA students apply across three distinct admission funnels in Odisha:',
          ],
        ],
        bullets: [
          [
            'OJEE MCA Centralized Counselling: Covers OUTR, VSSUT, IGIT, and all BPUT-affiliated private colleges; check closing rank patterns in our ',
            l('OJEE Counselling Guide', '/ojee-counselling-odisha/'),
            ' and test ranks in the ',
            l('OJEE Rank Predictor', '/tools/ojee-rank-college-predictor/'),
            '.',
          ],
          [
            'NIMCET, CPET & University Exams: NIT Rourkela admits exclusively through NIMCET; Utkal, Sambalpur, Berhampur, and FM Universities participate in Odisha CPET; KIIT and SOA admit through KIITEE and SAAT. Eligible students should also verify ',
            l('OSSP e-Medhabruti PG waivers', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha IT hubs recruit MCA graduates for software roles?",
        paragraphs: [
          [
            'Bhubaneswar’s Infocity and Chandaka IT corridors drive the bulk of MCA campus hiring (TCS, Infosys, Wipro, Accenture, Mindfire, Deloitte), alongside strong NIT Rourkela and Sambalpur-Burla tech cohorts specializing in Full-Stack Engineering, Cloud Computing, QA Automation, and Data Engineering.',
          ],
        ],
      },
    ],
  },

  bca: {
    key: 'bca',
    title: 'BCA Colleges in Odisha 2026-27: SAMS Merit, Fees & IT Career Guide',
    sections: [
      {
        heading: "Which BCA colleges in Odisha rank highest for IT and coding?",
        paragraphs: [
          [
            'Bachelor of Computer Applications (BCA) programmes in Odisha offer a direct 3-year or 4-year Honours software foundation covering Python, Java, C++, DBMS, Web Architecture, and Cloud basics for +2 students from any stream (with Mathematics/IT advantages).',
          ],
        ],
        bullets: [
          [
            'Government Autonomous & State Universities: ',
            l('Rajdhani College, Bhubaneswar', '/colleges/rajdhani-college/'),
            ' (NAAC Grade A), ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (Integrated 5-year BCA+MCA track), ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ', Gangadhar Meher University, and Ravenshaw University.',
          ],
          [
            'Deemed & Private BCA Universities: ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('SOA University', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ' (integrated options), ',
            l('C.V. Raman Global University', '/colleges/cv-raman-global/'),
            ', Birla Global University, Centurion University, RCM, and GEC Autonomous.',
          ],
        ],
      },
      {
        heading: "What is the total BCA fee in Odisha public autonomous vs private universities?",
        paragraphs: [
          [
            'Students can keep undergraduate software education highly affordable in public institutions or invest in integrated university campuses:',
          ],
        ],
        bullets: [
          [
            'Budget Public BCA & Integrated Tracks: ',
            l('Rajdhani College', '/colleges/rajdhani-college/'),
            ' (~₹90.00K total BCA fee) and ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' (~₹2.50L for the 5-year Integrated BCA+MCA) deliver unmatched public ROI.',
          ],
          [
            'Private & Deemed BCA Fees: Private colleges span ₹1.56L–₹4.70L (COEB, GIET Ghangapatna, GEC, Centurion, CGU, RCM) while deemed universities such as ',
            l('KIIT', '/colleges/kiit-bhubaneswar/'),
            ' (~₹8.07L) and ',
            l('SOA', '/colleges/soa-university-bhubaneswar/'),
            ' (~₹9.75L) provide large residential infrastructure.',
          ],
        ],
      },
      {
        heading: "How are BCA seats allotted through SAMS Odisha +3 and entrance portals?",
        paragraphs: [
          [
            'Admission to BCA seats across Odisha requires Class 12 pass marks (typically 45%–50% depending on institution):',
          ],
        ],
        bullets: [
          [
            'SAMS Odisha +3 Portal: Public autonomous and degree colleges allocate self-financing BCA seats strictly via Class 12 aggregate percentages on ',
            l('SAMS Odisha +3', '/sams-odisha-plus-3-admission/'),
            '; check cutoffs on our ',
            l('SAMS +3 Cutoff Checker', '/tools/sams-odisha-plus-3-cutoff-checker/'),
            '.',
          ],
          [
            'University Portals & Progression: KIITEE, SAAT, and university merit desks run separate admission windows; graduates frequently advance into MCA via ',
            l('OJEE', '/exams/ojee/'),
            ' while utilizing ',
            l('OSSP Odisha scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best BCA campuses and tech pathways?",
        paragraphs: [
          [
            'Bhubaneswar hosts the densest selection of BCA colleges, complemented by Cuttack, Sambalpur, and Berhampur. Graduates join entry-level software support, web development, system administration, and junior analyst roles or prepare for NIMCET, OJEE MCA, and CPET.',
          ],
        ],
      },
    ],
  },

  bsc: {
    key: 'bsc',
    title: 'B.Sc (+3 Science) Colleges in Odisha 2026-27: SAMS +3, NEST & Nursing Guide',
    sections: [
      {
        heading: "Which B.Sc and +3 Science colleges lead Odisha rankings in 2026-27?",
        paragraphs: [
          [
            'Odisha’s B.Sc ecosystem combines elite national pure-science and health-science institutes with historic +3 Honours degree colleges under SAMS Odisha. At the national tier stand ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ' (B.Sc Nursing & Allied Sciences), ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ' (DAE Integrated M.Sc), ',
            l('IISER Berhampur', '/colleges/iiser-berhampur/'),
            ' (BS-MS), ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (B.Sc + B.Ed ITEP), and ',
            l('RIE Bhubaneswar (NCERT)', '/colleges/rie-bhubaneswar/'),
            ' (NAAC Grade A+).',
          ],
        ],
        bullets: [
          [
            'Premier +3 Science & Autonomous Colleges: ',
            l('Ravenshaw University, Cuttack', '/colleges/ravenshaw-university-cuttack/'),
            ' (NAAC Grade A), ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ', ',
            l('Rama Devi Women’s University', '/colleges/rama-devi-university/'),
            ', ',
            l('Rajdhani College', '/colleges/rajdhani-college/'),
            ', Shailabala Women’s Autonomous College, Govt Autonomous College Rourkela, Bhadrak Autonomous, and MPC Autonomous.',
          ],
          [
            'Agriculture, Fisheries & University B.Sc: ',
            l('OUAT Bhubaneswar', '/colleges/ouat-bhubaneswar/'),
            ' (B.Sc Agriculture & Forestry), SOA University, Centurion University, and Sri Sri University.',
          ],
        ],
      },
      {
        heading: "What is the total B.Sc fee at AIIMS, NISER, and SAMS govt colleges?",
        paragraphs: [
          [
            'Public +3 Honours and national pure-science institutions deliver India’s lowest undergraduate science costs:',
          ],
        ],
        bullets: [
          [
            'Ultra-Affordable Govt & Research Tier: ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ' B.Sc courses range ~₹4.18K–₹42.88K, ',
            l('RIE Bhubaneswar', '/colleges/rie-bhubaneswar/'),
            ' is ~₹51.44K, ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ' charges ~₹1.50L (plus DISHA scholarships for qualifiers), and SAMS state autonomous colleges charge nominal annual government tuition.',
          ],
          [
            'Private & Allied Health B.Sc Fees: Private B.Sc Nursing, Biotechnology, and Agriculture degrees typically fall in the ₹1.8L–₹5.5L range across Bhubaneswar and Cuttack campuses.',
          ],
        ],
      },
      {
        heading: "How do SAMS Odisha +3, NEST, IAT, and AIIMS B.Sc admissions work?",
        paragraphs: [
          [
            'B.Sc admissions diverge based on honours vs research vs professional nursing/agriculture tracks:',
          ],
        ],
        bullets: [
          [
            'SAMS Odisha +3 E-Admission: Covers B.Sc Honours (Physics, Chemistry, Mathematics, Botany, Zoology, Computer Science, Geology, Statistics) across BJB, Rajdhani, Shailabala, and district govt degree colleges; track cutoffs in our ',
            l('SAMS +3 Admission Guide', '/sams-odisha-plus-3-admission/'),
            '.',
          ],
          [
            'National & Professional Science Tests: NEST (NISER), IAT (IISER Berhampur), NCET (IIT Bhubaneswar / RIE ITEP), OUAT Entrance, and ',
            l('OJEE / DMET Nursing portals', '/exams/ojee/'),
            ', backed by ',
            l('OSSP e-Medhabruti UG scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the strongest B.Sc research and honours scope?",
        paragraphs: [
          [
            'Bhubaneswar, Cuttack, Berhampur, Sambalpur, Rourkela, Balasore, and Baripada form dense +3 Science hubs. Graduates progress into IIT JAM, CPET M.Sc, UPSC/OPSC civil services, R&D labs, clinical nursing, agribusiness, and analytics.',
          ],
        ],
      },
    ],
  },

  msc: {
    key: 'msc',
    title: 'M.Sc Colleges in Odisha 2026-27: CPET, IIT JAM, NISER & Fees Guide',
    sections: [
      {
        heading: "Which M.Sc colleges and universities in Odisha top research rankings?",
        paragraphs: [
          [
            'Postgraduate M.Sc programmes in Odisha span pure sciences (Physics, Chemistry, Mathematics, Life Sciences, Biotechnology, Computer Science, Environmental Science) across national institutes and state public universities. National leaders include ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ', ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ', ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ', ',
            l('IISER Berhampur', '/colleges/iiser-berhampur/'),
            ', and ICT-IOC Bhubaneswar.',
          ],
        ],
        bullets: [
          [
            'Flagship State Universities & Autonomous Campuses: ',
            l('Utkal University, Bhubaneswar', '/colleges/utkal-university-bhubaneswar/'),
            ' (NAAC Grade A+), ',
            l('Ravenshaw University, Cuttack', '/colleges/ravenshaw-university-cuttack/'),
            ', ',
            l('Sambalpur University', '/colleges/sambalpur-university/'),
            ', ',
            l('Berhampur University', '/colleges/berhampur-university/'),
            ', Gangadhar Meher University, Rama Devi Women’s University, Fakir Mohan University, and ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            '.',
          ],
          [
            'Technical & Private University M.Sc Wings: ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' (Applied Sciences), OUAT, KIIT, SOA, and Centurion University.',
          ],
        ],
      },
      {
        heading: "What is the total M.Sc fee across Odisha state universities and INIs?",
        paragraphs: [
          [
            'Odisha’s public universities make postgraduate science degrees extraordinarily economical:',
          ],
        ],
        bullets: [
          [
            'State University M.Sc Fees: ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ' reports ~₹5.67K regular M.Sc fees (excluding specialized self-financing streams) and ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' ~₹75.22K total fees.',
          ],
          [
            'INI & Research Campus M.Sc Fees: ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ' (~₹1.26L), ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ' (~₹2.19L via IIT JAM), and ',
            l('ICT Bhubaneswar', '/colleges/ict-bhubaneswar/'),
            ' (~₹2.50L) provide lab-intensive research preparation with fellowship pipelines.',
          ],
        ],
      },
      {
        heading: "How do Odisha CPET, IIT JAM, and NEST M.Sc admissions work?",
        paragraphs: [
          [
            'Seat selection across Odisha’s postgraduate science departments follows three transparent merit mechanisms:',
          ],
        ],
        bullets: [
          [
            'Odisha CPET (Common PG Entrance Test): Centralized via ',
            l('SAMS Odisha', '/sams-odisha-plus-3-admission/'),
            ' (PG portal) for state universities and govt autonomous colleges (combining CPET entrance score + graduation career weightage).',
          ],
          [
            'IIT JAM, GATE, NEST & Institutional Tests: IIT Bhubaneswar and NIT Rourkela admit M.Sc students strictly through IIT JAM/CCMN; NISER via NEST/JAM. Apply for PG tuition aid through ',
            l('OSSP e-Medhabruti', '/ossp-odisha-scholarship-portal/'),
            ' or ',
            l('NSP Post-Matric / PG Scholarships', '/national-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer top M.Sc laboratories and doctoral scope?",
        paragraphs: [
          [
            'Bhubaneswar, Cuttack, Rourkela, Sambalpur, Berhampur, and Balasore host strong research laboratories. Postgraduates advance into CSIR-NET/GATE doctoral tracks, pharmaceutical R&D, Odisha SSB lectureships, data analytics, and environmental science.',
          ],
        ],
      },
    ],
  },

  science: {
    key: 'science',
    title: 'Science Colleges in Odisha 2026-27: B.Sc, M.Sc & Research Hubs Guide',
    sections: [
      {
        heading: "Which pure and applied science institutes in Odisha rank highest?",
        paragraphs: [
          [
            'From fundamental physics and chemical engineering research to clinical biology and agricultural biotechnology, Odisha hosts a remarkable cluster of national science institutes and heritage public universities. Key anchors include ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ', ',
            l('IISER Berhampur', '/colleges/iiser-berhampur/'),
            ', ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ', ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ', and ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            '.',
          ],
        ],
        bullets: [
          [
            'Heritage State Science Universities: ',
            l('Utkal University (Vani Vihar)', '/colleges/utkal-university-bhubaneswar/'),
            ' (NAAC Grade A+), ',
            l('Ravenshaw University, Cuttack', '/colleges/ravenshaw-university-cuttack/'),
            ', ',
            l('Rama Devi Women’s University', '/colleges/rama-devi-university/'),
            ', ',
            l('OUAT Bhubaneswar', '/colleges/ouat-bhubaneswar/'),
            ', and Gangadhar Meher University, Sambalpur.',
          ],
          [
            'Autonomous Science Colleges: ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ', ',
            l('Rajdhani College', '/colleges/rajdhani-college/'),
            ', ',
            l('Shailabala Women’s Autonomous', '/colleges/shailabala-womens-autonomous-college-cuttack/'),
            ', and Govt Autonomous College Rourkela.',
          ],
        ],
      },
      {
        heading: "What is the fee range and stipend support for Odisha science degrees?",
        paragraphs: [
          [
            'Odisha’s public science degrees stay among the lowest-cost higher education pathways in India:',
          ],
        ],
        bullets: [
          [
            'Public Honours & PG Science Range: State degree colleges under SAMS Odisha charge modest annual tuition (~₹5K–₹25K/year for regular honours), while ',
            l('RIE Bhubaneswar', '/colleges/rie-bhubaneswar/'),
            ' (~₹51.44K) and ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ' (~₹1.26L–₹1.50L) couple subsidized fees with national stipends.',
          ],
          [
            'Specialized & Private Science Tracks: ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ' Integrated M.Sc (~₹1.84L) and private biotechnology/forensic science wings (Centurion, KIIT, SOA) range between ₹2L and ₹6L.',
          ],
        ],
      },
      {
        heading: "How do SAMS +3, CPET, NEST, and IAT science admissions work?",
        paragraphs: [
          [
            'Entry channels depend on whether candidates pursue general +3 honours, integrated research, or postgraduate M.Sc specializations:',
          ],
        ],
        bullets: [
          [
            '+3 Honours (SAMS Odisha) & PG CPET: Undergraduate +3 Science merit lists and postgraduate CPET seat allocations run centrally via ',
            l('SAMS Odisha', '/sams-odisha-plus-3-admission/'),
            '.',
          ],
          [
            'National Research Exams: NEST (NISER), IISER Aptitude Test (IISER Berhampur), IIT JAM (IIT/NIT M.Sc), NCET (ITEP), and ',
            l('OSSP Odisha scholarships', '/ossp-odisha-scholarship-portal/'),
            ' support merit and socio-economic scholars.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities host top science research hubs and employers?",
        paragraphs: [
          [
            'Bhubaneswar and Cuttack house Odisha’s largest life-sciences and physical-sciences research parks (including IOP, IMMT, and ILS proximity), while Berhampur, Sambalpur, Rourkela, and Baripada support regional postgraduate cohorts heading into PhD fellowships, scientific officer cadres, pharma R&D, and STEM teaching.',
          ],
        ],
      },
    ],
  },

  autonomous: {
    key: 'autonomous',
    title: 'Autonomous Colleges in Odisha 2026-27: Govt & Technical Colleges Guide',
    sections: [
      {
        heading: "Which UGC autonomous colleges in Odisha lead academic rankings?",
        paragraphs: [
          [
            'UGC-granted Autonomous Colleges in Odisha enjoy academic flexibility to design updated industry syllabi, conduct timely semester exams, and publish results quickly while awarding degrees through affiliating state universities (such as Utkal University, Ravenshaw, Sambalpur University, Berhampur University, or BPUT). Odisha features both marquee State Government Autonomous degree colleges and top technical autonomous campuses.',
          ],
        ],
        bullets: [
          [
            'Premier State Government Autonomous Colleges: ',
            l('BJB Autonomous College, Bhubaneswar', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ' (NAAC Grade A), ',
            l('Rajdhani College, Bhubaneswar', '/colleges/rajdhani-college/'),
            ' (NAAC Grade A), ',
            l('Shailabala Women’s Autonomous College, Cuttack', '/colleges/shailabala-womens-autonomous-college-cuttack/'),
            ', ',
            l('Government Autonomous College, Rourkela', '/colleges/government-autonomous-college-rourkela/'),
            ', ',
            l('Bhadrak Autonomous College', '/colleges/bhadrak-autonomous/'),
            ', and ',
            l('MPC Autonomous College, Baripada', '/colleges/mpc-autonomous/'),
            '.',
          ],
          [
            'Technical & Engineering Autonomous Institutions: ',
            l('IGIT Sarang', '/colleges/igit-sarang/'),
            ' (Govt Autonomous), ',
            l('GEC Autonomous', '/colleges/gec-autonomous/'),
            ' (NAAC Grade A+), ',
            l('GIET Bhubaneswar', '/colleges/giet-bhubaneswar/'),
            ' (NAAC Grade A+), ',
            l('GITA Autonomous', '/colleges/gita-autonomous/'),
            ', ',
            l('GIFT Autonomous', '/colleges/gift-autonomous/'),
            ', and ',
            l('Trident Academy of Technology', '/colleges/trident-academy/'),
            '.',
          ],
        ],
      },
      {
        heading: "What are the total fees across Odisha govt and BPUT autonomous colleges?",
        paragraphs: [
          [
            'Autonomous status spans both ultra-low-fee public colleges and moderately priced BPUT technical institutions:',
          ],
        ],
        bullets: [
          [
            'State Govt Autonomous Arts, Science, Commerce & Self-Financing: Regular +3 honours courses carry low statutory govt fees, while self-financing BBA and BCA programmes at ',
            l('BJB Autonomous', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ' (~₹75.00K total) and ',
            l('Rajdhani College', '/colleges/rajdhani-college/'),
            ' (~₹90.00K total) keep tuition sharply below deemed universities.',
          ],
          [
            'Private Autonomous Engineering Colleges: Four-year B.Tech total fees across Trident, GEC, GIFT, and GITA range from ₹4.00L to ₹5.60L with structured campus placement training.',
          ],
        ],
      },
      {
        heading: "How do SAMS Odisha +3 and OJEE admissions work for autonomous campuses?",
        paragraphs: [
          [
            'Admissions follow strict statutory state counselling according to stream:',
          ],
        ],
        bullets: [
          [
            'SAMS Odisha +3 & CPET Portals: Government autonomous colleges admit +3 BA, B.Sc, B.Com, BBA, and BCA cohorts via ',
            l('SAMS Odisha +3 merit cutoffs', '/sams-odisha-plus-3-admission/'),
            ' and PG cohorts via CPET.',
          ],
          [
            'OJEE Counselling & Scholarships: Technical autonomous campuses participate in ',
            l('OJEE JEE Main/PGAT/MBA/MCA allotment', '/ojee-counselling-odisha/'),
            ' and support ',
            l('OSSP Post-Matric and e-Medhabruti scholarships', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the strongest autonomous college ecosystems?",
        paragraphs: [
          [
            'Autonomous colleges distribute quality education across Bhubaneswar, Cuttack, Rourkela, Bhadrak, Baripada, Angul/Dhenkanal, and Koraput, ensuring timely graduation schedules for UPSC/OPSC aspirants, GATE/CAT test-takers, and campus IT recruiters.',
          ],
        ],
      },
    ],
  },

  universities: {
    key: 'universities',
    title: 'Universities in Odisha 2026-27: State Public, Central, Deemed & Private Guide',
    sections: [
      {
        heading: "Which public and private universities in Odisha top NIRF 2025 rankings?",
        paragraphs: [
          [
            'Odisha’s higher education architecture includes statutory state affiliating universities, unitary public universities, central/INI institutions, and UGC-recognised private and deemed universities. Top NIRF 2025 University & Overall performers are ',
            l('SOA University (NIRF #15 University, #25 Overall)', '/colleges/soa-university-bhubaneswar/'),
            ' and ',
            l('KIIT Bhubaneswar (NIRF #17 University, #27 Overall)', '/colleges/kiit-bhubaneswar/'),
            ', alongside ',
            l('NIT Rourkela (#34 Overall)', '/colleges/nit-rourkela/'),
            ' and ',
            l('IIT Bhubaneswar (#80 Overall)', '/colleges/iit-bhubaneswar/'),
            '.',
          ],
        ],
        bullets: [
          [
            'Major State Public & Unitary Universities: ',
            l('Utkal University, Bhubaneswar', '/colleges/utkal-university-bhubaneswar/'),
            ' (NAAC A+), ',
            l('Ravenshaw University, Cuttack', '/colleges/ravenshaw-university-cuttack/'),
            ' (NAAC A), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ', ',
            l('BPUT Rourkela', '/colleges/bput-rourkela/'),
            ', ',
            l('OUAT Bhubaneswar', '/colleges/ouat-bhubaneswar/'),
            ', ',
            l('NLUO Cuttack', '/colleges/nluo-cuttack/'),
            ', Sambalpur University, Berhampur University, Rama Devi Women’s University, Fakir Mohan University, Gangadhar Meher University, and Madhusudan Law University.',
          ],
          [
            'Private & Deemed Universities: ',
            l('XIM University', '/colleges/xim-university-bhubaneswar/'),
            ', ',
            l('C.V. Raman Global University', '/colleges/cv-raman-global/'),
            ', ',
            l('Silicon University', '/colleges/silicon-university-bhubaneswar/'),
            ', Centurion University, GIET University Gunupur, NIST University, Birla Global University, DRIEMS University, and Sri Sri University.',
          ],
        ],
      },
      {
        heading: "What is the fee range across state public vs deemed universities in Odisha?",
        paragraphs: [
          [
            'Students choosing between public and private universities in Odisha evaluate two distinct value models:',
          ],
        ],
        bullets: [
          [
            'Public University Value Tier: Regular PG and honours degrees at Utkal, Ravenshaw, Sambalpur, Berhampur, and GM Universities typically cost under ₹10K–₹50K total, while public technical universities (OUTR, VSSUT) offer B.Tech around ₹3.2L with strong placement ROI.',
          ],
          [
            'Deemed & Private University Range: Multi-disciplinary campuses span ₹4L–₹19L across B.Tech, Law, MBA, BBA, and Health Sciences, often backed by corporate labs and centralized career cells.',
          ],
        ],
      },
      {
        heading: "How do SAMS, OJEE, JoSAA, and national tests govern university admissions?",
        paragraphs: [
          [
            'University admissions are coordinated through national tests, Odisha state portals, or university entrance batteries:',
          ],
        ],
        bullets: [
          [
            'State Portals: ',
            l('OJEE Counselling', '/ojee-counselling-odisha/'),
            ' covers BPUT/OUTR/VSSUT technical and PG programmes; ',
            l('SAMS Odisha CPET/+3', '/sams-odisha-plus-3-admission/'),
            ' handles general degree and PG departments at Utkal, Ravenshaw, Sambalpur, Berhampur, FMU, RDWU, and GMU.',
          ],
          [
            'National & University Exams: JoSAA (IIT/NIT), CLAT (NLUO), NEET (KIMS/SUM), CAT/XAT (IIM/XIMB), and KIITEE/SAAT. Verify scholarship eligibility on ',
            l('OSSP Odisha', '/ossp-odisha-scholarship-portal/'),
            ' and ',
            l('NSP', '/national-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities anchor the state university and research network?",
        paragraphs: [
          [
            'Bhubaneswar and Cuttack house Odisha’s densest university network, while Rourkela, Sambalpur, Berhampur, Balasore, and Gunupur anchor regional higher education and industry-linked talent across eastern India.',
          ],
        ],
      },
    ],
  },

  all: {
    key: 'all',
    title: 'Colleges in Odisha 2026-27: Complete Verified Directory & Admissions Guide',
    sections: [
      {
        heading: "Which colleges in Odisha rank highest across NIRF 2025 categories?",
        paragraphs: [
          [
            'Odisha hosts 79+ verified higher education institutions spanning national Institutes of National Importance, state public & unitary universities, government medical and autonomous colleges, and NIRF-ranked deemed and private campuses. National category leaders include ',
            l('NIT Rourkela (#13 Engg)', '/colleges/nit-rourkela/'),
            ', ',
            l('AIIMS Bhubaneswar (#14 Medical)', '/colleges/aiims-bhubaneswar/'),
            ', ',
            l('SOA University (#15 Univ / #22 Engg)', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('KIIT Bhubaneswar (#17 Univ / #36 Engg)', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('IIM Sambalpur (#34 Mgmt)', '/colleges/iim-sambalpur/'),
            ', ',
            l('IIT Bhubaneswar (#39 Engg)', '/colleges/iit-bhubaneswar/'),
            ', and ',
            l('XIM University (#45 Mgmt)', '/colleges/xim-university-bhubaneswar/'),
            '.',
          ],
        ],
        bullets: [
          [
            'Flagship Public Institutions: ',
            l('NISER Bhubaneswar', '/colleges/niser-bhubaneswar/'),
            ', ',
            l('IISER Berhampur', '/colleges/iiser-berhampur/'),
            ', ',
            l('SCB Medical College Cuttack', '/colleges/scb-medical-college-cuttack/'),
            ', ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ', ',
            l('IIIT Bhubaneswar', '/colleges/iiit-bhubaneswar/'),
            ', ',
            l('NLUO Cuttack', '/colleges/nluo-cuttack/'),
            ', and ',
            l('Government Polytechnic Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            '.',
          ],
        ],
      },
      {
        heading: "What is the total fee range across Odisha government vs private colleges?",
        paragraphs: [
          [
            'Comparing Government/INI costs against Private/Deemed fee slabs allows students to balance affordability with placement outcomes:',
          ],
        ],
        bullets: [
          [
            'High-ROI Govt Options: From ₹5,856 MBBS at ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ', ₹17.70K Diploma at ',
            l('Govt Polytechnic Bhubaneswar', '/colleges/government-polytechnic-bhubaneswar/'),
            ', and ₹50K–₹85K MCA at Utkal/OUTR to ₹3.21L B.Tech at ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            '.',
          ],
          [
            'Private & Deemed Range: Private autonomous colleges range ~₹1.5L–₹5.6L for UG/PG programs, while deemed universities span ₹4.5L–₹28.4L across Engineering, MBA, and Medical tracks.',
          ],
        ],
      },
      {
        heading: "How do JoSAA, OJEE, MCC NEET, and SAMS Odisha +3 admissions work?",
        paragraphs: [
          [
            'Every verified institution on this directory follows official central or state admission portals:',
          ],
        ],
        bullets: [
          [
            'Engineering, MBA & MCA: Managed via JoSAA/CSAB (IIT/NIT/IIIT) and ',
            l('OJEE Counselling', '/ojee-counselling-odisha/'),
            ' (State B.Tech, Lateral Entry, MBA, MCA, B.Pharm), plus CAT/XAT/XGMT and KIITEE/SAAT.',
          ],
          [
            'Medical, General +3 & Scholarships: NEET-UG runs through ',
            l('DMET / OJEE Medical Counselling', '/odisha-neet-ug-counselling/'),
            ', general BA/B.Sc/B.Com/BBA/PG seats run through ',
            l('SAMS Odisha +3 / CPET', '/sams-odisha-plus-3-admission/'),
            ', and tuition aid is consolidated under ',
            l('OSSP Odisha', '/ossp-odisha-scholarship-portal/'),
            ' and ',
            l('NSP', '/national-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities lead higher education and campus placements?",
        paragraphs: [
          [
            'Higher education hubs span Bhubaneswar, Cuttack, Rourkela, Sambalpur, Berhampur, Balasore, and Puri, feeding careers in software & IT, heavy metals & mining PSUs, clinical healthcare, legal practice, public administration, and academic research.',
          ],
        ],
      },
    ],
  },

  bpharm: {
    key: 'bpharm',
    title: 'B.Pharm & Pharmacy Colleges in Odisha 2026-27: PCI, OJEE & Fees Guide',
    sections: [
      {
        heading: "Which PCI-approved B.Pharm colleges in Odisha top university rankings?",
        paragraphs: [
          [
            'Four-year Bachelor of Pharmacy (B.Pharm) and D.Pharm programmes in Odisha are regulated by the Pharmacy Council of India (PCI) alongside state technical affiliation through BPUT Rourkela or university charters. Top university pharmacy schools pair clinical pharmacology labs with hospital tie-ups.',
          ],
        ],
        bullets: [
          [
            'University & Premier Pharmacy Campuses: ',
            l('SOA University (SPS), Bhubaneswar', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('UTKAL / Berhampur University Pharmacy', '/colleges/berhampur-university/'),
            ', ',
            l('Centurion University', '/colleges/centurion-university/'),
            ', ',
            l('DRIEMS University, Cuttack', '/colleges/driems-university-cuttack/'),
            ', ',
            l('Roland Institute of Pharmaceutical Sciences, Berhampur', '/colleges/roland-pharmacy-berhampur/'),
            ', ',
            l('CPS Mohuda, Ganjam', '/colleges/cps-mohuda-ganjam/'),
            ', and ',
            l('Hi-Tech College of Pharmacy, Bhubaneswar', '/colleges/hitech-pharmacy-bbsr/'),
            '.',
          ],
        ],
      },
      {
        heading: "What is the total 4-year B.Pharm fee in Odisha govt vs private campuses?",
        paragraphs: [
          [
            'Odisha’s public pharmacy programmes and legacy private trusts keep pharmaceutical degrees cost-effective:',
          ],
        ],
        bullets: [
          [
            'Public University Pharmacy: State university B.Pharm seats (such as Berhampur University) maintain economical statutory fee schedules compared with private deemed institutes.',
          ],
          [
            'Private & Deemed B.Pharm Fees: Established pharmacy institutes in Berhampur, Bhubaneswar, and Cuttack generally range around ₹2.4L–₹7.2L total 4-year tuition; eligible students can claim ',
            l('OSSP Post-Matric & e-Medhabruti support', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "How do OJEE Pharmacy and SAAT admissions work in Odisha?",
        paragraphs: [
          [
            'All PCI-approved B.Pharm and B.Pharm Lateral Entry seats in Odisha run through state counselling:',
          ],
        ],
        bullets: [
          [
            'OJEE Pharmacy Exam & Counselling: Candidates with +2 Science (PCB or PCM) take ',
            l('OJEE', '/exams/ojee/'),
            ' for B.Pharm and Lateral Entry allotment across state and private pharmacy colleges; inspect procedures in our ',
            l('OJEE Counselling Guide', '/ojee-counselling-odisha/'),
            '.',
          ],
          [
            'University Tests: Deemed universities such as SOA admit B.Pharm cohorts through SAAT alongside centralized counselling guidelines.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best B.Pharm and pharma industry scope?",
        paragraphs: [
          [
            'Berhampur (Mohuda/Ganjam), Bhubaneswar, and Cuttack lead pharmacy education in Odisha. Graduates progress into GPAT-qualified M.Pharm programmes, pharmaceutical QA/QC, pharmacovigilance, clinical trials, hospital pharmacy, and Drug Inspector examinations.',
          ],
        ],
      },
    ],
  },

  nursing: {
    key: 'nursing',
    title: 'B.Sc Nursing Colleges in Odisha 2026-27: INC, DMET & AIIMS Guide',
    sections: [
      {
        heading: "Which INC-approved B.Sc Nursing colleges in Odisha rank highest?",
        paragraphs: [
          [
            'Four-year B.Sc Nursing programmes in Odisha prepare registered nurses and clinical leaders under Indian Nursing Council (INC) and Odisha Nursing Council (ONC) norms. Leading clinical colleges integrate bedside training inside high-volume multi-specialty hospitals.',
          ],
        ],
        bullets: [
          [
            'Central & Deemed Medical-Attached Nursing Schools: ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ' (NIRF 2025 Medical #14), ',
            l('IMS & SUM Nursing (SOA)', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('KIMS / KINS Nursing (KIIT)', '/colleges/kiit-bhubaneswar/'),
            ', and ',
            l('SCB Medical College ecosystem, Cuttack', '/colleges/scb-medical-college-cuttack/'),
            '.',
          ],
          [
            'Dedicated Private Nursing Institutions: ',
            l('Vivekanand Institute of Nursing, Bhubaneswar', '/colleges/vivekanand-nursing-bbsr/'),
            ', DRIEMS Cuttack, Hi-Tech, and Centurion University allied health wings.',
          ],
        ],
      },
      {
        heading: "What is the total B.Sc Nursing fee at AIIMS, DMET, and private colleges?",
        paragraphs: [
          [
            'Government nursing colleges deliver ultra-low tuition alongside immediate hospital demand across India and abroad:',
          ],
        ],
        bullets: [
          [
            'Government Benchmark: ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ' B.Sc (Hons.) Nursing total fee stands at ₹4.18K–₹42.88K, while state govt nursing colleges under DMET Odisha charge nominal annual tuition.',
          ],
          [
            'Private Nursing Colleges: Annual INC-compliant private nursing tuition typically ranges ₹60K–₹1.4L per year, often eligible for ',
            l('OSSP Odisha scholarships', '/ossp-odisha-scholarship-portal/'),
            ' and ',
            l('NSP health-sector aid', '/national-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "How do AIIMS Nursing and DMET Odisha nursing counselling work?",
        paragraphs: [
          [
            'Nursing seat selection separates central AIIMS entrance tests from state DMET nursing counselling:',
          ],
        ],
        bullets: [
          [
            'AIIMS B.Sc Nursing Entrance: Exclusively admits female candidates for B.Sc (Hons.) Nursing at ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            '.',
          ],
          [
            'DMET Odisha Nursing Portal & NEET/State Merit: State govt and private nursing colleges allot seats via DMET Odisha centralized nursing counselling (+2 PCB aggregate/state test rules). Review allied schedules on ',
            l('Odisha Medical Counselling', '/odisha-neet-ug-counselling/'),
            '.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer strong clinical hospital exposure for nursing?",
        paragraphs: [
          [
            'Bhubaneswar, Cuttack, Berhampur, and Sambalpur host tertiary teaching hospitals hiring B.Sc Nursing graduates immediately into AIIMS NORCET Nursing Officer posts, state health services, ICU specialties, and M.Sc Nursing leadership.',
          ],
        ],
      },
    ],
  },

  law: {
    key: 'law',
    title: 'Law Colleges in Odisha 2026-27: NLUO CLAT, Madhusudan Law & 5-Year LLB Guide',
    sections: [
      {
        heading: "Which BCI-approved law colleges and NLUs in Odisha rank highest?",
        paragraphs: [
          [
            'Odisha is a prominent legal education hub in eastern India, anchored by a National Law University alongside dedicated state legal universities and deemed law schools approved by the Bar Council of India (BCI).',
          ],
        ],
        bullets: [
          [
            'Flagship Public & National Law Universities: ',
            l('National Law University Odisha (NLUO), Cuttack', '/colleges/nluo-cuttack/'),
            ' and ',
            l('Madhusudan Law University (MLU), Cuttack', '/colleges/madhusudan-law-university/'),
            ' (Odisha’s dedicated state public affiliating law university), plus university law centres at Utkal, Sambalpur, and Berhampur Universities.',
          ],
          [
            'Private & Deemed Law Schools: ',
            l('KIIT School of Law, Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('SOA National Institute of Law (SNIL)', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('XIM Law School', '/colleges/xim-university-bhubaneswar/'),
            ', and Birla Global University.',
          ],
        ],
      },
      {
        heading: "What is the total BA LLB and 3-year LLB fee in Odisha?",
        paragraphs: [
          [
            'Legal education costs depend closely on NLU vs state law university vs deemed campus tier:',
          ],
        ],
        bullets: [
          [
            'State Law Colleges & MLU: ',
            l('Madhusudan Law University', '/colleges/madhusudan-law-university/'),
            ' and state university 3-year/5-year LLB colleges offer modest government fees ideal for Odisha Judicial Services (OJS) and litigation aspirants.',
          ],
          [
            'NLUO & Deemed Law Universities: ',
            l('NLUO Cuttack', '/colleges/nluo-cuttack/'),
            ' (~₹11L–₹14L 5-year BA/BBA LLB) and private deemed law schools (~₹9L–₹18L) invest heavily in moot courts, corporate law clinics, and Tier-1 law firm placement cells, with aid via ',
            l('OSSP', '/ossp-odisha-scholarship-portal/'),
            ' and ',
            l('NSP', '/national-scholarship-portal/'),
            '.',
          ],
        ],
      },
      {
        heading: "How do CLAT, MLU, and private university law admissions work in Odisha?",
        paragraphs: [
          [
            'Law aspirants qualify through national, state university, or institutional tests:',
          ],
        ],
        bullets: [
          [
            'CLAT (Consortium of NLUs): Mandatory for 5-year BA LLB / BBA LLB and LLM admissions at ',
            l('NLUO Cuttack', '/colleges/nluo-cuttack/'),
            '.',
          ],
          [
            'State Law Entrances & Institutional Tests: MLU and affiliating govt law colleges conduct university-level entrance/merit admissions, while KIITEE, SAAT, and XIM routes govern private campuses.',
          ],
        ],
      },
      {
        heading: "Which Odisha cities offer the best litigation, judicial, and corporate law scope?",
        paragraphs: [
          [
            'Cuttack (seat of the Orissa High Court, NLUO, and Madhusudan Law University) and Bhubaneswar concentrate legal internships and judicial coaching, opening pathways into corporate M&A law firms, judicial magistrate cadres (OJS), PSU legal teams, and High Court advocacy.',
          ],
        ],
      },
    ],
  },

  'india-hub': {
    key: 'india-hub',
    title: 'All-India Verified Colleges Directory (2026-27): NIRF Rankings, Fees & Exams',
    sections: [
      {
        heading: 'How this All-India verified college index organizes statutory institutions',
        paragraphs: [
          [
            'Higher education institutions across India operate under distinct statutory regulators depending on discipline: AICTE for Engineering and Management diplomas/degrees, UGC for Universities and Autonomous Colleges, NMC for MBBS/MD medical campuses, BCI for Law schools, and PCI for Pharmacy colleges.',
          ],
          [
            'Each listed campus connects directly to primary admission counselling portals including ',
            l('JEE Main 2027 (JoSAA / CSAB)', '/exams/jee-main-2027/'),
            ', ',
            l('NEET UG 2027 (MCC)', '/exams/neet-ug-2027/'),
            ', ',
            l('CUET UG 2027', '/exams/cuet-ug-2027/'),
            ', and state counselling hubs such as Odisha OJEE and SAMS.',
          ],
        ],
      },
      {
        heading: 'How should families compare Government INIs, State Universities, and Deemed campuses?',
        paragraphs: [
          [
            'Central Institutes of National Importance (IITs, NITs, IIITs, AIIMS, IIMs, IISERs, NISER) offer heavily subsidized public tuition alongside peer-leading median CTC outcomes, while statutory state autonomous colleges provide low-fee UG degrees and top NAAC A+/A++ private/deemed universities supply modern multi-stream specialization infrastructure.',
          ],
        ],
      },
    ],
  },

  'odisha-state-overview': {
    key: 'odisha-state-overview',
    title: 'Odisha Higher Education & City-Wise College Ecosystem Guide (2026-27)',
    sections: [
      {
        heading: 'Which Odisha education belts anchor central, state, and private admissions?',
        paragraphs: [
          [
            'Odisha’s verified higher-education network spans central INIs and state universities clustered along key industrial and academic corridors: ',
            l('Bhubaneswar', '/colleges-bhubaneswar/'),
            ' (IIT Bhubaneswar, AIIMS, IIIT, XIM, OUTR, NISER, KIIT, SOA), ',
            l('Cuttack', '/colleges-cuttack/'),
            ' (SCB Medical, Ravenshaw, NLUO, Madhusudan Law), ',
            l('Rourkela', '/colleges-rourkela/'),
            ' (NIT Rourkela, IGH/Govt Autonomous), ',
            l('Sambalpur', '/colleges-sambalpur/'),
            ' (IIM Sambalpur, VSSUT Burla, VIMSAR), and ',
            l('Berhampur', '/colleges-berhampur/'),
            ' (IISER Berhampur, MKCG Medical, PMEC).',
          ],
        ],
      },
      {
        heading: 'How do Odisha counselling portals coordinate seats and state scholarships?',
        paragraphs: [
          [
            'Professional B.Tech, MBA, MCA, and B.Pharm seats allocate through ',
            l('OJEE Counselling', '/ojee-counselling-odisha/'),
            ' and JoSAA, +3 Degree Honours through ',
            l('SAMS Odisha +3', '/sams-odisha-plus-3-admission/'),
            ', and tuition aid via ',
            l('OSSP e-Medhabruti & Post-Matric', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
    ],
  },

  bcom: {
    key: 'bcom',
    title: 'B.Com (Hons) & Accounting Colleges in Odisha 2026-27: SAMS +3 Cutoffs & Fees',
    sections: [
      {
        heading: 'Which Odisha colleges top B.Com (Hons) Accounting & Finance cutoffs?',
        paragraphs: [
          [
            'Commerce aspirants seeking Chartered Accountancy (CA), Cost & Management Accountancy (CMA), Banking, or Corporate Finance target public autonomous universities and colleges through SAMS Odisha +3: ',
            l('Ravenshaw University, Cuttack', '/colleges/ravenshaw-university-cuttack/'),
            ', ',
            l('BJB Autonomous College, Bhubaneswar', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ', ',
            l('Rama Devi Women’s University', '/colleges/rama-devi-university/'),
            ', GM University Sambalpur, and Rajdhani College, alongside deemed universities like XIM and KIIT.',
          ],
        ],
      },
      {
        heading: 'What percentage secures B.Com (Hons) under SAMS Odisha +3 & what are the fees?',
        paragraphs: [
          [
            'Government autonomous colleges charge nominal ₹3,000–₹15,000/year tuition for aided B.Com Honours, requiring 80%–92%+ in +2 Commerce/Science/Arts during Round 1 at flagship campuses via ',
            l('SAMS Odisha +3', '/sams-odisha-plus-3-admission/'),
            '. Private universities offer specialized Fintech/CA-integrated B.Com tracks with dedicated ',
            l('OSSP scholarship eligibility', '/ossp-odisha-scholarship-portal/'),
            '.',
          ],
        ],
      },
    ],
  },

  ba: {
    key: 'ba',
    title: 'BA (Hons) & Humanities Colleges in Odisha 2026-27: Arts Cutoffs & UPSC/Civil Routes',
    sections: [
      {
        heading: 'Which Arts & Humanities colleges in Odisha lead Honours merit cutoffs?',
        paragraphs: [
          [
            'Odisha’s public autonomous colleges consistently attract 85%–94%+ Class 12 scores in BA Honours Political Science, Economics, History, Psychology, and English Literature. Leaders include ',
            l('Ravenshaw University', '/colleges/ravenshaw-university-cuttack/'),
            ', ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ', Shailabala Women’s Autonomous College, FM Autonomous Balasore, and KISS / Utkal affiliating colleges.',
          ],
        ],
      },
      {
        heading: 'How do BA graduates transition into UPSC/OPSC, Law, Policy & Economics careers?',
        paragraphs: [
          [
            'Annual public Honours fees stay under ₹5,000–₹18,000/year while giving students dedicated library resources for UPSC Civil Services, OPSC OAS, SSC CGL, CUET-PG, ',
            l('Law (NLUO / MLU)', '/law-colleges-in-odisha/'),
            ', and ',
            l('SAMS Odisha +3', '/sams-odisha-plus-3-admission/'),
            ' merit admissions.',
          ],
        ],
      },
    ],
  },

  womens: {
    key: 'womens',
    title: 'Top Women’s Colleges & Universities in Odisha 2026-27: Safety, NAAC & Courses',
    sections: [
      {
        heading: 'Which statutory Women’s universities and autonomous colleges operate in Odisha?',
        paragraphs: [
          [
            'Odisha hosts dedicated women’s higher-education flagships led by ',
            l('Rama Devi Women’s University, Bhubaneswar', '/colleges/rama-devi-university/'),
            ' (Odisha’s premier unitary state women’s university), ',
            l('Shailabala Women’s Autonomous College, Cuttack', '/colleges/shailabala-womens-autonomous-college-cuttack/'),
            ', alongside residential engineering and general degree opportunities across ',
            l('Ravenshaw', '/colleges/ravenshaw-university-cuttack/'),
            ' and co-ed IIT/NIT campuses with dedicated 20% supernumerary female seats in JEE Main JoSAA.',
          ],
        ],
      },
      {
        heading: 'What scholarships exclusively support female students in Odisha?',
        paragraphs: [
          [
            'Girl students in Odisha qualify for state ',
            l('OSSP e-Medhabruti & Sudakshya', '/ossp-odisha-scholarship-portal/'),
            ' technical grants, plus central ',
            l('AICTE Pragati Scholarship (₹50,000/yr)', '/national-scholarship-portal/'),
            ' for B.Tech and Polytechnic Diploma study.',
          ],
        ],
      },
    ],
  },

  bed: {
    key: 'bed',
    title: 'B.Ed & Teacher Education Colleges in Odisha 2026-27: RIE Bhubaneswar & State B.Ed',
    sections: [
      {
        heading: 'How do RIE Bhubaneswar (NCERT), State B.Ed, and Integrated B.Ed (ITEP) admissions differ?',
        paragraphs: [
          [
            'Aspiring school educators choose between ',
            l('RIE Bhubaneswar (NCERT)', '/colleges/rie-bhubaneswar/'),
            ' — one of India’s premier NCERT Regional Institutes of Education offering 4-year Integrated B.Sc B.Ed / B.A. B.Ed and 2-year B.Ed/M.Ed via NCET / CEE — and Odisha state CTE/DIET and autonomous university B.Ed programs.',
          ],
        ],
      },
      {
        heading: 'What career scopes follow NCTE-approved B.Ed qualifications in Odisha?',
        paragraphs: [
          [
            'NCTE-recognized degrees qualify candidates immediately for OTET/OSSTET state teacher recruitment, OAVS, Kendriya Vidyalayas (KVS), Navodaya Vidyalayas (NVS), and NCERT PGT/TGT academic positions.',
          ],
        ],
      },
    ],
  },

  'govt-degree': {
    key: 'govt-degree',
    title: 'Government Degree (+3) Colleges in Odisha 2026-27: SAMS Merit, Low Fees & Autonomous Campuses',
    sections: [
      {
        heading: 'Which public Government Autonomous Degree Colleges lead SAMS Odisha +3 admissions?',
        paragraphs: [
          [
            'Public degree colleges in Odisha charge subsidized ₹3,000–₹15,000/yr fees across BA, B.Com, B.Sc, BBA, and BCA Honours tracks. Premier autonomous names include ',
            l('BJB Autonomous College', '/colleges/bjb-autonomous-college-bhubaneswar/'),
            ', ',
            l('Ravenshaw University', '/colleges/ravenshaw-university-cuttack/'),
            ', ',
            l('GM University Sambalpur', '/colleges/gangadhar-meher-university-sambalpur/'),
            ', Government Autonomous College Rourkela, Khallikote Unitary University Berhampur, and MPC Autonomous Baripada.',
          ],
        ],
      },
    ],
  },

  'govt-universities': {
    key: 'govt-universities',
    title: 'Top Government & Central Universities in Odisha 2026-27: NIRF Ranks, PhD & PG Seats',
    sections: [
      {
        heading: 'Which public universities in Odisha anchor research, UG/PG, and professional education?',
        paragraphs: [
          [
            'Public universities in Odisha span Central INIs (',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ', ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ', ',
            l('IIM Sambalpur', '/colleges/iim-sambalpur/'),
            ', ',
            l('NISER Jatni', '/colleges/niser-bhubaneswar/'),
            ', IISER Berhampur) and statutory Odisha State Universities including ',
            l('Utkal University', '/colleges/utkal-university-bhubaneswar/'),
            ', ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ', Ravenshaw, and OUAT.',
          ],
        ],
      },
    ],
  },

  'pvt-universities': {
    key: 'pvt-universities',
    title: 'Top Private & Deemed Universities in Odisha 2026-27: Fees, NAAC A++ & Placements',
    sections: [
      {
        heading: 'Which Odisha Deemed and State Private Universities hold NIRF & NAAC A++ recognition?',
        paragraphs: [
          [
            'Multidisciplinary private/deemed universities in Odisha invest heavily in global accreditations (NAAC A++/A+, ABET, NBA) and national recruitment: ',
            l('KIIT Bhubaneswar', '/colleges/kiit-bhubaneswar/'),
            ', ',
            l('SOA University (ITER / IMS & SUM)', '/colleges/soa-university-bhubaneswar/'),
            ', ',
            l('XIM University Bhubaneswar', '/colleges/xim-university-bhubaneswar/'),
            ', ',
            l('CV Raman Global University', '/colleges/cv-raman-global/'),
            ', Silicon University, Centurion (CUTM), GIET University Gunupur, and Sri Sri University.',
          ],
        ],
      },
    ],
  },

  'hotel-management': {
    key: 'hotel-management',
    title: 'Hotel Management & Hospitality Colleges in Odisha 2026-27: IHM, IITTM & NCHM JEE',
    sections: [
      {
        heading: 'Which Government and University Hospitality Institutes operate in Bhubaneswar & Odisha?',
        paragraphs: [
          [
            'Hospitality and tourism education in Odisha is spearheaded by the central Ministry of Tourism flagship ',
            l('IHM Bhubaneswar', '/colleges/ihm-bhubaneswar/'),
            ' (admissions via NCHMCT JEE for B.Sc Hospitality & Hotel Administration) and the Indian Institute of Tourism & Travel Management (IITTM Bhubaneswar) for BBA/MBA Tourism, complemented by SOA and CV Raman Global hospitality departments.',
          ],
        ],
      },
    ],
  },

  paramedical: {
    key: 'paramedical',
    title: 'Paramedical, BPT & Allied Health Colleges in Odisha 2026-27: DMET Seats & Eligibility',
    sections: [
      {
        heading: 'What allied health & paramedical programs run in Odisha teaching hospitals?',
        paragraphs: [
          [
            'Allied medical professionals train across B.Sc Medical Laboratory Technology (BMLT), Medical Radiology & Imaging (BMRIT), Physiotherapy (BPT), and Optometry at ',
            l('AIIMS Bhubaneswar', '/colleges/aiims-bhubaneswar/'),
            ', ',
            l('SCB Medical College Cuttack', '/colleges/scb-medical-college-cuttack/'),
            ', MKCG Berhampur, VIMSAR Burla, and SVNIRTAR / DRIEMS campuses via ',
            l('Odisha Medical & DMET Counselling', '/odisha-neet-ug-counselling/'),
            '.',
          ],
        ],
      },
    ],
  },

  dental: {
    key: 'dental',
    title: 'Dental (BDS & MDS) Colleges in Odisha 2026-27: SCB Dental, IDS SOA & KIDS KIIT',
    sections: [
      {
        heading: 'Which DCI-recognized Dental Colleges offer BDS & MDS seats in Odisha?',
        paragraphs: [
          [
            'Odisha dental admissions via NEET-UG and NEET-MDS centre on statutory government flagship ',
            l('SCB Dental College & Hospital, Cuttack', '/colleges/scb-medical-college-cuttack/'),
            ' (85% DMET State Quota + 15% AIQ) alongside deemed dental schools Institute of Dental Sciences (SOA) and Kalinga Institute of Dental Sciences (KIIT) allotted via MCC Deemed counselling.',
          ],
        ],
      },
    ],
  },

  agriculture: {
    key: 'agriculture',
    title: 'Agriculture, Forestry & Veterinary Colleges in Odisha 2026-27: OUAT Bhubaneswar Guide',
    sections: [
      {
        heading: 'How does OUAT Entrance admit students into B.Sc Agriculture, BVSc & Fishery Science?',
        paragraphs: [
          [
            'Agricultural higher education in Odisha is governed by ',
            l('OUAT Bhubaneswar (Odisha University of Agriculture and Technology)', '/colleges/outr-bhubaneswar/'),
            ' (alongside Centurion and SOA agricultural faculties). Admissions combine the OUAT Common Entrance Test with +2 Science PCB/PCM weightage for B.Sc (Hons) Agriculture, Horticulture, Forestry, B.Tech Agril. Engg, and B.V.Sc & A.H.',
          ],
        ],
      },
    ],
  },

  barch: {
    key: 'barch',
    title: 'Architecture (B.Arch & B.Plan) Colleges in Odisha 2026-27: NIT Rourkela, OUTR & PILOO Mody',
    sections: [
      {
        heading: 'Which CoA-approved Architecture schools in Odisha accept JEE Main Paper 2 & NATA?',
        paragraphs: [
          [
            'Council of Architecture (CoA) accredited 5-year B.Arch programs in Odisha operate at ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ' (via JoSAA JEE Main Paper 2A), ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', VSSUT Burla, ',
            l('KIIT School of Architecture & Planning', '/colleges/kiit-bhubaneswar/'),
            ', and Piloo Mody College of Architecture (PMCA, Cuttack) via OJEE / NATA counselling.',
          ],
        ],
      },
    ],
  },

  'best-placements': {
    key: 'best-placements',
    title: 'Best Placement & Highest ROI Colleges in Odisha 2026-27: Verified Avg & Highest CTC',
    sections: [
      {
        heading: 'Which Odisha institutes lead NIRF-verified median packages and fee-to-salary ROI?',
        paragraphs: [
          [
            'Evaluating true placement ROI compares 2–4 year total fees against NIRF/audited median CTC rather than headline international outlier offers. Public leaders like ',
            l('NIT Rourkela', '/colleges/nit-rourkela/'),
            ', ',
            l('IIT Bhubaneswar', '/colleges/iit-bhubaneswar/'),
            ', ',
            l('IIM Sambalpur', '/colleges/iim-sambalpur/'),
            ', ',
            l('OUTR Bhubaneswar', '/colleges/outr-bhubaneswar/'),
            ', and ',
            l('VSSUT Burla', '/colleges/vssut-burla-sambalpur/'),
            ' routinely deliver >150%–300% Year-1 salary ROI, joined in the private sector by XIM Bhubaneswar, KIIT, SOA ITER, IIIT Bhubaneswar, and Silicon University.',
          ],
        ],
      },
    ],
  },
};

function matchesAny(slug: string, terms: string[]): boolean {
  return terms.some((t) => slug === t || slug.includes(t));
}

export function resolveArticleKey(slugOrKey: string): string {
  const s = slugOrKey.toLowerCase();
  if (CATEGORY_SEO_ARTICLES[s]) return s;
  if (s === 'odisha-state-overview') return 'odisha-state-overview';
  if (s === 'india-hub') return 'india-hub';
  if (matchesAny(s, ['bpharm', 'pharmacy'])) return 'bpharm';
  if (matchesAny(s, ['nursing'])) return 'nursing';
  if (matchesAny(s, ['dental', 'bds'])) return 'dental';
  if (matchesAny(s, ['paramedical'])) return 'paramedical';
  if (matchesAny(s, ['hotel-management', 'hospitality'])) return 'hotel-management';
  if (matchesAny(s, ['agriculture'])) return 'agriculture';
  if (matchesAny(s, ['barch', 'architecture'])) return 'barch';
  if (matchesAny(s, ['best-placement'])) return 'best-placements';
  if (matchesAny(s, ['law'])) return 'law';
  if (matchesAny(s, ['medical', 'mbbs', 'neet'])) return 'medical';
  if (matchesAny(s, ['polytechnic', 'diploma'])) return 'polytechnic';
  if (matchesAny(s, ['mtech'])) return 'mtech';
  if (matchesAny(s, ['btech', 'engineering'])) return s.includes('btech') ? 'btech' : 'engineering';
  if (matchesAny(s, ['bba'])) return 'bba';
  if (matchesAny(s, ['mba', 'mha'])) return s.includes('management') ? 'management' : 'mba';
  if (matchesAny(s, ['management'])) return 'management';
  if (matchesAny(s, ['mca'])) return 'mca';
  if (matchesAny(s, ['bca'])) return 'bca';
  if (matchesAny(s, ['msc'])) return 'msc';
  if (matchesAny(s, ['bcom'])) return 'bcom';
  if (matchesAny(s, ['ba-colleges'])) return 'ba';
  if (matchesAny(s, ['womens-colleges'])) return 'womens';
  if (matchesAny(s, ['bed-colleges'])) return 'bed';
  if (matchesAny(s, ['government-degree'])) return 'govt-degree';
  if (matchesAny(s, ['top-government-universities'])) return 'govt-universities';
  if (matchesAny(s, ['top-private-universities'])) return 'pvt-universities';
  if (matchesAny(s, ['bsc'])) return 'bsc';
  if (matchesAny(s, ['science'])) return 'science';
  if (matchesAny(s, ['autonomous'])) return 'autonomous';
  if (matchesAny(s, ['universit'])) return 'universities';
  return 'all';
}

export function resolveCategorySeoArticle(slugOrKey: string, cityName?: string | null): CategorySeoArticle {
  const normalizedSlug = slugOrKey.toLowerCase();
  const resolvedKey = resolveArticleKey(slugOrKey);
  const base = CATEGORY_SEO_ARTICLES[resolvedKey] ?? CATEGORY_SEO_ARTICLES.all;

  if (!cityName || cityName.toLowerCase() === 'odisha') {
    return base;
  }

  const citySlug = cityName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Dedicated city-scoped articles (e.g. top-diploma-colleges-in-bhubaneswar or btech-colleges-in-bhubaneswar) already focus on the city natively.
  if (CATEGORY_SEO_ARTICLES[normalizedSlug] && normalizedSlug.includes(citySlug)) {
    return base;
  }
  const citySpecificKey = `${resolvedKey}-colleges-in-${citySlug}`;
  if (CATEGORY_SEO_ARTICLES[citySpecificKey]) {
    return CATEGORY_SEO_ARTICLES[citySpecificKey];
  }
  const hasDedicatedCityHub = ['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur', 'balasore', 'puri'].includes(
    citySlug,
  );

  const cityLeadParagraph: InlineSegment[] = [
    `Students narrowing this search to `,
    { text: `${cityName}, Odisha`, href: hasDedicatedCityHub ? `/colleges-${citySlug}/` : '/colleges-odisha/' },
    ` can compare verified public and private campuses inside the city side by side—filtering by exact course total fees, verified placement packages, NAAC grades, and entrance exams below—while keeping statewide admission benchmarks from `,
    l('OJEE Counselling', '/ojee-counselling-odisha/'),
    ` and `,
    l('OSSP Scholarships', '/ossp-odisha-scholarship-portal/'),
    ` in view.`,
  ];

  const [first, ...rest] = base.sections;
  return {
    ...base,
    title: `${base.title} — ${cityName} Focus`,
    sections: [
      {
        ...first,
        heading: `${first.heading} (${cityName} Focus)`,
        paragraphs: [cityLeadParagraph, ...first.paragraphs],
      },
      ...rest,
    ],
  };
}
