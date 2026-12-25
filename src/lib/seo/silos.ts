import type { FaqItem } from '@/lib/schema/jsonld';
import type { BreadcrumbItem } from '@/lib/schema/jsonld';
import { buildCanonical } from './meta';
import type { UnifiedFlatPage } from './pillars';

export interface SiloParent {
  slug: string;
  name: string;
}

export interface SiloPageProfile {
  siloKey: string;
  siloName: string;
  breadcrumbs: BreadcrumbItem[];
  topicKeywords: string[];
  overviewSummary: string;
  siloSpokeSlugs: string[];
  faqs: FaqItem[];
}

interface SiloGroupConfig {
  key: string;
  parent: SiloParent;
  spokes: string[];
  clusterTerms: string[];
}

const SILO_GROUPS: SiloGroupConfig[] = [
  {
    key: 'engineering',
    parent: { slug: 'engineering-colleges-odisha', name: 'Engineering Colleges Odisha' },
    spokes: [
      'engineering-colleges-odisha',
      'btech-colleges-odisha',
      'private-engineering-colleges-odisha',
      'government-engineering-colleges-odisha',
      'ojee-engineering-colleges-odisha',
      'btech-colleges-odisha-low-fees',
      'top-10-engineering-colleges-in-odisha',
      'top-mtech-colleges-in-odisha',
      'polytechnic-colleges-in-odisha',
      'top-diploma-colleges-in-odisha',
      'top-diploma-colleges-in-bhubaneswar',
      'barch-colleges-in-odisha',
      'odisha-btech-cutoff-jee-main',
      'ojee-counselling-odisha',
    ],
    clusterTerms: [
      'btech fees structure',
      'jee main home state cutoff',
      'ojee counselling rank',
      'nirf engineering rank',
      'govt vs private btech roi',
      'highest & average placement package',
    ],
  },
  {
    key: 'management',
    parent: { slug: 'mba-colleges-odisha', name: 'MBA & Management Odisha' },
    spokes: [
      'mba-colleges-odisha',
      'mba-colleges-odisha-low-fees',
      'ojee-mba-colleges-odisha',
      'top-bba-colleges-in-odisha',
    ],
    clusterTerms: [
      'mba pgdm fees & roi',
      'cat xat xgmt cmat cutoff',
      'ojee mba participating colleges',
      'average & highest placement lpa',
      'bba direct & merit admission',
    ],
  },
  {
    key: 'medical',
    parent: { slug: 'medical-colleges-odisha', name: 'Medical & Health Sciences Odisha' },
    spokes: [
      'medical-colleges-odisha',
      'odisha-mbbs-seat-matrix',
      'government-medical-colleges-odisha',
      'private-medical-colleges-odisha',
      'odisha-neet-ug-counselling',
      'bpharm-colleges-in-odisha',
      'bsc-nursing-colleges-in-odisha',
      'dental-colleges-in-odisha',
      'paramedical-colleges-in-odisha',
    ],
    clusterTerms: [
      'neet ug 85% state quota',
      'mbbs govt vs deemed fees',
      'bds bpharm nursing eligibility',
      'nmc & pci approved institutes',
      'ojee medical & pharmacy counselling',
    ],
  },
  {
    key: 'computing',
    parent: { slug: 'mca-colleges-odisha', name: 'MCA & BCA Colleges Odisha' },
    spokes: [
      'mca-colleges-odisha',
      'bca-colleges-odisha',
    ],
    clusterTerms: [
      'ojee mca rank cutoff',
      'nimcet & cpet mca seats',
      'bca fees & eligibility +2',
      'it & software placement stats',
    ],
  },
  {
    key: 'general-top',
    parent: { slug: 'colleges-odisha', name: 'Colleges in Odisha' },
    spokes: [
      'colleges-odisha',
      'government-colleges-odisha',
      'private-colleges-odisha',
      'autonomous-colleges-odisha',
      'universities-odisha',
      'bsc-colleges-odisha',
      'government-degree-colleges-odisha',
      'top-10-colleges-in-odisha',
      'top-10-private-colleges-in-odisha',
      'nirf-ranked-colleges-in-odisha',
      'top-private-universities-in-odisha',
      'top-government-universities-in-odisha',
      'top-bcom-colleges-in-odisha',
      'top-ba-colleges-in-odisha',
      'top-womens-colleges-in-odisha',
      'best-placement-colleges-in-odisha',
      'law-colleges-in-odisha',
      'agriculture-colleges-in-odisha',
      'bed-colleges-in-odisha',
      'hotel-management-colleges-in-odisha',
      'sams-odisha-plus-3-admission',
      'ossp-odisha-scholarship-portal',
    ],
    clusterTerms: [
      'verified fees & naac grade',
      'nirf rankings odisha',
      'sams +3 merit & cutoff',
      'ossp scholarship & tfw waiver',
      'placement packages & official links',
    ],
  },
  {
    key: 'cities',
    parent: { slug: 'colleges-odisha', name: 'Odisha City Education Hubs' },
    spokes: [
      'colleges-bhubaneswar',
      'colleges-cuttack',
      'colleges-rourkela',
      'colleges-sambalpur',
      'colleges-berhampur',
      'colleges-balasore',
      'colleges-puri',
    ],
    clusterTerms: [
      'city-wise govt & private colleges',
      'course fees & placements',
      'hostel & campus infrastructure',
      'official college websites',
    ],
  },
];

