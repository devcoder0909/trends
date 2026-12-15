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
      'btech-colleges-bhubaneswar',
      'private-engineering-colleges-odisha',
      'government-engineering-colleges-odisha',
      'ojee-engineering-colleges-odisha',
      'btech-colleges-odisha-low-fees',
      'top-10-engineering-colleges-in-odisha',
      'top-mtech-colleges-in-odisha',
      'polytechnic-colleges-in-odisha',
      'barch-colleges-in-odisha',
      'engineering-colleges-cuttack',
      'engineering-colleges-rourkela',
      'engineering-colleges-sambalpur',
      'engineering-colleges-berhampur',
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
      'mba-colleges-bhubaneswar',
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
      'mca-colleges-bhubaneswar',
      'bca-colleges-odisha',
      'bca-colleges-bhubaneswar',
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
  'colleges-bhubaneswar': ['btech-colleges-bhubaneswar', 'mba-colleges-bhubaneswar', 'mca-colleges-bhubaneswar', 'bca-colleges-bhubaneswar'],
  'colleges-cuttack': ['engineering-colleges-cuttack', 'law-colleges-in-odisha', 'medical-colleges-odisha'],
  'colleges-rourkela': ['engineering-colleges-rourkela', 'government-engineering-colleges-odisha'],
  'colleges-sambalpur': ['engineering-colleges-sambalpur', 'mba-colleges-odisha', 'medical-colleges-odisha'],
  'colleges-berhampur': ['engineering-colleges-berhampur', 'medical-colleges-odisha', 'universities-odisha'],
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
    `This ${group.parent.name} pillar consolidates ${stats.collegeCount} verified institutions (${stats.govtCount} Government/Public and ${stats.pvtCount} Private/Deemed) including ${topNamesPreview}. Compare ${stats.academicSession} course fees, ${page.defaultExams.join(', ')} cutoffs, NAAC/NIRF credentials, placement packages, and official admission portals on one canonical page.`;

  const faqs: FaqItem[] = [
    {
      question: `How many verified colleges are listed under ${page.label} (${stats.academicSession})?`,
      answer: `This ${page.label} hub covers ${stats.collegeCount} verified Odisha institutions (${stats.govtCount} Government/Public and ${stats.pvtCount} Private/Deemed), including ${topNamesPreview}.`,
    },
    {
      question: `Which entrance exams or merit portals apply to ${page.label} in ${stats.currentYear}?`,
      answer: `Admissions typically accept ${page.defaultExams.join(', ')}. Candidates should confirm round-wise seat matrices, cutoffs, and registration deadlines on official exam portals.`,
    },
    {
      question: `How do students compare fees, ROI, and scholarships for ${page.label}?`,
      answer: `Compare verified Government vs Private tuition structures on each college profile, check 5% supernumerary OJEE TFW waivers, and review state/central grants via OSSP (/ossp-odisha-scholarship-portal/) and NSP (/national-scholarship-portal/).`,
    },
    {
      question: `Are institution details on ${page.label} verified from official sources?`,
      answer: `Yes. College approvals, NAAC/NIRF status, courses, and official domains are sourced directly from AISHE, UGC, AICTE, NIRF, SAMS Odisha, OJEE, and official institution portals—unknown fields are never fabricated.`,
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
