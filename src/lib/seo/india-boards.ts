import { EXTRA_BOARD_PROFILES } from './india-boards-extra';

export type BoardCategory = 'national' | 'international' | 'state' | 'ut';
export type IndiaRegion =
  | 'National'
  | 'North India'
  | 'South India'
  | 'East India'
  | 'West India'
  | 'Central India'
  | 'Northeast India';

export interface BoardAuthorityEntry {
  name: string;
  shortName: string;
  level: string; // e.g. 'Class 10 & 12', 'Class 10 (SSC)', 'Class 12 (HS)'
  officialUrl: string;
  officialDomain: string;
  note?: string;
}

export interface IndiaBoardJurisdiction {
  id: string;
  name: string; // State / UT / Board Group Name
  category: BoardCategory;
  region: IndiaRegion;
  classes: Array<'10' | '12'>;
  boards: BoardAuthorityEntry[];
  aliases: string[];
  summary: string;
  detailHref?: string; // Link to dedicated rich /boards/[slug]/ or /cbse-board/ /chse-board/ page
  usesNationalFramework?: boolean; // True when UT/state has no separate regular state board
}

export interface DedicatedBoardProfile {
  slug: string;
  shortName: string;
  fullName: string;
  jurisdiction: string;
  category: 'National' | 'State';
  classesLabel: string;
  officialUrl: string;
  officialDomain: string;
  secondaryUrl?: string;
  secondaryDomain?: string;
  secondaryLabel?: string;
  metaTitleCandidates: string[];
  metaDescription: string;
  h1: string;
  overview: string;
  examSystem: Array<{ label: string; value: string }>;
  class10Details?: string;
  class12Details?: string;
  passingCriteria: string;
  gradingSystem: string;
  keyResources: Array<{ label: string; href: string; external?: boolean }>;
  faqs: Array<{ question: string; answer: string }>;
}

/** 5 National & International Curriculum Bodies (International clearly separated from Indian state boards) */
export const NATIONAL_AND_INTL_BOARDS: IndiaBoardJurisdiction[] = [
  {
    id: 'cbse',
    name: 'CBSE',
    category: 'national',
    region: 'National',
    classes: ['10', '12'],
    aliases: ['cbse', 'central board of secondary education', 'cbse class 10', 'cbse class 12', 'ncert', 'all india'],
    summary: 'Largest national school board in India under the Ministry of Education, following NCERT curriculum across Kendriya Vidyalayas, JNVs, and affiliated schools.',
    detailHref: '/cbse-board/',
    boards: [
      {
        name: 'Central Board of Secondary Education',
        shortName: 'CBSE',
        level: 'Class 10 & 12',
        officialUrl: 'https://www.cbse.gov.in/',
        officialDomain: 'cbse.gov.in',
        note: 'Academic & SQP portal: cbseacademic.nic.in',
      },
    ],
  },
  {
    id: 'cisce',
    name: 'CISCE (ICSE / ISC)',
    category: 'national',
    region: 'National',
    classes: ['10', '12'],
    aliases: ['cisce', 'icse', 'isc', 'icse class 10', 'isc class 12', 'council for the indian school certificate examinations'],
    summary: 'Private national-level examination board conducting ICSE (Class 10) and ISC (Class 12) examinations across India and abroad in English medium.',
    detailHref: '/boards/icse/',
    boards: [
      {
        name: 'ICSE – Indian Certificate of Secondary Education',
        shortName: 'ICSE',
        level: 'Class 10',
        officialUrl: 'https://cisce.org/',
        officialDomain: 'cisce.org',
      },
      {
        name: 'ISC – Indian School Certificate',
        shortName: 'ISC',
        level: 'Class 12',
        officialUrl: 'https://cisce.org/',
        officialDomain: 'cisce.org',
      },
    ],
  },
  {
    id: 'nios',
    name: 'NIOS',
    category: 'national',
    region: 'National',
    classes: ['10', '12'],
    aliases: ['nios', 'national institute of open schooling', 'open school', 'secondary', 'senior secondary', 'ode'],
    summary: 'Autonomous open schooling board under the Ministry of Education offering Secondary (Class 10), Senior Secondary (Class 12), and On-Demand Examinations.',
    detailHref: '/boards/nios/',
    boards: [
      {
        name: 'National Institute of Open Schooling',
        shortName: 'NIOS',
        level: 'Class 10 & 12 (Open)',
        officialUrl: 'https://www.nios.ac.in/',
        officialDomain: 'nios.ac.in',
      },
    ],
  },
  {
    id: 'ib',
    name: 'IB (International Curriculum)',
    category: 'international',
    region: 'National',
    classes: ['10', '12'],
    aliases: ['ib', 'international baccalaureate', 'myp', 'ibdp', 'international board'],
    summary: 'International curriculum provider (not an Indian state board) offering MYP (Class 10 equivalent) and IB Diploma Programme (Class 12 equivalent) recognized by AIU.',
    boards: [
      {
        name: 'International Baccalaureate Organization',
        shortName: 'IB',
        level: 'MYP & DP (Intl)',
        officialUrl: 'https://www.ibo.org/',
        officialDomain: 'ibo.org',
        note: 'International curriculum — recognized for Indian UG admissions with AIU equivalence',
      },
    ],
  },
  {
    id: 'cambridge',
    name: 'Cambridge International (Intl)',
    category: 'international',
    region: 'National',
    classes: ['10', '12'],
    aliases: ['cambridge', 'caie', 'igcse', 'a level', 'as level', 'cambridge international education'],
    summary: 'International curriculum provider (not an Indian state board) offering IGCSE (Class 10 equivalent) and AS/A Levels (Class 12 equivalent).',
    boards: [
      {
        name: 'Cambridge International Education',
        shortName: 'Cambridge / IGCSE',
        level: 'IGCSE & A-Level (Intl)',
        officialUrl: 'https://www.cambridgeinternational.org/',
        officialDomain: 'cambridgeinternational.org',
        note: 'International curriculum — recognized with AIU equivalence for Indian universities',
      },
    ],
  },
];