const CITY_SUB_SPOKES: Record<string, string[]> = {
  'colleges-bhubaneswar': ['btech/bhubaneswar', 'mba/bhubaneswar', 'mca/bhubaneswar', 'bca/bhubaneswar'],
  'colleges-cuttack': ['engineering/cuttack', 'law-colleges-in-odisha', 'medical-colleges-odisha'],
  'colleges-rourkela': ['engineering/rourkela', 'government-engineering-colleges-odisha'],
  'colleges-sambalpur': ['engineering/sambalpur', 'mba-colleges-odisha', 'medical-colleges-odisha'],
  'colleges-berhampur': ['engineering/berhampur', 'medical-colleges-odisha', 'universities-odisha'],
};

function findSiloGroup(slug: string): SiloGroupConfig {
  for (const group of SILO_GROUPS) {
    if (group.spokes.includes(slug)) return group;
  }
  return SILO_GROUPS[4];
}

export function buildHubSiloProfile(
  page: UnifiedFlatPage,
  stats: {
    collegeCount: number;
    govtCount: number;
    pvtCount: number;
    topCollegeNames: string[];
    currentYear: number;
    academicSession: string;
  },
): SiloPageProfile {
  const group = findSiloGroup(page.slug);
  const canonical = buildCanonical(`/${page.slug}/`);
  const isRootParent = page.slug === group.parent.slug;

  const breadcrumbs: BreadcrumbItem[] = isRootParent
    ? [
        { name: 'Home', url: buildCanonical('/') },
        { name: page.label, url: canonical },
      ]
    : [
        { name: 'Home', url: buildCanonical('/') },
        { name: group.parent.name, url: buildCanonical(`/${group.parent.slug}/`) },
        { name: page.label, url: canonical },
      ];

  const topicKeywords = Array.from(
    new Set([
      page.primaryKeyword,
      ...page.secondaryKeywords,
      ...group.clusterTerms.map((term) => `${page.label.toLowerCase()} ${term}`),
    ]),
  ).slice(0, 12);

  const cityExtra = CITY_SUB_SPOKES[page.slug] || [];
  const rawSpokes = isRootParent
    ? group.spokes
    : [group.parent.slug, ...cityExtra, ...group.spokes.slice(0, 8)];

  const siloSpokeSlugs = Array.from(
    new Set([...rawSpokes, ...page.spokeLinks.map((s) => s.replace(/^\/|\/$/g, ''))]),
  )
    .filter((slug) => slug && slug !== page.slug)
    .slice(0, isRootParent ? 18 : 10);

  const topNamesPreview =
    stats.topCollegeNames.length > 0
      ? stats.topCollegeNames.slice(0, 4).join(', ')
      : 'verified Odisha institutions';

  const overviewSummary =
    page.editorialNote ||
    `${page.label} covers ${stats.collegeCount} verified Odisha institutions (${stats.govtCount} Government/Public and ${stats.pvtCount} Private/Deemed), including ${topNamesPreview}. Review ${stats.academicSession} course fees, ${page.defaultExams.join(', ')} admission channels, NAAC and NIRF status, and official portals below.`;

  const portalDomain = /medical|mbbs|neet|nursing/i.test(page.slug)
    ? 'mcc.nic.in (15% AIQ) and ojee.nic.in / dmetodisha.in (85% State Quota)'
    : /diploma|polytechnic/i.test(page.slug)
      ? 'skill.samsodisha.gov.in (SAMS Odisha Diploma / DTE&T under SCTE&VT norms)'
      : /sams|\+3|ba-|bcom|bsc|degree|autonomous/i.test(page.slug)
        ? 'samsodisha.gov.in (SAMS +3 / CPET) and scholarship.odisha.gov.in'
        : 'ojee.nic.in, josaa.nic.in, and samsodisha.gov.in';

  const hasGeoInLabel = /\b(odisha|bhubaneswar|cuttack|rourkela|sambalpur|berhampur|balasore|puri)\b/i.test(
    page.label,
  );
  const scopedLabel = hasGeoInLabel ? page.label : `${page.label} in Odisha`;

  const faqs: FaqItem[] =
    page.slug === 'top-diploma-colleges-in-bhubaneswar'
      ? [
          {
            question: `Which are the best government and private diploma colleges in Bhubaneswar (${stats.academicSession})?`,
            answer: `Government Polytechnic, Bhubaneswar (Chandrasekharpur) leads public polytechnic admissions with ~₹17.70K total 3-year fees and campus packages up to ₹4.75 LPA. Leading private and university options in Bhubaneswar include Trident Academy, EAST (Phulnakhara), GITAM (Gangapada), GIET (Baniatangi), GIFT Autonomous, GEC Autonomous, C.V. Raman Global University (CGU), CEB, and Bhubaneswar Polytechnic.`,
          },
          {
            question: `What are the total 3-year fees for diploma engineering in Bhubaneswar (${stats.academicSession})?`,
            answer: `At Government Polytechnic, Bhubaneswar, verified total diploma fees stand around ₹17.70K as per State Government norms. Across verified private polytechnics in Bhubaneswar, total 3-year tuition ranges from ~₹79.50K (EAST and GITAM Bhubaneswar) to ₹1.20L+ (GIET Baniatangi) and private/university schedules.`,
          },
          {
            question: `How do admissions work for top diploma colleges in Bhubaneswar via SAMS Odisha?`,
            answer: `There is no separate state entrance exam for 1st-year Diploma admission in Bhubaneswar. Class 10 (BSE HSC / CBSE / ICSE) students with at least 35% aggregate apply online through skill.samsodisha.gov.in (DTE&T Odisha), where seats are allotted by 10th percentage and reservation category. +2 Science and ITI graduates can enter 2nd-year Diploma via SAMS Lateral Entry.`,
          },
          {
            question: 'Which diploma engineering branches are available at Bhubaneswar polytechnics?',
            answer: 'AICTE-approved and SCTE&VT-affiliated institutes across Bhubaneswar offer 3-year diplomas in Civil Engineering, Mechanical Engineering, Electrical Engineering, Electronics & Telecommunication, and Computer Science & Engineering, plus specialized streams at university polytechnic wings.',
          },
          {
            question: 'Can diploma graduates from Bhubaneswar get lateral entry into B.Tech colleges?',
            answer: 'Yes. After passing an SCTE&VT-recognized 3-year engineering diploma, students appear in OJEE (B.Tech Lateral Entry) on ojee.nic.in to join 2nd-year (3rd semester) B.Tech directly at OUTR Bhubaneswar, C.V. Raman Global University, GIFT, GEC, Trident, and other state engineering colleges.',
          },
        ]
      : /diploma|polytechnic/i.test(page.slug)
        ? [
            {
              question: `Which colleges lead ${scopedLabel} (${stats.currentYear})?`,
              answer: `${topNamesPreview} lead the ${stats.collegeCount} verified institutions listed under ${page.label} (${stats.govtCount} Government and ${stats.pvtCount} Private). Compare verified 3-year diploma fees, SAMS Odisha channels, and campus locations in the directory above.`,
            },
            {
              question: `How are diploma and polytechnic seats allotted in Odisha (${stats.academicSession})?`,
              answer: `Admissions across SCTE&VT-affiliated polytechnics run centrally on ${portalDomain} without a separate entrance test for 1st-year Class 10 entry (minimum 35% aggregate in Class 10). ITI and +2 Science pass-outs apply under 2nd-year Lateral Entry on the same SAMS portal.`,
            },
            {
              question: `What scholarships cover polytechnic students in Odisha (${stats.academicSession})?`,
              answer: `Government polytechnic fees stay sharply subsidized (₹17.70K at GP Bhubaneswar), and eligible SC/ST/OBC/SEBC, minority, and construction-worker wards studying in Govt or Private polytechnics can apply for Post-Matric and Nirman Shramik scholarships on scholarship.odisha.gov.in (OSSP).`,
            },
          ]
        : [
            {
              question: `Which top colleges lead ${scopedLabel} (${stats.currentYear})?`,
              answer: `${topNamesPreview} lead the ${stats.collegeCount} verified institutions listed under ${page.label} (${stats.govtCount} Government/Public and ${stats.pvtCount} Private/Deemed). Compare official NIRF 2025 ranks, NAAC grades, and branch-wise tuition fees across these campuses in the comparison table above.`,
            },
            {
              question: `How are seats allotted for ${scopedLabel} (${stats.academicSession})?`,
              answer: `Admissions across ${page.label} run through ${page.defaultExams.join(', ')} merit lists and centralized counselling on ${portalDomain}. Candidates must track official round-wise seat allotment and document verification notices before locking choices.`,
            },
            {
              question: `What tuition fee waivers and scholarships apply to ${page.label}?`,
              answer: `Government seats keep total fees sharply lower than private deemed institutions, and eligible Odisha students can claim Tuition Fee Waiver (TFW) seats under OJEE alongside e-Medhabruti, Post-Matric, and Central Sector grants on scholarship.odisha.gov.in (OSSP) and scholarships.gov.in (NSP).`,
            },
          ];

  return {
    siloKey: group.key,
    siloName: group.parent.name,
    breadcrumbs,
    topicKeywords,
    overviewSummary,
    siloSpokeSlugs,
    faqs,
  };
}
