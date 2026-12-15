import type { CompactCollegeInfo } from './colleges';

export interface CourseNavDefinition {
  key: string;
  label: string;
  titleLabel: string;
  href: string;
  kind: 'all' | 'stream' | 'course';
  courseFileSlug?: string;
  matches: (college: CompactCollegeInfo, courseEntriesSlugs?: Set<string>) => boolean;
}

export interface ComputedCourseNavItem {
  key: string;
  label: string;
  href: string;
  count: number;
  isActive: boolean;
}

const hasText = (college: CompactCollegeInfo, needle: RegExp): boolean => {
  const hay = [...college.streams, ...college.courses].join(' | ').toLowerCase();
  return needle.test(hay);
};

export const COURSE_NAV_DEFINITIONS: CourseNavDefinition[] = [
  {
    key: 'all',
    label: 'All Odisha',
    titleLabel: 'Colleges',
    href: '/colleges/odisha/',
    kind: 'all',
    matches: () => true,
  },
  {
    key: 'engineering',
    label: 'Engineering',
    titleLabel: 'Engineering',
    href: '/engineering/',
    kind: 'stream',
    courseFileSlug: 'btech',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) || c.streams.includes('engineering') || hasText(c, /b\.?tech|m\.?tech/),
  },
  {
    key: 'btech',
    label: 'B.Tech',
    titleLabel: 'B.Tech',
    href: '/btech/',
    kind: 'course',
    courseFileSlug: 'btech',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) || c.streams.includes('btech') || hasText(c, /\bb\.?tech\b/),
  },
  {
    key: 'mtech',
    label: 'M.Tech',
    titleLabel: 'M.Tech',
    href: '/mtech/',
    kind: 'course',
    courseFileSlug: 'mtech',
    matches: (c, ranked) => Boolean(ranked?.has(c.slug)) || hasText(c, /\bm\.?tech\b/),
  },
  {
    key: 'polytechnic',
    label: 'Polytechnic',
    titleLabel: 'Polytechnic & Diploma',
    href: '/polytechnic/',
    kind: 'course',
    courseFileSlug: 'diploma',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) || c.streams.includes('diploma') || hasText(c, /diploma|polytechnic/),
  },
  {
    key: 'management',
    label: 'Management',
    titleLabel: 'Management',
    href: '/management/',
    kind: 'stream',
    courseFileSlug: 'mba',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) ||
      c.streams.includes('mba') ||
      c.streams.includes('bba') ||
      hasText(c, /\bmba\b|\bpgdm\b|\bbba\b|\bmha\b/),
  },
  {
    key: 'mba',
    label: 'MBA',
    titleLabel: 'MBA / PGDM',
    href: '/mba/',
    kind: 'course',
    courseFileSlug: 'mba',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) || c.streams.includes('mba') || hasText(c, /\bmba\b|\bpgdm\b/),
  },
  {
    key: 'bba',
    label: 'BBA',
    titleLabel: 'BBA',
    href: '/bba/',
    kind: 'course',
    courseFileSlug: 'bba',
    matches: (c, ranked) => Boolean(ranked?.has(c.slug)) || c.streams.includes('bba') || hasText(c, /\bbba\b/),
  },
  {
    key: 'bca',
    label: 'BCA',
    titleLabel: 'BCA',
    href: '/bca/',
    kind: 'course',
    courseFileSlug: 'bca',
    matches: (c, ranked) => Boolean(ranked?.has(c.slug)) || c.streams.includes('bca') || hasText(c, /\bbca\b/),
  },
  {
    key: 'mca',
    label: 'MCA',
    titleLabel: 'MCA',
    href: '/mca/',
    kind: 'course',
    courseFileSlug: 'mca',
    matches: (c, ranked) => Boolean(ranked?.has(c.slug)) || c.streams.includes('mca') || hasText(c, /\bmca\b/),
  },
  {
    key: 'mha',
    label: 'MHA',
    titleLabel: 'MHA',
    href: '/mha/',
    kind: 'course',
    courseFileSlug: 'mha',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) || c.streams.includes('mha') || hasText(c, /\bmha\b|hospital administration/),
  },
  {
    key: 'science',
    label: 'Science',
    titleLabel: 'Science',
    href: '/science/',
    kind: 'stream',
    courseFileSlug: 'bsc',
    matches: (c, ranked) =>
      Boolean(ranked?.has(c.slug)) ||
      c.streams.includes('bsc') ||
      c.streams.includes('general-degree') ||
      hasText(c, /\bb\.?sc\b|\bm\.?sc\b/),
  },
  {
    key: 'bsc',
    label: 'B.Sc',
    titleLabel: 'B.Sc',
    href: '/bsc/',
    kind: 'course',
    courseFileSlug: 'bsc',
    matches: (c, ranked) => Boolean(ranked?.has(c.slug)) || c.streams.includes('bsc') || hasText(c, /\bb\.?sc\b/),
  },
  {
    key: 'msc',
    label: 'M.Sc',
    titleLabel: 'M.Sc',
    href: '/msc/',
    kind: 'course',
    courseFileSlug: 'msc',
    matches: (c, ranked) => Boolean(ranked?.has(c.slug)) || hasText(c, /\bm\.?sc\b/),
  },
];

export const MIN_COLLEGES_FOR_CITY_COURSE = 2;

export function slugifyCityName(cityName: string): string {
  return cityName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildCourseNavItems(
  colleges: CompactCollegeInfo[],
  options?: {
    activeKey?: string;
    lockCity?: string;
    rankedSlugsByCourse?: Record<string, string[]>;
  },
): ComputedCourseNavItem[] {
  const activeKey = options?.activeKey || 'all';
  const lockCity = options?.lockCity;
  const citySlug = lockCity ? slugifyCityName(lockCity) : null;
  const scoped = lockCity
    ? colleges.filter((c) => c.cityName.toLowerCase() === lockCity.toLowerCase())
    : colleges;

  const rankedSets = new Map<string, Set<string>>();
  for (const [key, slugs] of Object.entries(options?.rankedSlugsByCourse || {})) {
    rankedSets.set(key, new Set(slugs));
  }

  const items: ComputedCourseNavItem[] = [];
  for (const def of COURSE_NAV_DEFINITIONS) {
    const rankedSet = rankedSets.get(def.key);
    const matches = scoped.filter((c) => def.matches(c, rankedSet));
    const count = matches.length;
    if (def.key !== 'all' && count === 0) continue;

    let href = def.href;
    if (lockCity && citySlug) {
      if (def.key === 'all') {
        href = ['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur', 'balasore', 'puri'].includes(citySlug)
          ? `/colleges-${citySlug}/`
          : '/colleges/odisha/';
      } else if (count >= MIN_COLLEGES_FOR_CITY_COURSE) {
        href = `/${def.key}/${citySlug}/`;
      }
    }

    items.push({
      key: def.key,
      label: def.key === 'all' && lockCity ? `All ${lockCity}` : def.label,
      href,
      count,
      isActive: def.key === activeKey,
    });
  }

  return items;
}