/** All 28 Indian States — verified official names, recent reorganizations, and domains */
export const STATE_BOARDS_DIRECTORY: IndiaBoardJurisdiction[] = [
  {
    id: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    category: 'state',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['ap', 'andhra pradesh', 'bseap', 'bieap', 'ap ssc', 'ap inter'],
    summary: 'Class 10 SSC conducted by BSEAP and Class 11–12 Intermediate conducted by BIEAP.',
    detailHref: '/boards/andhra-pradesh/',
    boards: [
      { name: 'Board of Secondary Education, Andhra Pradesh', shortName: 'BSEAP', level: 'Class 10 (SSC)', officialUrl: 'https://bse.ap.gov.in/', officialDomain: 'bse.ap.gov.in' },
      { name: 'Board of Intermediate Education, Andhra Pradesh', shortName: 'BIEAP', level: 'Class 12 (Inter)', officialUrl: 'https://bie.ap.gov.in/', officialDomain: 'bie.ap.gov.in' },
    ],
  },
  {
    id: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['arunachal pradesh', 'dseap', 'arunachal board'],
    summary: 'No separate regular state board for Class 10/12; schools operate under the Directorate of School Education with CBSE affiliation.',
    usesNationalFramework: true,
    boards: [
      { name: 'Directorate of School Education, Arunachal Pradesh', shortName: 'DSEAP', level: 'Admin (CBSE Pathway)', officialUrl: 'https://education.arunachal.gov.in/', officialDomain: 'education.arunachal.gov.in', note: 'Regular Class 10 & 12 exams follow CBSE framework' },
    ],
  },
  {
    id: 'assam',
    name: 'Assam',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['assam', 'asseb', 'seba', 'ahsec', 'hslc', 'assam hs'],
    summary: 'SEBA and AHSEC were merged into the Assam State School Education Board (ASSEB), operating as Division-I (HSLC Class 10) and Division-II (HS Class 12).',
    detailHref: '/boards/assam/',
    boards: [
      { name: 'ASSEB Division-I (formerly SEBA)', shortName: 'ASSEB Div-I (SEBA)', level: 'Class 10 (HSLC)', officialUrl: 'https://site.sebaonline.org/', officialDomain: 'site.sebaonline.org' },
      { name: 'ASSEB Division-II (formerly AHSEC)', shortName: 'ASSEB Div-II (AHSEC)', level: 'Class 12 (HS)', officialUrl: 'https://ahsec.assam.gov.in/', officialDomain: 'ahsec.assam.gov.in' },
    ],
  },
  {
    id: 'bihar',
    name: 'Bihar',
    category: 'state',
    region: 'East India',
    classes: ['10', '12'],
    aliases: ['bihar', 'bseb', 'bihar board', 'matric', 'inter'],
    summary: 'Bihar School Examination Board conducts both Matric (Class 10) and Intermediate (Class 12) examinations.',
    detailHref: '/boards/bihar/',
    boards: [
      { name: 'Bihar School Examination Board', shortName: 'BSEB', level: 'Class 10 & 12', officialUrl: 'https://biharboardonline.bihar.gov.in/', officialDomain: 'biharboardonline.bihar.gov.in' },
    ],
  },
  {
    id: 'chhattisgarh',
    name: 'Chhattisgarh',
    category: 'state',
    region: 'Central India',
    classes: ['10', '12'],
    aliases: ['chhattisgarh', 'cg', 'cgbse', 'cg board'],
    summary: 'Chhattisgarh Board of Secondary Education conducts Class 10 and Class 12 examinations.',
    detailHref: '/boards/chhattisgarh/',
    boards: [
      { name: 'Chhattisgarh Board of Secondary Education', shortName: 'CGBSE', level: 'Class 10 & 12', officialUrl: 'https://cgbse.nic.in/', officialDomain: 'cgbse.nic.in' },
    ],
  },
  {
    id: 'goa',
    name: 'Goa',
    category: 'state',
    region: 'West India',
    classes: ['10', '12'],
    aliases: ['goa', 'gbshse', 'goa board'],
    summary: 'Goa Board of Secondary and Higher Secondary Education administers SSC (Class 10) and HSSC (Class 12).',
    boards: [
      { name: 'Goa Board of Secondary and Higher Secondary Education', shortName: 'GBSHSE', level: 'Class 10 & 12', officialUrl: 'https://www.gbshse.in/', officialDomain: 'gbshse.in' },
    ],
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    category: 'state',
    region: 'West India',
    classes: ['10', '12'],
    aliases: ['gujarat', 'gseb', 'gshseb', 'gujarat board'],
    summary: 'Gujarat Secondary and Higher Secondary Education Board conducts SSC (Class 10) and HSC (Class 12).',
    detailHref: '/boards/gujarat/',
    boards: [
      { name: 'Gujarat Secondary and Higher Secondary Education Board', shortName: 'GSEB', level: 'Class 10 & 12', officialUrl: 'https://www.gseb.org/', officialDomain: 'gseb.org' },
    ],
  },
  {
    id: 'haryana',
    name: 'Haryana',
    category: 'state',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['haryana', 'bseh', 'hbse', 'haryana board'],
    summary: 'Board of School Education Haryana (Bhiwani) conducts Class 10 and Class 12 examinations.',
    detailHref: '/boards/haryana/',
    boards: [
      { name: 'Board of School Education Haryana', shortName: 'BSEH', level: 'Class 10 & 12', officialUrl: 'https://www.bseh.org.in/', officialDomain: 'bseh.org.in' },
    ],
  },
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    category: 'state',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['himachal pradesh', 'hp', 'hpbose', 'hp board'],
    summary: 'Himachal Pradesh Board of School Education (Dharamshala) administers Class 10 and Class 12 exams.',
    detailHref: '/boards/himachal-pradesh/',
    boards: [
      { name: 'Himachal Pradesh Board of School Education', shortName: 'HPBOSE', level: 'Class 10 & 12', officialUrl: 'https://www.hpbose.org/', officialDomain: 'hpbose.org' },
    ],
  },
  {
    id: 'jharkhand',
    name: 'Jharkhand',
    category: 'state',
    region: 'East India',
    classes: ['10', '12'],
    aliases: ['jharkhand', 'jac', 'jharkhand board'],
    summary: 'Jharkhand Academic Council conducts Secondary (Class 10) and Intermediate (Class 12) exams.',
    detailHref: '/boards/jharkhand/',
    boards: [
      { name: 'Jharkhand Academic Council', shortName: 'JAC', level: 'Class 10 & 12', officialUrl: 'https://jac.jharkhand.gov.in/', officialDomain: 'jac.jharkhand.gov.in' },
    ],
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    category: 'state',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['karnataka', 'kseab', 'kseeb', 'dpue', 'sslc', 'puc', 'karnataka board'],
    summary: 'KSEAB (formed by merging KSEEB and DPUE) conducts both SSLC (Class 10) and 2nd PUC (Class 12) exams.',
    detailHref: '/boards/karnataka/',
    boards: [
      { name: 'Karnataka School Examination and Assessment Board', shortName: 'KSEAB', level: 'Class 10 (SSLC) & 12 (PUC)', officialUrl: 'https://kseab.karnataka.gov.in/', officialDomain: 'kseab.karnataka.gov.in', note: 'Results: karresults.nic.in' },
    ],
  },
  {
    id: 'kerala',
    name: 'Kerala',
    category: 'state',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['kerala', 'pareeksha bhavan', 'dhse', 'sslc kerala', 'plus two kerala', 'kerala board'],
    summary: 'Kerala Pareeksha Bhavan conducts SSLC (Class 10) and DHSE Kerala conducts Plus One / Plus Two (Class 12).',
    detailHref: '/boards/kerala/',
    boards: [
      { name: 'Kerala Pareeksha Bhavan', shortName: 'Pareeksha Bhavan', level: 'Class 10 (SSLC)', officialUrl: 'https://pareekshabhavan.kerala.gov.in/', officialDomain: 'pareekshabhavan.kerala.gov.in' },
      { name: 'Directorate of Higher Secondary Education, Kerala', shortName: 'DHSE Kerala', level: 'Class 12 (+1/+2)', officialUrl: 'https://www.dhsekerala.gov.in/', officialDomain: 'dhsekerala.gov.in' },
    ],
  },
  {
    id: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    category: 'state',
    region: 'Central India',
    classes: ['10', '12'],
    aliases: ['madhya pradesh', 'mp', 'mpbse', 'mp board'],
    summary: 'Board of Secondary Education, Madhya Pradesh administers High School (Class 10) and Higher Secondary (Class 12).',
    detailHref: '/boards/madhya-pradesh/',
    boards: [
      { name: 'Board of Secondary Education, Madhya Pradesh', shortName: 'MPBSE', level: 'Class 10 & 12', officialUrl: 'https://mpbse.nic.in/', officialDomain: 'mpbse.nic.in' },
    ],
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    category: 'state',
    region: 'West India',
    classes: ['10', '12'],
    aliases: ['maharashtra', 'msbshse', 'maharashtra board', 'ssc', 'hsc', 'mahahsscboard'],
    summary: 'Maharashtra State Board conducts SSC (Class 10) and HSC (Class 12) exams across nine divisional boards.',
    detailHref: '/boards/maharashtra/',
    boards: [
      { name: 'Maharashtra State Board of Secondary & Higher Secondary Education', shortName: 'MSBSHSE', level: 'Class 10 (SSC) & 12 (HSC)', officialUrl: 'https://mahahsscboard.in/', officialDomain: 'mahahsscboard.in' },
    ],
  },
  {
    id: 'manipur',
    name: 'Manipur',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['manipur', 'bsem', 'cohsem', 'hslc manipur'],
    summary: 'BSEM conducts HSLC (Class 10) and COHSEM conducts Higher Secondary (Class 12) exams.',
    boards: [
      { name: 'Board of Secondary Education, Manipur', shortName: 'BSEM', level: 'Class 10 (HSLC)', officialUrl: 'https://bsem.nic.in/', officialDomain: 'bsem.nic.in' },
      { name: 'Council of Higher Secondary Education, Manipur', shortName: 'COHSEM', level: 'Class 12 (HS)', officialUrl: 'https://cohsem.nic.in/', officialDomain: 'cohsem.nic.in' },
    ],
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['meghalaya', 'mbose', 'meghalaya board'],
    summary: 'Meghalaya Board of School Education (Tura) conducts SSLC (Class 10) and HSSLC (Class 12).',
    boards: [
      { name: 'Meghalaya Board of School Education', shortName: 'MBOSE', level: 'Class 10 & 12', officialUrl: 'https://mbose.in/', officialDomain: 'mbose.in' },
    ],
  },
  {
    id: 'mizoram',
    name: 'Mizoram',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['mizoram', 'mbse', 'mizoram board'],
    summary: 'Mizoram Board of School Education administers HSLC (Class 10) and HSSLC (Class 12).',
    boards: [
      { name: 'Mizoram Board of School Education', shortName: 'MBSE', level: 'Class 10 & 12', officialUrl: 'https://mbse.edu.in/', officialDomain: 'mbse.edu.in' },
    ],
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['nagaland', 'nbse', 'nagaland board'],
    summary: 'Nagaland Board of School Education conducts HSLC (Class 10) and HSSLC (Class 12) examinations.',
    boards: [
      { name: 'Nagaland Board of School Education', shortName: 'NBSE', level: 'Class 10 & 12', officialUrl: 'https://nbsenl.edu.in/', officialDomain: 'nbsenl.edu.in' },
    ],
  },
  {
    id: 'odisha',
    name: 'Odisha',
    category: 'state',
    region: 'East India',
    classes: ['10', '12'],
    aliases: ['odisha', 'bse odisha', 'chse odisha', 'chse', 'bse', 'hsc odisha', 'plus two', 'sams'],
    summary: 'BSE Odisha conducts HSC (Class 10) and CHSE Odisha conducts Annual Higher Secondary (+2 / Class 12).',
    detailHref: '/chse-board/',
    boards: [
      { name: 'Board of Secondary Education, Odisha', shortName: 'BSE Odisha', level: 'Class 10 (HSC)', officialUrl: 'https://www.bseodisha.ac.in/', officialDomain: 'bseodisha.ac.in' },
      { name: 'Council of Higher Secondary Education, Odisha', shortName: 'CHSE Odisha', level: 'Class 12 (+2)', officialUrl: 'https://chseodisha.nic.in/', officialDomain: 'chseodisha.nic.in' },
    ],
  },
  {
    id: 'punjab',
    name: 'Punjab',
    category: 'state',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['punjab', 'pseb', 'punjab board'],
    summary: 'Punjab School Education Board (Mohali) administers Class 10 and Class 12 exams.',
    detailHref: '/boards/punjab/',
    boards: [
      { name: 'Punjab School Education Board', shortName: 'PSEB', level: 'Class 10 & 12', officialUrl: 'https://www.pseb.ac.in/', officialDomain: 'pseb.ac.in' },
    ],
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    category: 'state',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['rajasthan', 'rbse', 'bser', 'rajasthan board'],
    summary: 'Board of Secondary Education, Rajasthan (Ajmer) conducts Class 10 and Class 12 examinations.',
    detailHref: '/boards/rajasthan/',
    boards: [
      { name: 'Board of Secondary Education, Rajasthan', shortName: 'RBSE', level: 'Class 10 & 12', officialUrl: 'https://rajeduboard.rajasthan.gov.in/', officialDomain: 'rajeduboard.rajasthan.gov.in' },
    ],
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['sikkim', 'sikkim education', 'sikkim board', 'bosse'],
    summary: 'No separate regular state board for Class 10/12; regular schools are administered by Education Department, Sikkim under the CBSE curriculum.',
    usesNationalFramework: true,
    boards: [
      { name: 'Education Department, Government of Sikkim', shortName: 'Sikkim Edu Dept', level: 'Admin (CBSE Pathway)', officialUrl: 'https://education.sikkim.gov.in/', officialDomain: 'education.sikkim.gov.in', note: 'Regular schools follow CBSE; open schooling options include NIOS & BOSSE' },
    ],
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    category: 'state',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['tamil nadu', 'tn', 'dge', 'tn board', 'tn sslc', 'tn hsc'],
    summary: 'Directorate of Government Examinations (DGE), Tamil Nadu conducts SSLC (Class 10) and +1/+2 HSC (Class 12).',
    detailHref: '/boards/tamil-nadu/',
    boards: [
      { name: 'Directorate of Government Examinations, Tamil Nadu', shortName: 'TN DGE', level: 'Class 10 (SSLC) & 12 (HSC)', officialUrl: 'https://dge.tn.gov.in/', officialDomain: 'dge.tn.gov.in' },
    ],
  },
  {
    id: 'telangana',
    name: 'Telangana',
    category: 'state',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['telangana', 'ts', 'tg', 'bse telangana', 'tgbie', 'tsbie', 'ts ssc', 'ts inter'],
    summary: 'BSE Telangana conducts SSC (Class 10), while TGBIE (renamed from TSBIE) conducts Intermediate (Class 11–12).',
    detailHref: '/boards/telangana/',
    boards: [
      { name: 'Board of Secondary Education, Telangana', shortName: 'BSE Telangana', level: 'Class 10 (SSC)', officialUrl: 'https://bse.telangana.gov.in/', officialDomain: 'bse.telangana.gov.in' },
      { name: 'Telangana Board of Intermediate Education', shortName: 'TGBIE (ex-TSBIE)', level: 'Class 12 (Inter)', officialUrl: 'https://tgbie.cgg.gov.in/', officialDomain: 'tgbie.cgg.gov.in' },
    ],
  },
  {
    id: 'tripura',
    name: 'Tripura',
    category: 'state',
    region: 'Northeast India',
    classes: ['10', '12'],
    aliases: ['tripura', 'tbse', 'tripura board'],
    summary: 'Tripura Board of Secondary Education administers Madhyamik (Class 10) and Higher Secondary (Class 12).',
    boards: [
      { name: 'Tripura Board of Secondary Education', shortName: 'TBSE', level: 'Class 10 & 12', officialUrl: 'https://tbse.tripura.gov.in/', officialDomain: 'tbse.tripura.gov.in' },
    ],
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    category: 'state',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['uttar pradesh', 'up', 'upmsp', 'up board', 'prayagraj'],
    summary: 'Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP) is India’s largest state board by enrolment for Class 10 and 12.',
    detailHref: '/boards/up/',
    boards: [
      { name: 'Uttar Pradesh Madhyamik Shiksha Parishad', shortName: 'UPMSP', level: 'Class 10 & 12', officialUrl: 'https://upmsp.edu.in/', officialDomain: 'upmsp.edu.in' },
    ],
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    category: 'state',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['uttarakhand', 'uk', 'ubse', 'uk board'],
    summary: 'Uttarakhand Board of School Education (Ramnagar) conducts Class 10 and Class 12 examinations.',
    detailHref: '/boards/uttarakhand/',
    boards: [
      { name: 'Uttarakhand Board of School Education', shortName: 'UBSE', level: 'Class 10 & 12', officialUrl: 'https://ubse.uk.gov.in/', officialDomain: 'ubse.uk.gov.in' },
    ],
  },
  {
    id: 'west-bengal',
    name: 'West Bengal',
    category: 'state',
    region: 'East India',
    classes: ['10', '12'],
    aliases: ['west bengal', 'wb', 'wbbse', 'wbchse', 'madhyamik', 'uccha madhyamik'],
    summary: 'WBBSE conducts Madhyamik (Class 10) and WBCHSE conducts Uccha Madhyamik / Higher Secondary (Class 12).',
    detailHref: '/boards/west-bengal/',
    boards: [
      { name: 'West Bengal Board of Secondary Education', shortName: 'WBBSE', level: 'Class 10 (Madhyamik)', officialUrl: 'https://wbbse.wb.gov.in/', officialDomain: 'wbbse.wb.gov.in' },
      { name: 'West Bengal Council of Higher Secondary Education', shortName: 'WBCHSE', level: 'Class 12 (HS)', officialUrl: 'https://wbchse.wb.gov.in/', officialDomain: 'wbchse.wb.gov.in' },
    ],
  },
];

