import type { CollegeRecord } from '../data/types';

export interface HubDefinition {
  slug: string;
  label: string;
  shortLabel: string;
  kind: 'all' | 'ownership' | 'stream' | 'institution' | 'city';
  descriptionTopic: string;
  h1Prefix: string;
  filterFn: (college: CollegeRecord) => boolean;
  defaultExams: string[];
  relatedHubSlugs: string[];
}

export const HUB_DEFINITIONS: HubDefinition[] = [
  {
    slug: 'colleges-odisha',
    label: 'Colleges in Odisha',
    shortLabel: 'Colleges in Odisha',
    kind: 'all',
    descriptionTopic: 'government and private colleges in Odisha',
    h1Prefix: 'Top Colleges in Odisha',
    filterFn: () => true,
    defaultExams: ['JEE Main', 'OJEE', 'NEET-UG', 'CAT', 'SAMS Odisha'],
    relatedHubSlugs: [
      'engineering-colleges-odisha',
      'medical-colleges-odisha',
      'mba-colleges-odisha',
      'government-colleges-odisha',
      'private-colleges-odisha',
      'colleges-bhubaneswar',
    ],
  },
  {
    slug: 'private-colleges-odisha',
    label: 'Private & Deemed Colleges in Odisha',
    shortLabel: 'Private Colleges in Odisha',
    kind: 'ownership',
    descriptionTopic: 'private and deemed colleges in Odisha',
    h1Prefix: 'Top Private & Deemed Colleges in Odisha',
    filterFn: (c) => c.ownership === 'Private',
    defaultExams: ['KIITEE', 'SAAT', 'JEE Main', 'OJEE', 'CAT', 'XAT'],
    relatedHubSlugs: [
      'colleges-odisha',
      'government-colleges-odisha',
      'engineering-colleges-odisha',
      'mba-colleges-odisha',
      'universities-odisha',
    ],
  },
  {
    slug: 'government-colleges-odisha',
    label: 'Government Colleges in Odisha',
    shortLabel: 'Government Colleges in Odisha',
    kind: 'ownership',
    descriptionTopic: 'government, INI, and autonomous colleges in Odisha',
    h1Prefix: 'Top Government Colleges in Odisha',
    filterFn: (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
    defaultExams: ['JEE Main', 'JEE Advanced', 'OJEE', 'NEET-UG', 'SAMS Odisha'],
    relatedHubSlugs: [
      'colleges-odisha',
      'autonomous-colleges-odisha',
      'engineering-colleges-odisha',
      'medical-colleges-odisha',
      'universities-odisha',
    ],
  },
  {
    slug: 'engineering-colleges-odisha',
    label: 'Engineering Colleges in Odisha',
    shortLabel: 'Engineering Colleges',
    kind: 'stream',
    descriptionTopic: 'engineering colleges in Odisha',
    h1Prefix: 'Top Engineering Colleges in Odisha',
    filterFn: (c) => c.categorySlugs.includes('engineering'),
    defaultExams: ['JEE Main', 'JEE Advanced', 'OJEE', 'GATE'],
    relatedHubSlugs: [
      'btech-colleges-odisha',
      'government-colleges-odisha',
      'private-colleges-odisha',
      'colleges-bhubaneswar',
      'colleges-rourkela',
    ],
  },
  {
    slug: 'btech-colleges-odisha',
    label: 'BTech Colleges in Odisha',
    shortLabel: 'BTech Colleges',
    kind: 'stream',
    descriptionTopic: 'BTech colleges in Odisha',
    h1Prefix: 'Top BTech Colleges in Odisha',
    filterFn: (c) => c.categorySlugs.includes('btech'),
    defaultExams: ['JEE Main', 'JEE Advanced', 'OJEE'],
    relatedHubSlugs: [
      'engineering-colleges-odisha',
      'government-colleges-odisha',
      'private-colleges-odisha',
      'colleges-bhubaneswar',
      'colleges-sambalpur',
    ],
  },
  {
    slug: 'medical-colleges-odisha',
    label: 'Medical (MBBS) Colleges in Odisha',
    shortLabel: 'Medical Colleges',
    kind: 'stream',
    descriptionTopic: 'MBBS and medical colleges in Odisha',
    h1Prefix: 'Top Medical (MBBS) Colleges in Odisha',
    filterFn: (c) =>
      c.courses.some((cr) => cr.courseSlug === 'mbbs') &&
      c.slug !== 'kiit-bhubaneswar' &&
      c.slug !== 'soa-university-bhubaneswar',
    defaultExams: ['NEET-UG', 'NEET-PG', 'INI-CET'],
    relatedHubSlugs: [
      'government-colleges-odisha',
      'private-colleges-odisha',
      'colleges-bhubaneswar',
      'colleges-cuttack',
      'colleges-berhampur',
    ],
  },
  {
    slug: 'mba-colleges-odisha',
    label: 'MBA Colleges in Odisha',
    shortLabel: 'MBA Colleges',
    kind: 'stream',
    descriptionTopic: 'MBA and PGDM colleges in Odisha',
    h1Prefix: 'Top MBA Colleges in Odisha',
    filterFn: (c) => c.categorySlugs.includes('mba'),
    defaultExams: ['CAT', 'XAT', 'OJEE', 'CMAT', 'MAT'],
    relatedHubSlugs: [
      'colleges-bhubaneswar',
      'colleges-sambalpur',
      'universities-odisha',
      'private-colleges-odisha',
    ],
  },
  {
    slug: 'mca-colleges-odisha',
    label: 'MCA Colleges in Odisha',
    shortLabel: 'MCA Colleges',
    kind: 'stream',
    descriptionTopic: 'MCA colleges in Odisha',
    h1Prefix: 'Top MCA Colleges in Odisha',
    filterFn: (c) => c.categorySlugs.includes('mca'),
    defaultExams: ['OJEE', 'NIMCET', 'CUET-PG'],
    relatedHubSlugs: [
      'bca-colleges-odisha',
      'engineering-colleges-odisha',
      'colleges-bhubaneswar',
      'government-colleges-odisha',
    ],
  },
  {
    slug: 'bca-colleges-odisha',
    label: 'BCA Colleges in Odisha',
    shortLabel: 'BCA Colleges',
    kind: 'stream',
    descriptionTopic: 'BCA colleges in Odisha',
    h1Prefix: 'Top BCA Colleges in Odisha',
    filterFn: (c) => c.categorySlugs.includes('bca'),
    defaultExams: ['SAMS Odisha', 'KIITEE', 'SAAT', 'University Merit'],
    relatedHubSlugs: [
      'mca-colleges-odisha',
      'bsc-colleges-odisha',
      'colleges-bhubaneswar',
      'autonomous-colleges-odisha',
    ],
  },
  {
    slug: 'bsc-colleges-odisha',
    label: 'BSc & Science Colleges in Odisha',
    shortLabel: 'BSc Colleges',
    kind: 'stream',
    descriptionTopic: 'BSc and science degree colleges in Odisha',
    h1Prefix: 'Top BSc & Science Colleges in Odisha',
    filterFn: (c) => c.categorySlugs.includes('bsc') || c.categorySlugs.includes('general-degree'),
    defaultExams: ['SAMS Odisha (+3)', 'NEST', 'IAT', 'CUET-UG'],
    relatedHubSlugs: [
      'autonomous-colleges-odisha',
      'government-colleges-odisha',
      'bca-colleges-odisha',
      'universities-odisha',
    ],
  },
  {
    slug: 'autonomous-colleges-odisha',
    label: 'Autonomous Colleges in Odisha',
    shortLabel: 'Autonomous Colleges',
    kind: 'institution',
    descriptionTopic: 'autonomous degree and engineering colleges in Odisha',
    h1Prefix: 'Top Autonomous Colleges in Odisha',
    filterFn: (c) =>
      c.categorySlugs.includes('autonomous') ||
      c.institutionType.toLowerCase().includes('autonomous'),
    defaultExams: ['SAMS Odisha (+3)', 'OJEE', 'CPET'],
    relatedHubSlugs: [
      'government-colleges-odisha',
      'bsc-colleges-odisha',
      'colleges-bhubaneswar',
      'colleges-cuttack',
    ],
  },
  {
    slug: 'universities-odisha',
    label: 'Universities in Odisha',
    shortLabel: 'Universities in Odisha',
    kind: 'institution',
    descriptionTopic: 'UGC-approved state, deemed, private, and INI universities in Odisha',
    h1Prefix: 'Top Universities in Odisha',
    filterFn: (c) =>
      ['Central Institute (INI)', 'Central University', 'State Public University', 'Deemed University', 'Private University'].includes(
        c.institutionType,
      ),
    defaultExams: ['JEE Main', 'JEE Advanced', 'CAT', 'OJEE', 'CPET'],
    relatedHubSlugs: [
      'colleges-odisha',
      'government-colleges-odisha',
      'private-colleges-odisha',
      'engineering-colleges-odisha',
    ],
  },
  {
    slug: 'colleges-bhubaneswar',
    label: 'Colleges in Bhubaneswar',
    shortLabel: 'Bhubaneswar Colleges',
    kind: 'city',
    descriptionTopic: 'colleges and universities in Bhubaneswar, Odisha',
    h1Prefix: 'Top Colleges in Bhubaneswar',
    filterFn: (c) => c.city === 'bhubaneswar',
    defaultExams: ['JEE Main', 'JEE Advanced', 'OJEE', 'NEET-UG', 'CAT', 'SAMS Odisha'],
    relatedHubSlugs: ['colleges-odisha', 'engineering-colleges-odisha', 'mba-colleges-odisha', 'colleges-cuttack'],
  },
  {
    slug: 'colleges-cuttack',
    label: 'Colleges in Cuttack',
    shortLabel: 'Cuttack Colleges',
    kind: 'city',
    descriptionTopic: 'colleges and universities in Cuttack, Odisha',
    h1Prefix: 'Top Colleges in Cuttack',
    filterFn: (c) => c.city === 'cuttack',
    defaultExams: ['OJEE', 'NEET-UG', 'SAMS Odisha', 'CPET'],
    relatedHubSlugs: ['colleges-odisha', 'colleges-bhubaneswar', 'medical-colleges-odisha', 'autonomous-colleges-odisha'],
  },
  {
    slug: 'colleges-rourkela',
    label: 'Colleges in Rourkela',
    shortLabel: 'Rourkela Colleges',
    kind: 'city',
    descriptionTopic: 'colleges and technical institutes in Rourkela, Odisha',
    h1Prefix: 'Top Colleges in Rourkela',
    filterFn: (c) => c.city === 'rourkela',
    defaultExams: ['JEE Main', 'OJEE', 'NEET-UG', 'GATE', 'NIMCET'],
    relatedHubSlugs: ['colleges-odisha', 'engineering-colleges-odisha', 'btech-colleges-odisha', 'colleges-sambalpur'],
  },
  {
    slug: 'colleges-sambalpur',
    label: 'Colleges in Sambalpur & Burla',
    shortLabel: 'Sambalpur Colleges',
    kind: 'city',
    descriptionTopic: 'colleges and universities in Sambalpur and Burla, Odisha',
    h1Prefix: 'Top Colleges in Sambalpur & Burla',
    filterFn: (c) => c.city === 'sambalpur',
    defaultExams: ['CAT', 'JEE Main', 'OJEE', 'NEET-UG', 'CPET'],
    relatedHubSlugs: ['colleges-odisha', 'mba-colleges-odisha', 'engineering-colleges-odisha', 'colleges-rourkela'],
  },
  {
    slug: 'colleges-berhampur',
    label: 'Colleges in Berhampur',
    shortLabel: 'Berhampur Colleges',
    kind: 'city',
    descriptionTopic: 'colleges and universities in Berhampur, Odisha',
    h1Prefix: 'Top Colleges in Berhampur',
    filterFn: (c) => c.city === 'berhampur',
    defaultExams: ['JEE Main', 'OJEE', 'NEET-UG', 'IAT', 'CPET'],
    relatedHubSlugs: ['colleges-odisha', 'medical-colleges-odisha', 'engineering-colleges-odisha', 'colleges-bhubaneswar'],
  },
];

export function getHubBySlug(slug: string): HubDefinition | undefined {
  return HUB_DEFINITIONS.find((h) => h.slug === slug);
}
