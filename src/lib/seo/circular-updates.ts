export interface CircularUpdateEntry {
  dateLabel: string;
  isoDate?: string;
  status: 'Confirmed' | 'Active' | 'Cycle Synced';
  title: string;
  detail: string;
  sourceLabel: string;
  sourceUrl: string;
}

const PILLAR_CIRCULAR_LOGS: Record<string, CircularUpdateEntry[]> = {
  '/chse-board/': [
    {
      dateLabel: 'Dec 16, 2026',
      isoDate: '2026-12-16',
      status: 'Confirmed',
      title: 'CHSE +2 Admit Card 2027 & College Nominal Rolls (CNR) Live',
      detail:
        'Schools & junior colleges download hall tickets via SAMS e-Space (`samsodisha.gov.in`); error reports accepted via email at coechseodisha@gmail.com.',
      sourceLabel: 'SAMS Odisha e-Space',
      sourceUrl: 'https://samsodisha.gov.in',
    },
    {
      dateLabel: 'Dec 22, 2026',
      isoDate: '2026-12-22',
      status: 'Active',
      title: '+2 Internal Assessments Window (Dec 22 – Jan 3) & Practical Schedule',
      detail:
        '30-mark practical exams run Jan 4 – Jan 16, 2027 followed by Annual +2 Theory Papers Feb 16 – Mar 31, 2027 (10:00 AM – 1:00 PM).',
      sourceLabel: 'chseodisha.nic.in',
      sourceUrl: 'https://chseodisha.nic.in',
    },
  ],
  '/cbse-board/': [
    {
      dateLabel: 'Nov 6, 2026',
      isoDate: '2026-11-06',
      status: 'Confirmed',
      title: 'Official CBSE Class 10 & Class 12 Board Exam 2027 Date Sheet Released',
      detail:
        'Main board examinations begin Feb 17, 2027 (Class 10 Phase-1 through Mar 10; Class 12 through Apr 9, 2027; 10:30 AM IST single shift).',
      sourceLabel: 'cbse.gov.in',
      sourceUrl: 'https://www.cbse.gov.in',
    },
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-15',
      status: 'Active',
      title: 'CBSE 2026–27 Sample Question Papers (SQP) & Marking Schemes Verified',
      detail:
        'Subject-wise Class 10 & Class 12 SQPs, competency guidelines, and Skill Education papers verified for 2027 board preparation.',
      sourceLabel: 'cbseacademic.nic.in',
      sourceUrl: 'https://cbseacademic.nic.in',
    },
  ],
  '/btech/bhubaneswar/': [
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-17',
      status: 'Cycle Synced',
      title: 'Bhubaneswar B.Tech 2027 Seat Matrix & NIRF Engineering Rankings Verified',
      detail:
        'Updated fees, placement disclosures, and JoSAA / OJEE / KIITEE / SAAT admission routes across IIT, IIIT, OUTR, SOA (ITER), KIIT, C.V. Raman & Silicon.',
      sourceLabel: 'ojee.nic.in',
      sourceUrl: 'https://ojee.nic.in',
    },
    {
      dateLabel: '2026–27 Cycle',
      status: 'Active',
      title: 'OJEE TFW (Tuition Fee Waiver) & OSSP e-Medhabruti Eligibility Mapping',
      detail:
        'Includes 5% supernumerary TFW seats under Odisha counselling and annual merit grants for eligible B.Tech students.',
      sourceLabel: 'scholarship.odisha.gov.in',
      sourceUrl: 'https://scholarship.odisha.gov.in',
    },
  ],
  '/engineering-colleges-odisha/': [
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-17',
      status: 'Cycle Synced',
      title: 'Odisha Engineering Directory Ranked by Verified NIRF 2025 & Statutory Status',
      detail:
        'Ordered by published NIRF 2025 Engineering standings (NIT Rourkela #13, SOA ITER #22, KIIT #36, IIT Bhubaneswar #39, CVRGU #95) and JoSAA/OJEE fee disclosures.',
      sourceLabel: 'nirfindia.org',
      sourceUrl: 'https://www.nirfindia.org',
    },
    {
      dateLabel: '2026–27 Cycle',
      status: 'Active',
      title: 'JEE Main 2027 & OJEE State Counselling Cross-Linked',
      detail:
        'National quota seats allot via JoSAA/CSAB, while State Quota B.Tech, B.Tech Lateral Entry & Govt CET seats fill via OJEE Odisha.',
      sourceLabel: 'ojee.nic.in',
      sourceUrl: 'https://ojee.nic.in',
    },
  ],
  '/top-diploma-colleges-in-bhubaneswar/': [
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-17',
      status: 'Cycle Synced',
      title: 'Bhubaneswar Government & Private Polytechnic Intake & Fee Schedule Audited',
      detail:
        'Verified SCTE&VT Odisha affiliation, AICTE approvals, and centralized SAMS Odisha Diploma 1st-year & Lateral Entry fee slabs.',
      sourceLabel: 'samsodisha.gov.in',
      sourceUrl: 'https://samsodisha.gov.in',
    },
  ],
  '/ojee-counselling-odisha/': [
    {
      dateLabel: '2026–27 Cycle',
      status: 'Cycle Synced',
      title: 'OJEE Centralized Choice Filling, TFW & Lateral Entry Rules Synced',
      detail:
        'Covers JEE Main All-India rank registration for B.Tech alongside OJEE CBT streams (LE-Tech, MBA, MCA, M.Tech, B.Pharm).',
      sourceLabel: 'ojee.nic.in',
      sourceUrl: 'https://ojee.nic.in',
    },
  ],
  '/ossp-odisha-scholarship-portal/': [
    {
      dateLabel: 'Up to Jan 15, 2027',
      isoDate: '2027-01-15',
      status: 'Active',
      title: 'OSSP Junior Merit (+2), Pathani Samanta & Pre-Matric Extensions Active',
      detail:
        'Extended submission window for +2 Junior Merit, Pathani Samanta Mathematics Talent, and Class 9–10 Pre-Matric (ST/SC/MBC); Bidesh Sikhyabruti runs up to Jan 20, 2027.',
      sourceLabel: 'scholarship.odisha.gov.in',
      sourceUrl: 'https://scholarship.odisha.gov.in',
    },
    {
      dateLabel: '2026–27 Cycle',
      status: 'Confirmed',
      title: 'Aadhaar OTR & Mandatory NPCI Bank Seeding for Odisha DBT',
      detail:
        'All e-Medhabruti, Post-Matric Freeship Card, Nirman Shramik, and Krishi Vidya Nidhi payouts require an active NPCI DBT-seeded bank account.',
      sourceLabel: 'scholarship.odisha.gov.in',
      sourceUrl: 'https://scholarship.odisha.gov.in',
    },
  ],
  '/national-scholarship-portal/': [
    {
      dateLabel: '2026–27 Cycle',
      status: 'Active',
      title: 'NSP Mandatory 14-Digit OTR & AadhaarFaceRD Biometric Verification',
      detail:
        'Students must generate their lifelong 14-digit OTR via scholarships.gov.in and authenticate with UIDAI AadhaarFaceRD for Fresh & Renewal forms.',
      sourceLabel: 'scholarships.gov.in',
      sourceUrl: 'https://scholarships.gov.in',
    },
    {
      dateLabel: '2026–27 Cycle',
      status: 'Cycle Synced',
      title: 'PFMS Aadhaar-Based DBT Payment Status & Income Threshold Rules',
      detail:
        'PM-USP CSSS (Rs 12K–20K/yr), AICTE Pragati/Saksham (Rs 50K/yr), and NMMS track State Nodal verification and disburse through PFMS.',
      sourceLabel: 'scholarships.gov.in',
      sourceUrl: 'https://scholarships.gov.in',
    },
  ],
  '/odisha-btech-cutoff-jee-main/': [
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-17',
      status: 'Cycle Synced',
      title: 'JoSAA Home State Quota (NIT Rourkela) & OJEE JEE Main Rank Flow Verified',
      detail:
        'NIT Rourkela & IIIT Bhubaneswar All-India / Odisha Home State CSAB seats are separated cleanly from OJEE state counselling (OUTR, VSSUT, IGIT, GCE).',
      sourceLabel: 'josaa.admissions.nic.in',
      sourceUrl: 'https://josaa.admissions.nic.in',
    },
  ],
  '/odisha-neet-ug-counselling/': [
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-17',
      status: 'Cycle Synced',
      title: 'Odisha 85% State Quota Govt MBBS & 15% MCC AIQ Seat Split Verified',
      detail:
        'Covers 1,800 Odisha State Govt MBBS seats (85% OJEE / 15% MCC), 125 AIIMS Bhubaneswar seats (100% MCC AIQ), and 1,100 Private/Deemed seats.',
      sourceLabel: 'ojee.nic.in',
      sourceUrl: 'https://ojee.nic.in',
    },
  ],
  '/top-cse-colleges-in-bhubaneswar/': [
    {
      dateLabel: 'Dec 2026',
      isoDate: '2026-12-17',
      status: 'Cycle Synced',
      title: 'Bhubaneswar B.Tech CSE NIRF 2025 Standings & Official Fee Disclosures Synced',
      detail:
        'Compares CSE intake, median placement disclosures, and verified entrance modes (JEE Main / OJEE / KIITEE / SAAT) across Bhubaneswar institutions.',
      sourceLabel: 'nirfindia.org',
      sourceUrl: 'https://www.nirfindia.org',
    },
  ],
};

export function getCircularUpdatesForPath(pathname: string): CircularUpdateEntry[] {
  const norm = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return PILLAR_CIRCULAR_LOGS[norm] ?? [];
}