/** All 8 Union Territories — honest affiliations without inventing separate state boards */
export const UT_BOARDS_DIRECTORY: IndiaBoardJurisdiction[] = [
  {
    id: 'andaman-nicobar',
    name: 'Andaman and Nicobar Islands',
    category: 'ut',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['andaman', 'nicobar', 'a&n islands', 'ut'],
    summary: 'No separate UT examination board; schools primarily follow CBSE (and NIOS for open schooling) under the UT Education Department.',
    usesNationalFramework: true,
    boards: [
      { name: 'CBSE Affiliation Pathway (UT Administration)', shortName: 'CBSE / NIOS', level: 'Class 10 & 12', officialUrl: 'https://www.cbse.gov.in/', officialDomain: 'cbse.gov.in' },
    ],
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    category: 'ut',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['chandigarh', 'ut chandigarh', 'chd'],
    summary: 'No separate UT examination board; government and most private schools are affiliated with CBSE (plus CISCE & NIOS).',
    usesNationalFramework: true,
    boards: [
      { name: 'CBSE / National Boards (Chandigarh Administration)', shortName: 'CBSE / CISCE', level: 'Class 10 & 12', officialUrl: 'https://www.cbse.gov.in/', officialDomain: 'cbse.gov.in' },
    ],
  },
  {
    id: 'dnhdd',
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    category: 'ut',
    region: 'West India',
    classes: ['10', '12'],
    aliases: ['dadra', 'nagar haveli', 'daman', 'diu', 'dnhdd'],
    summary: 'No separate UT board; schools follow CBSE or Gujarat State Board (GSEB) frameworks depending on school affiliation.',
    usesNationalFramework: true,
    boards: [
      { name: 'CBSE / GSEB Affiliation Pathway', shortName: 'CBSE / GSEB', level: 'Class 10 & 12', officialUrl: 'https://www.cbse.gov.in/', officialDomain: 'cbse.gov.in' },
    ],
  },
  {
    id: 'delhi',
    name: 'Delhi (NCT)',
    category: 'ut',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['delhi', 'nct delhi', 'dbse', 'edudel', 'delhi board'],
    summary: 'Schools follow CBSE extensively, alongside the Delhi Board of School Education (DBSE) established for participating Delhi schools.',
    boards: [
      { name: 'Directorate of Education, Delhi (CBSE Network)', shortName: 'CBSE / DoE Delhi', level: 'Class 10 & 12', officialUrl: 'https://www.edudel.nic.in/', officialDomain: 'edudel.nic.in' },
      { name: 'Delhi Board of School Education', shortName: 'DBSE', level: 'Class 10 & 12', officialUrl: 'https://www.dbseboard.org/', officialDomain: 'dbseboard.org' },
    ],
  },
  {
    id: 'jammu-kashmir',
    name: 'Jammu and Kashmir',
    category: 'ut',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['jammu', 'kashmir', 'j&k', 'jkbose'],
    summary: 'Jammu and Kashmir Board of School Education (JKBOSE) conducts Class 10 and 12 exams alongside CBSE-affiliated schools.',
    detailHref: '/boards/jammu-kashmir/',
    boards: [
      { name: 'Jammu and Kashmir Board of School Education', shortName: 'JKBOSE', level: 'Class 10 & 12', officialUrl: 'https://jkbose.jk.gov.in/', officialDomain: 'jkbose.jk.gov.in' },
    ],
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    category: 'ut',
    region: 'North India',
    classes: ['10', '12'],
    aliases: ['ladakh', 'leh', 'kargil', 'jkbose ladakh'],
    summary: 'No separate Ladakh examination board; schools operate primarily through JKBOSE or CBSE affiliation.',
    usesNationalFramework: true,
    boards: [
      { name: 'JKBOSE / CBSE Affiliation Pathway', shortName: 'JKBOSE / CBSE', level: 'Class 10 & 12', officialUrl: 'https://jkbose.jk.gov.in/', officialDomain: 'jkbose.jk.gov.in' },
    ],
  },
  {
    id: 'lakshadweep',
    name: 'Lakshadweep',
    category: 'ut',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['lakshadweep', 'ut lakshadweep'],
    summary: 'No separate UT examination board; schools across the islands operate under CBSE affiliation.',
    usesNationalFramework: true,
    boards: [
      { name: 'CBSE Affiliation Pathway (UT Administration)', shortName: 'CBSE', level: 'Class 10 & 12', officialUrl: 'https://www.cbse.gov.in/', officialDomain: 'cbse.gov.in' },
    ],
  },
  {
    id: 'puducherry',
    name: 'Puducherry',
    category: 'ut',
    region: 'South India',
    classes: ['10', '12'],
    aliases: ['puducherry', 'pondicherry', 'karaikal', 'mahe', 'yanam'],
    summary: 'No separate UT board; schools follow CBSE or neighbouring state boards (TN DGE in Puducherry/Karaikal, Kerala in Mahé, AP in Yanam).',
    usesNationalFramework: true,
    boards: [
      { name: 'CBSE / Neighbouring State Board Pathway', shortName: 'CBSE / TN DGE', level: 'Class 10 & 12', officialUrl: 'https://dge.tn.gov.in/', officialDomain: 'dge.tn.gov.in' },
    ],
  },
];

export const ALL_INDIA_BOARDS: IndiaBoardJurisdiction[] = [
  ...NATIONAL_AND_INTL_BOARDS,
  ...STATE_BOARDS_DIRECTORY,
  ...UT_BOARDS_DIRECTORY,
];

/** 12 Rich, Genuinely Useful Dedicated Board Profile Pages (/boards/[slug]/) — Zero Thin Doorway Pages */
const BASE_DEDICATED_BOARD_PROFILES: DedicatedBoardProfile[] = [
  {
    slug: 'cbse',
    shortName: 'CBSE',
    fullName: 'Central Board of Secondary Education',
    jurisdiction: 'All India (National)',
    category: 'National',
    classesLabel: 'Class 10 & Class 12',
    officialUrl: 'https://www.cbse.gov.in/',
    officialDomain: 'cbse.gov.in',
    secondaryUrl: 'https://cbseacademic.nic.in/',
    secondaryDomain: 'cbseacademic.nic.in',
    secondaryLabel: 'Academic / SQP Portal',
    metaTitleCandidates: [
      'CBSE Official Profile 2026-27: Governance & Bylaws',
      'CBSE Board Registry: Regional Offices & Structure',
    ],
    metaDescription:
      'Official CBSE board governance profile (2026-27): statutory affiliation norms, Bhubaneswar & national regional offices, NCERT base, and exam bylaws.',
    h1: 'CBSE Board Official Profile (2026-27): Statutory Structure, Affiliation & Regional Offices',
    overview:
      'The Central Board of Secondary Education (CBSE) is India’s largest national school education board under the Ministry of Education. Using NCERT textbooks across Kendriya Vidyalayas, Jawahar Navodaya Vidyalayas, and thousands of private schools in India and abroad, CBSE aligns closely with JEE Main, NEET UG, and CUET UG syllabi.',
    examSystem: [
      { label: 'Conducting Body', value: 'Central Board of Secondary Education (New Delhi)' },
      { label: 'Curriculum Base', value: 'NCERT Textbooks & CBSE Academic Framework' },
      { label: 'Exam Timing', value: '10:30 AM – 1:30 PM (15-min reading time)' },
      { label: 'Question Mix (2026-27)', value: '50% Competency-Based, 20% MCQs, 30% Descriptive' },
      { label: 'Theory / Internal Split', value: '80+20 (Class 10 & Maths/Arts/Commerce) | 70+30 (Science Practicals)' },
    ],
    class10Details:
      'Class 10 covers 5 compulsory subjects (English/Language, Hindi/Regional Language, Mathematics Standard or Basic, Science, Social Science) plus optional skill subjects. Two-phase exam opportunities apply as announced for 2027.',
    class12Details:
      'Class 12 offers Science (PCM/PCB), Commerce, and Humanities streams. Students must pass Theory and Practical components separately with at least 33% in each.',
    passingCriteria:
      'Class 10: 33% aggregate (theory + internal assessment combined) per subject. Class 12: 33% separately in Theory and Practical/Internal Assessment in every subject.',
    gradingSystem:
      '9-point positional grading scale (A1 to E) awarded relative to peer performance; CBSE does not publish an official overall percentage or merit list.',
    keyResources: [
      { label: 'Full CBSE Board Exams 2027 Hub', href: '/cbse-board/' },
      { label: 'CBSE Class 10 & 12 Date Sheet 2027', href: '/cbse-board-date-sheet-class-10-12/' },
      { label: 'CBSE Sample Papers (SQP) 2026-27', href: '/cbse-sample-papers-class-10-12/' },
      { label: 'CBSE Best-of-5 Percentage Calculator', href: '/cbse-10th-12th-percentage-calculator/' },
    ],
    faqs: [
      { question: 'Which is the official website for CBSE board exams and sample papers?', answer: 'Main notifications, results, and circulars appear on cbse.gov.in (results at cbseresults.nic.in), while official syllabus and SQP PDFs are hosted on cbseacademic.nic.in.' },
      { question: 'What is the CBSE passing percentage for Class 10 and Class 12?', answer: 'Students need 33% combined marks (theory + internal) per subject in Class 10, and 33% separately in both theory and practical components in Class 12.' },
      { question: 'How does CBSE help with JEE Main, NEET UG, and CUET?', answer: 'CBSE directly follows NCERT textbooks, which serve as the core syllabus base for NTA examinations including JEE Main, NEET UG, and CUET UG.' },
    ],
  },
  {
    slug: 'icse',
    shortName: 'ICSE',
    fullName: 'Indian Certificate of Secondary Education (CISCE Class 10)',
    jurisdiction: 'All India (CISCE)',
    category: 'National',
    classesLabel: 'Class 10 (ICSE)',
    officialUrl: 'https://cisce.org/',
    officialDomain: 'cisce.org',
    metaTitleCandidates: [
      'CISCE ICSE Class 10 (2026-27): Syllabus, Pattern & Portal',
      'ICSE Board 2026-27: Class 10 Pattern, Passing & Results',
    ],
    metaDescription:
      'Complete CISCE ICSE Class 10 guide for 2026-27: official cisce.org website, Group I/II/III subject rules, 80+20 marking, passing marks, and results.',
    h1: 'CISCE ICSE Class 10 (2026-27): Syllabus, Subject Groups, Pattern & Results',
    overview:
      'ICSE (Indian Certificate of Secondary Education) is the Class 10 public examination conducted by the Council for the Indian School Certificate Examinations (CISCE). Known for its broad English-medium curriculum covering literature, sciences, humanities, and hands-on project work, ICSE prepares students for ISC, CBSE, and international pathways.',
    examSystem: [
      { label: 'Conducting Body', value: 'Council for the Indian School Certificate Examinations (CISCE)' },
      { label: 'Medium of Exam', value: 'English (except language papers)' },
      { label: 'Subject Structure', value: 'Group I (Compulsory), Group II (Electives), Group III (Skill/Applied)' },
      { label: 'Marking Split', value: '80% External + 20% Internal (Group I & II); 50+50 (Group III)' },
    ],
    class10Details:
      'Students study English (mandatory), a Second Language, History/Civics & Geography in Group I, plus electives from Mathematics, Science (Physics, Chemistry, Biology as separate papers), Economics, and Computer/Commercial Applications.',
    passingCriteria:
      '33% overall in a minimum of 5 subjects including English, plus meeting CISCE internal assessment/SUPW passing requirements.',
    gradingSystem:
      'Numeric grades from 1 (highest, 90–100%) to 9 (lowest); grades 1 to 7 denote pass status. Results are published online at cisce.org and via DigiLocker.',
    keyResources: [
      { label: 'CISCE Official Portal (cisce.org)', href: 'https://cisce.org/', external: true },
      { label: 'Compare with ISC Class 12', href: '/boards/isc/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
      { label: 'Courses After Class 10', href: '/courses-after-10th/' },
    ],
    faqs: [
      { question: 'What is the difference between ICSE and CISCE?', answer: 'CISCE is the governing examination council (board), while ICSE is the specific Class 10 examination it conducts. Class 12 under CISCE is called ISC.' },
      { question: 'Are Physics, Chemistry, and Biology separate papers in ICSE?', answer: 'Yes. Unlike CBSE Class 10 (which has one combined Science paper), ICSE tests Physics, Chemistry, and Biology separately and averages them under Science.' },
      { question: 'Is English mandatory to calculate ICSE percentage?', answer: 'Yes. Under CISCE best-of-5 conventions, English is compulsory alongside the highest four remaining subjects.' },
    ],
  },
  {
    slug: 'isc',
    shortName: 'ISC',
    fullName: 'Indian School Certificate (CISCE Class 12)',
    jurisdiction: 'All India (CISCE)',
    category: 'National',
    classesLabel: 'Class 12 (ISC)',
    officialUrl: 'https://cisce.org/',
    officialDomain: 'cisce.org',
    metaTitleCandidates: [
      'CISCE ISC Class 12 (2026-27): Syllabus, Pattern & Portal',
      'ISC Board 2026-27: Class 12 Passing Rules & Results',
    ],
    metaDescription:
      'Complete CISCE ISC Class 12 guide for 2026-27: official cisce.org portal, compulsory English + electives, 70+30 practicals, passing marks, and results.',
    h1: 'CISCE ISC Class 12 (2026-27): Syllabus, Marking Scheme, Passing Rules & Results',
    overview:
      'ISC (Indian School Certificate) is the Class 12 senior secondary examination conducted by CISCE. Recognized by all Indian universities, IITs, AIIMS, NLUs, and international institutions, ISC emphasizes analytical writing, comprehensive English literature, and strong laboratory assessments.',
    examSystem: [
      { label: 'Conducting Body', value: 'Council for the Indian School Certificate Examinations (CISCE)' },
      { label: 'Subjects Required', value: 'Compulsory English + 3, 4, or 5 Electives' },
      { label: 'Marking Split', value: '70+30 (Physics/Chem/Bio/CS) | 80+20 (Maths/Commerce/Humanities)' },
      { label: 'Official Result Portal', value: 'cisce.org / results.cisce.org / DigiLocker' },
    ],
    class12Details:
      'Students choose combinations across Science (Physics, Chemistry, Mathematics, Biology, CS), Commerce (Accounts, Commerce, Economics, Business Studies), and Humanities (History, Political Science, Psychology, Sociology).',
    passingCriteria:
      'Minimum 35% in each subject (Theory + Practical/Project combined) and passing grade in SUPW & Community Service in at least 4 subjects including English.',
    gradingSystem:
      'External grades 1–9 (1–6 pass with credit, 7 pass) alongside internal SUPW grades A–E. Best-of-4 percentage typically uses English + 3 highest electives.',
    keyResources: [
      { label: 'CISCE Official Website', href: 'https://cisce.org/', external: true },
      { label: 'ICSE Class 10 Guide', href: '/boards/icse/' },
      { label: 'Marks to Percentile Estimator (JEE/NEET)', href: '/tools/marks-percentile-estimator/' },
      { label: 'Courses After 12th Science', href: '/courses-after-12th-science/' },
    ],
    faqs: [
      { question: 'What is the minimum passing mark in ISC Class 12?', answer: 'Students must score at least 35% in at least four subjects including compulsory English, plus obtain a pass grade in SUPW & Community Service.' },
      { question: 'Are ISC students eligible for JEE Main, NEET UG, and CUET?', answer: 'Yes. ISC is a recognized Class 12 qualification accepted by NTA, JoSAA, MCC, NLUs, and all UGC-recognized universities across India.' },
    ],
  },
  {
    slug: 'nios',
    shortName: 'NIOS',
    fullName: 'National Institute of Open Schooling',
    jurisdiction: 'All India (Open Schooling)',
    category: 'National',
    classesLabel: 'Secondary (10th) & Sr. Secondary (12th)',
    officialUrl: 'https://www.nios.ac.in/',
    officialDomain: 'nios.ac.in',
    metaTitleCandidates: [
      'NIOS Board 2026-27: 10th & 12th Admission, Exams & ODE',
      'NIOS 2026-27: Secondary, Sr. Secondary & Official Portal',
    ],
    metaDescription:
      'Complete NIOS 2026-27 guide: Secondary (Class 10) and Senior Secondary (Class 12) streams, On-Demand Exams (ODE), TMA, passing marks, and equivalence.',
    h1: 'NIOS Board (2026-27): Secondary (10th), Senior Secondary (12th) & On-Demand Exams',
    overview:
      'The National Institute of Open Schooling (NIOS) is an autonomous board under the Ministry of Education, Government of India. It offers flexible schooling for learners unable to attend regular school, athletes, working youth, and students seeking subject improvement or Transfer of Credit (TOC).',
    examSystem: [
      { label: 'Conducting Body', value: 'National Institute of Open Schooling (Noida, Ministry of Education)' },
      { label: 'Admission Streams', value: 'Stream 1 (Public Exam), Stream 2 (Supplementary), Streams 3 & 4 (ODE)' },
      { label: 'Exam Cycles', value: 'April–May & October–November public exams + On-Demand Exams' },
      { label: 'Internal Component', value: 'Tutor Marked Assignments (TMA — 20% of theory marks)' },
    ],
    class10Details:
      'Secondary (Class 10) requires a minimum of 5 subjects (including at least 1 language) up to 7 subjects.',
    class12Details:
      'Senior Secondary (Class 12) requires 5 subjects (including 1–2 languages) and permits up to 7 subjects. Single-subject/dual-subject enrolment is also available.',
    passingCriteria:
      'Class 10: 33% aggregate (theory + TMA + practical). Class 12: 33% separately in Theory and Practical, plus 33% aggregate per subject.',
    gradingSystem:
      'Numerical marks with pass certificate issued via regional centres and DigiLocker. Recognized by UGC, AICTE, NTA (JEE Main/NEET/CUET), and state universities.',
    keyResources: [
      { label: 'NIOS Official Portal (nios.ac.in)', href: 'https://www.nios.ac.in/', external: true },
      { label: 'All-India Entrance Exams Directory', href: '/exams/' },
      { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
    ],
    faqs: [
      { question: 'Is NIOS equivalent to CBSE and State Boards for JEE, NEET, and jobs?', answer: 'Yes. NIOS is established by the Ministry of Education, Government of India, and its Secondary (10th) and Senior Secondary (12th) certificates are recognized as equivalent for higher education and government jobs.' },
      { question: 'What is the NIOS On-Demand Examination (ODE)?', answer: 'ODE allows eligible learners to book and appear for selected Secondary or Senior Secondary exams throughout the year at authorized test centres instead of waiting for April or October cycles.' },
    ],
  },
  {
    slug: 'odisha',
    shortName: 'Odisha Boards',
    fullName: 'BSE Odisha (10th HSC) & CHSE Odisha (+2)',
    jurisdiction: 'Odisha',
    category: 'State',
    classesLabel: 'Class 10 (HSC) & Class 12 (+2)',
    officialUrl: 'https://chseodisha.nic.in/',
    officialDomain: 'chseodisha.nic.in',
    secondaryUrl: 'https://www.bseodisha.ac.in/',
    secondaryDomain: 'bseodisha.ac.in',
    secondaryLabel: 'BSE Odisha (10th)',
    metaTitleCandidates: [
      'Odisha Board 2026-27: BSE 10th & CHSE +2 Guides & Dates',
      'BSE & CHSE Odisha 2026-27: Syllabus, Result & SAMS',
    ],
    metaDescription:
      'Complete Odisha state board hub for 2026-27: BSE Odisha 10th HSC, CHSE Odisha +2 admit card, timetable, 600-mark calculators, and SAMS admissions.',
    h1: 'Odisha State Boards (2026-27): BSE Odisha 10th HSC & CHSE Odisha +2',
    overview:
      'School board examinations in Odisha are governed by two separate statutory bodies: the Board of Secondary Education (BSE Odisha, Cuttack) for Class 10 HSC and the Council of Higher Secondary Education (CHSE Odisha, Bhubaneswar) for Class 12 (+2) across Science, Arts, Commerce, and Vocational streams.',
    examSystem: [
      { label: 'Class 10 Authority', value: 'Board of Secondary Education (BSE Odisha) — bseodisha.ac.in' },
      { label: 'Class 12 Authority', value: 'Council of Higher Secondary Education (CHSE Odisha) — chseodisha.nic.in' },
      { label: 'Admission Portal', value: 'SAMS Odisha (+2 Junior Colleges & +3 Degree Colleges)' },
      { label: 'Total Marks', value: '600 Marks for both HSC (6×100) & CHSE +2 (incl. 4th Optional)' },
    ],
    class10Details:
      'BSE Odisha HSC tests 6 compulsory subjects (600 marks) with A1–F grading and 33% aggregate pass criteria (198/600).',
    class12Details:
      'CHSE Odisha +2 evaluates 600 marks across MIL, English, 3 electives, and 1 4th Optional subject (which can substitute a failed elective under board substitution rules).',
    passingCriteria:
      '33% overall minimum; CHSE +2 requires separate passing in Theory and Practical papers for lab-based subjects.',
    gradingSystem:
      'Division classification: 1st Division (≥60%), 2nd Division (≥45%), 3rd Division (≥33%), plus paper-wise grades.',
    keyResources: [
      { label: 'Full CHSE & BSE Odisha Hub', href: '/chse-board/' },
      { label: 'CHSE +2 Admit Card 2027 News', href: '/news/chse-odisha-admit-card-2027-released/' },
      { label: 'BSE & CHSE 600-Mark % Calculator', href: '/bse-chse-odisha-percentage-calculator/' },
      { label: 'SAMS Odisha +3 Admission Guide', href: '/sams-odisha-plus-3-admission/' },
    ],
    faqs: [
      { question: 'Where do Odisha students check BSE 10th and CHSE +2 updates?', answer: 'Official HSC (10th) notices appear at bseodisha.ac.in, CHSE +2 notices at chseodisha.nic.in, and Higher Secondary/Degree admissions run through samsodisha.gov.in.' },
      { question: 'How is the 4th Optional subject counted in CHSE Odisha +2?', answer: 'Out of 600 marks, if a candidate fails one elective subject, a passing score in the 4th Optional subject can replace the failed elective according to CHSE rules.' },
    ],
  },
  {
    slug: 'maharashtra',
    shortName: 'MSBSHSE',
    fullName: 'Maharashtra State Board (SSC & HSC)',
    jurisdiction: 'Maharashtra',
    category: 'State',
    classesLabel: 'Class 10 (SSC) & Class 12 (HSC)',
    officialUrl: 'https://mahahsscboard.in/',
    officialDomain: 'mahahsscboard.in',
    metaTitleCandidates: [
      'Maharashtra Board 2026-27: MSBSHSE SSC & HSC Guide',
      'MSBSHSE 2026-27: Class 10 & 12 Pattern & Official Site',
    ],
    metaDescription:
      'Maharashtra Board (MSBSHSE) 2026-27 guide: SSC Class 10 & HSC Class 12 pattern, 35% passing rule, mahahsscboard.in portal, and official results.',
    h1: 'Maharashtra State Board MSBSHSE (2026-27): SSC (10th) & HSC (12th)',
    overview:
      'The Maharashtra State Board of Secondary and Higher Secondary Education (MSBSHSE, Pune) conducts SSC (Class 10) and HSC (Class 12) examinations across nine divisional boards including Pune, Mumbai, Nagpur, Nashik, and Chhatrapati Sambhajinagar.',
    examSystem: [
      { label: 'Conducting Body', value: 'MSBSHSE, Pune (9 Divisional Boards)' },
      { label: 'Exams Conducted', value: 'SSC (Class 10) & HSC (Class 12)' },
      { label: 'Textbook Authority', value: 'Balbharati (Maharashtra State Bureau)' },
      { label: 'Official Website', value: 'mahahsscboard.in (Results: mahresult.nic.in)' },
    ],
    passingCriteria: 'Minimum 35% aggregate in each subject (Theory + Practical/Internal combined under board rules).',
    gradingSystem: 'Distinction (≥75%), First Class (60–74.99%), Second Class (45–59.99%), Pass Class (35–44.99%).',
    keyResources: [
      { label: 'Official Portal (mahahsscboard.in)', href: 'https://mahahsscboard.in/', external: true },
      { label: 'JEE Main 2027 Hub', href: '/exams/jee-main-2027/' },
      { label: 'NEET UG 2027 Hub', href: '/exams/neet-ug-2027/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
    ],
    faqs: [
      { question: 'What is the passing percentage in Maharashtra SSC and HSC?', answer: 'Students must score at least 35% per subject to pass both SSC (Class 10) and HSC (Class 12) under MSBSHSE norms.' },
      { question: 'Which textbooks apply to Maharashtra State Board exams?', answer: 'MSBSHSE prescribes Balbharati textbooks for both SSC and HSC streams across Marathi, English, Hindi, and Urdu media.' },
    ],
  },
  {
    slug: 'bihar',
    shortName: 'BSEB',
    fullName: 'Bihar School Examination Board (Matric & Inter)',
    jurisdiction: 'Bihar',
    category: 'State',
    classesLabel: 'Class 10 (Matric) & Class 12 (Inter)',
    officialUrl: 'https://biharboardonline.bihar.gov.in/',
    officialDomain: 'biharboardonline.bihar.gov.in',
    metaTitleCandidates: [
      'Bihar Board BSEB 2026-27: Matric & Inter Guide & Site',
      'BSEB Bihar Board 2026-27: Pattern, Passing & Portal',
    ],
    metaDescription:
      'Bihar Board (BSEB) 2026-27 guide: Class 10 Matric and Class 12 Intermediate pattern (50% objective MCQs), passing marks, and official website.',
    h1: 'Bihar Board BSEB (2026-27): Matric (Class 10) & Intermediate (Class 12)',
    overview:
      'The Bihar School Examination Board (BSEB, Patna) is known for running one of India’s earliest annual board exam and result calendars for Matric (Class 10) and Intermediate (Class 12), featuring a distinctive 50% objective OMR question format.',
    examSystem: [
      { label: 'Conducting Body', value: 'Bihar School Examination Board (Patna)' },
      { label: 'Question Pattern', value: '50% Objective OMR MCQs + 50% Subjective Questions' },
      { label: 'Exams Conducted', value: 'Annual Matric (Class 10) & Intermediate (Class 12)' },
      { label: 'Official Website', value: 'biharboardonline.bihar.gov.in' },
    ],
    passingCriteria:
      'Generally 30% minimum in theory for Matric and 33% in subjects with theory/practical components (verify current BSEB notification per paper).',
    gradingSystem: '1st Division (≥60% / 300+ out of 500), 2nd Division (≥45%), 3rd Division (≥30%/33%).',
    keyResources: [
      { label: 'Official BSEB Portal', href: 'https://biharboardonline.bihar.gov.in/', external: true },
      { label: 'All-India Exams Directory', href: '/exams/' },
      { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
    ],
    faqs: [
      { question: 'How many objective questions appear in BSEB board papers?', answer: 'BSEB allocates 50% of marks to objective MCQs answered on OMR sheets alongside 50% subjective questions.' },
      { question: 'Where are official Bihar Board Matric and Inter results released?', answer: 'Results are published on BSEB’s official portals linked from biharboardonline.bihar.gov.in.' },
    ],
  },
  {
    slug: 'up',
    shortName: 'UPMSP',
    fullName: 'UP Board (Uttar Pradesh Madhyamik Shiksha Parishad)',
    jurisdiction: 'Uttar Pradesh',
    category: 'State',
    classesLabel: 'Class 10 & Class 12',
    officialUrl: 'https://upmsp.edu.in/',
    officialDomain: 'upmsp.edu.in',
    metaTitleCandidates: [
      'UP Board UPMSP 2026-27: Class 10 & 12 Syllabus & Site',
      'UPMSP UP Board 2026-27: Exam Pattern & Passing Marks',
    ],
    metaDescription:
      'UP Board (UPMSP) 2026-27 guide: official upmsp.edu.in website, NCERT-based syllabus, 20-mark OMR Class 10 pattern, passing rules, and results.',
    h1: 'UP Board UPMSP (2026-27): High School (10th) & Intermediate (12th)',
    overview:
      'Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP, Prayagraj) is the largest school examination board in India by student enrolment, conducting High School (Class 10) and Intermediate (Class 12) exams using an NCERT-aligned curriculum.',
    examSystem: [
      { label: 'Conducting Body', value: 'UPMSP (Prayagraj)' },
      { label: 'Curriculum Base', value: 'NCERT-aligned UP Board Syllabus' },
      { label: 'Class 10 Split', value: '20 OMR MCQs + 50 Descriptive + 30 Internal Assessment' },
      { label: 'Official Website', value: 'upmsp.edu.in' },
    ],
    passingCriteria: '33% minimum per subject across High School (Class 10) and Intermediate (Class 12).',
    gradingSystem: 'Grade & division system published on upmsp.edu.in / upresults.nic.in.',
    keyResources: [
      { label: 'Official UPMSP Website', href: 'https://upmsp.edu.in/', external: true },
      { label: 'CUET UG 2027 Hub', href: '/exams/cuet-ug-2027/' },
      { label: 'JEE Main 2027 Hub', href: '/exams/jee-main-2027/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
    ],
    faqs: [
      { question: 'Does UP Board follow NCERT syllabus?', answer: 'Yes. UPMSP follows an NCERT-based syllabus for major Science, Mathematics, Commerce, and Humanities subjects in Classes 9 to 12.' },
      { question: 'Where can students download UPMSP syllabus and model papers?', answer: 'Official subject-wise syllabus PDFs and model papers are published directly on upmsp.edu.in.' },
    ],
  },
  {
    slug: 'west-bengal',
    shortName: 'WBBSE & WBCHSE',
    fullName: 'West Bengal Board (Madhyamik & Higher Secondary)',
    jurisdiction: 'West Bengal',
    category: 'State',
    classesLabel: 'Class 10 (WBBSE) & Class 12 (WBCHSE)',
    officialUrl: 'https://wbchse.wb.gov.in/',
    officialDomain: 'wbchse.wb.gov.in',
    secondaryUrl: 'https://wbbse.wb.gov.in/',
    secondaryDomain: 'wbbse.wb.gov.in',
    secondaryLabel: 'WBBSE (Class 10)',
    metaTitleCandidates: [
      'West Bengal Board 2026-27: WBBSE 10th & WBCHSE 12th',
      'WBBSE & WBCHSE 2026-27: Official Portals & Guide',
    ],
    metaDescription:
      'West Bengal board guide for 2026-27: WBBSE Madhyamik (Class 10) and WBCHSE Uccha Madhyamik (Class 12) official sites, grading, and passing rules.',
    h1: 'West Bengal Boards (2026-27): WBBSE Madhyamik (10th) & WBCHSE HS (12th)',
    overview:
      'In West Bengal, Class 10 Madhyamik Pariksha is administered by WBBSE (West Bengal Board of Secondary Education), while Class 11–12 Uccha Madhyamik (Higher Secondary) is governed by WBCHSE (West Bengal Council of Higher Secondary Education), which has transitioned Higher Secondary into a modern semester framework.',
    examSystem: [
      { label: 'Class 10 Board', value: 'WBBSE — wbbse.wb.gov.in (Madhyamik Pariksha)' },
      { label: 'Class 12 Council', value: 'WBCHSE — wbchse.wb.gov.in (Uccha Madhyamik)' },
      { label: 'Total Marks', value: '700 (Madhyamik: 7×100) | 500 Best-of-5 (HS)' },
      { label: 'Result Portal', value: 'wbresults.nic.in / Official Board Portals' },
    ],
    passingCriteria: 'WBBSE Madhyamik: 25% per paper (subject aggregate criteria apply). WBCHSE HS: 30% separately in Theory & Practical/Project components.',
    gradingSystem: 'AA (90–100), A+ (80–89), A (60–79), B+ (45–59), B (35–44), C (25–34 / 30–34 per board norms), D (Disqualified).',
    keyResources: [
      { label: 'WBCHSE Official Site (Class 12)', href: 'https://wbchse.wb.gov.in/', external: true },
      { label: 'WBBSE Official Site (Class 10)', href: 'https://wbbse.wb.gov.in/', external: true },
      { label: 'All-India Boards Hub', href: '/boards/' },
      { label: 'All-India Exams Directory', href: '/exams/' },
    ],
    faqs: [
      { question: 'What is the difference between WBBSE and WBCHSE?', answer: 'WBBSE conducts Class 10 Madhyamik exams, whereas WBCHSE governs Class 11 and Class 12 Higher Secondary (Uccha Madhyamik) exams in West Bengal.' },
      { question: 'What is the passing mark for WBCHSE Class 12?', answer: 'Candidates need at least 30% marks in theory and practical/project components according to WBCHSE regulations.' },
    ],
  },
  {
    slug: 'tamil-nadu',
    shortName: 'TN DGE',
    fullName: 'Tamil Nadu Directorate of Government Examinations',
    jurisdiction: 'Tamil Nadu',
    category: 'State',
    classesLabel: 'Class 10 (SSLC) & Class 12 (HSC)',
    officialUrl: 'https://dge.tn.gov.in/',
    officialDomain: 'dge.tn.gov.in',
    metaTitleCandidates: [
      'Tamil Nadu Board 2026-27: TN DGE SSLC & +2 HSC Guide',
      'TN DGE 2026-27: Class 10 & 12 Official Site & Marks',
    ],
    metaDescription:
      'Tamil Nadu Board (TN DGE) 2026-27 guide: SSLC Class 10 & HSC +2 pattern, 600-mark system, 35% passing rule, and official dge.tn.gov.in portal.',
    h1: 'Tamil Nadu State Board TN DGE (2026-27): SSLC (10th) & HSC (+1/+2)',
    overview:
      'The Directorate of Government Examinations (DGE), Tamil Nadu conducts SSLC (Class 10) and Higher Secondary (+1 and +2) public examinations for state board schools in Tamil Nadu and participating regions of Puducherry.',
    examSystem: [
      { label: 'Conducting Body', value: 'Directorate of Government Examinations (Chennai)' },
      { label: 'Exams Conducted', value: 'SSLC (Class 10) & HSC +1 / +2 (Classes 11 & 12)' },
      { label: 'Total Marks', value: '500 (SSLC) | 600 (HSC — 6 × 100)' },
      { label: 'Official Website', value: 'dge.tn.gov.in (Results: tnresults.nic.in)' },
    ],
    passingCriteria: '35 marks out of 100 per subject (minimum theory and practical thresholds apply for lab subjects).',
    gradingSystem: 'Numeric marks + overall percentage; Class 12 HSC scores serve directly for TNEA engineering and state university admissions.',
    keyResources: [
      { label: 'Official TN DGE Portal', href: 'https://dge.tn.gov.in/', external: true },
      { label: 'NEET UG 2027 Hub', href: '/exams/neet-ug-2027/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
      { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
    ],
    faqs: [
      { question: 'What is the passing mark in Tamil Nadu SSLC and HSC?', answer: 'Students must obtain a minimum of 35 marks out of 100 in each subject, meeting prescribed theory thresholds where practicals exist.' },
      { question: 'Are Puducherry students covered by Tamil Nadu State Board?', answer: 'Many schools in Puducherry and Karaikal regions follow the Tamil Nadu DGE syllabus and public examinations alongside CBSE-affiliated schools.' },
    ],
  },
  {
    slug: 'karnataka',
    shortName: 'KSEAB',
    fullName: 'Karnataka School Examination and Assessment Board',
    jurisdiction: 'Karnataka',
    category: 'State',
    classesLabel: 'Class 10 (SSLC) & Class 12 (PUC)',
    officialUrl: 'https://kseab.karnataka.gov.in/',
    officialDomain: 'kseab.karnataka.gov.in',
    metaTitleCandidates: [
      'Karnataka Board KSEAB 2026-27: SSLC & 2nd PUC Guide',
      'KSEAB Karnataka 2026-27: Official Site & Exam Rules',
    ],
    metaDescription:
      'Karnataka KSEAB 2026-27 guide (merged KSEEB & DPUE): SSLC Class 10 & 2nd PUC Class 12 official portal, 3-exam pattern, passing marks, and results.',
    h1: 'Karnataka Board KSEAB (2026-27): SSLC (10th) & 2nd PUC (12th)',
    overview:
      'The Karnataka School Examination and Assessment Board (KSEAB) was established by merging KSEEB (SSLC) and DPUE (Pre-University Education) into one unified authority governing both Class 10 SSLC and Class 12 II PUC examinations across Karnataka.',
    examSystem: [
      { label: 'Conducting Body', value: 'KSEAB (unified successor to KSEEB & DPUE)' },
      { label: 'Exams Conducted', value: 'SSLC (Class 10) & II PUC (Class 12)' },
      { label: 'Improvement System', value: 'Multiple annual exam opportunities (Exam 1, 2 & 3)' },
      { label: 'Official Website', value: 'kseab.karnataka.gov.in (Results: karresults.nic.in)' },
    ],
    passingCriteria: 'Minimum 35% aggregate in each subject with required minimum external theory score as notified by KSEAB.',
    gradingSystem: 'SSLC awards grades A+ to C+; II PUC publishes exact subject marks and percentage used for KCET/COMEDK admissions.',
    keyResources: [
      { label: 'Official KSEAB Website', href: 'https://kseab.karnataka.gov.in/', external: true },
      { label: 'All-India Exams Directory', href: '/exams/' },
      { label: 'All-India Boards Hub', href: '/boards/' },
      { label: 'National Scholarship Portal (NSP)', href: '/national-scholarship-portal/' },
    ],
    faqs: [
      { question: 'Did KSEEB and DPUE merge into KSEAB?', answer: 'Yes. Karnataka combined KSEEB (SSLC) and DPUE (PUC) into the Karnataka School Examination and Assessment Board (KSEAB), hosted at kseab.karnataka.gov.in.' },
      { question: 'Where are Karnataka SSLC and 2nd PUC results released?', answer: 'Official scorecards are published at karresults.nic.in and announcements appear on kseab.karnataka.gov.in.' },
    ],
  },
  {
    slug: 'kerala',
    shortName: 'Kerala Boards',
    fullName: 'Kerala Pareeksha Bhavan (SSLC) & DHSE Kerala (+2)',
    jurisdiction: 'Kerala',
    category: 'State',
    classesLabel: 'Class 10 (SSLC) & Class 12 (DHSE)',
    officialUrl: 'https://www.dhsekerala.gov.in/',
    officialDomain: 'dhsekerala.gov.in',
    secondaryUrl: 'https://pareekshabhavan.kerala.gov.in/',
    secondaryDomain: 'pareekshabhavan.kerala.gov.in',
    secondaryLabel: 'Pareeksha Bhavan (SSLC)',
    metaTitleCandidates: [
      'Kerala Board 2026-27: SSLC & DHSE Plus Two (+2) Guide',
      'Kerala SSLC & DHSE 2026-27: Official Portals & Grades',
    ],
    metaDescription:
      'Kerala State Board 2026-27 guide: Pareeksha Bhavan SSLC (Class 10) and DHSE Kerala Plus One/Plus Two (Class 12) official portals, grading & results.',
    h1: 'Kerala State Boards (2026-27): Pareeksha Bhavan SSLC & DHSE Plus Two (+2)',
    overview:
      'Kerala operates two primary state examination authorities: Kerala Pareeksha Bhavan (Commissioner for Government Examinations) for SSLC (Class 10), and the Directorate of Higher Secondary Education (DHSE Kerala) for Plus One (Class 11) and Plus Two (Class 12).',
    examSystem: [
      { label: 'Class 10 Authority', value: 'Kerala Pareeksha Bhavan — pareekshabhavan.kerala.gov.in' },
      { label: 'Class 11–12 Authority', value: 'DHSE Kerala — dhsekerala.gov.in' },
      { label: 'SSLC Grading', value: '9-point grading (A+ to E; D+ minimum for higher studies)' },
      { label: 'HS Assessment', value: 'Plus One + Plus Two combined score (TE + CE + PE)' },
    ],
    passingCriteria: 'SSLC: Minimum D+ grade in every paper for higher studies eligibility. Higher Secondary: 30% minimum across combined components.',
    gradingSystem: '9-point alphabetical scale: A+ (90–100), A (80–89), B+ (70–79), B (60–69), C+ (50–59), C (40–49), D+ (30–39), D (20–29), E (<20).',
    keyResources: [
      { label: 'DHSE Kerala Official Portal', href: 'https://www.dhsekerala.gov.in/', external: true },
      { label: 'Kerala Pareeksha Bhavan Portal', href: 'https://pareekshabhavan.kerala.gov.in/', external: true },
      { label: 'All-India Boards Hub', href: '/boards/' },
      { label: 'All-India Exams Directory', href: '/exams/' },
    ],
    faqs: [
      { question: 'Which bodies conduct Kerala SSLC and Plus Two exams?', answer: 'Kerala Pareeksha Bhavan conducts SSLC (Class 10), while DHSE Kerala manages Higher Secondary (Plus One & Plus Two).' },
      { question: 'What grade is required to pass Kerala SSLC for Plus One admission?', answer: 'Students must achieve at least a D+ grade (30–39%) in every subject to qualify for regular higher secondary admission.' },
    ],
  },
];

export const DEDICATED_BOARD_PROFILES: DedicatedBoardProfile[] = [
  ...BASE_DEDICATED_BOARD_PROFILES,
  ...EXTRA_BOARD_PROFILES,
];

export function getDedicatedBoardBySlug(slug: string): DedicatedBoardProfile | undefined {
  return DEDICATED_BOARD_PROFILES.find((b) => b.slug === slug);
}

export const BOARD_REGIONS: IndiaRegion[] = [
  'North India',
  'South India',
  'East India',
  'West India',
  'Central India',
  'Northeast India',
];
