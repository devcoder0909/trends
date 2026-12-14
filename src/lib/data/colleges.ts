import fs from 'node:fs/promises';
import path from 'node:path';
import type { CollegeRecord } from './types';
import { evaluateCollegeEligibility } from '../validation/indexing-gate';

const DATA_ROOT = path.resolve(process.cwd(), 'data');

export interface FlagshipHighlights {
  nirfSummary: string | null;
  naacGrade: string | null;
  seatSummary: string | null;
  feeSummary: string | null;
  placementSummary: string | null;
}

let cachedColleges: CollegeRecord[] | null = null;
let cachedSeedHighlights: Map<string, string> | null = null;

const ALIASES: Record<string, string> = {
  'soa-university': 'soa-university-bhubaneswar',
  'xim-university': 'xim-university-bhubaneswar',
  'utkal-university': 'utkal-university-bhubaneswar',
  'vssut-burla': 'vssut-burla-sambalpur',
  'pmec-berhampur': 'parala-maharaja-engineering-college-berhampur',
  'silicon-university': 'silicon-university-bhubaneswar',
  'driems-university': 'driems-university-cuttack',
  'scb-medical-cuttack': 'scb-medical-college-cuttack',
  'mkcg-berhampur': 'mkcg-medical-college-berhampur',
  'vimsar-burla': 'vimsar-burla-sambalpur',
  'ravenshaw-university': 'ravenshaw-university-cuttack',
  'gangadhar-meher-university': 'gangadhar-meher-university-sambalpur',
  'bjb-autonomous': 'bjb-autonomous-college-bhubaneswar',
};

export function resolveCollegeSlug(idOrSlug: string): string {
  return ALIASES[idOrSlug] || idOrSlug;
}

export async function getSeedHighlightsMap(): Promise<Map<string, string>> {
  if (cachedSeedHighlights) return cachedSeedHighlights;
  const map = new Map<string, string>();
  try {
    const raw = await fs.readFile(path.join(DATA_ROOT, 'odisha_important_colleges.json'), 'utf8');
    const parsed = JSON.parse(raw) as { colleges: Array<{ id: string; highlights?: string }> };
    for (const item of parsed.colleges || []) {
      const slug = ALIASES[item.id] || item.id;
      if (item.highlights) map.set(slug, item.highlights);
    }
  } catch {
    // fallback if file absent
  }
  cachedSeedHighlights = map;
  return map;
}

export async function getPublishedColleges(): Promise<CollegeRecord[]> {
  if (cachedColleges) return cachedColleges;

  const [collegeFiles, stateFiles, cityFiles] = await Promise.all([
    fs.readdir(path.join(DATA_ROOT, 'colleges')),
    fs.readdir(path.join(DATA_ROOT, 'states')),
    fs.readdir(path.join(DATA_ROOT, 'cities')),
  ]);

  const validStates = new Set<string>();
  for (const f of stateFiles.filter((x) => x.endsWith('.json'))) {
    const st = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'states', f), 'utf8'));
    if (st.published) validStates.add(st.slug);
  }

  const validCities = new Set<string>();
  for (const f of cityFiles.filter((x) => x.endsWith('.json'))) {
    const ct = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'cities', f), 'utf8'));
    if (ct.published) validCities.add(ct.slug);
  }

  const loaded = await Promise.all(
    collegeFiles
      .filter((f) => f.endsWith('.json'))
      .sort()
      .map(async (f) => {
        const raw = await fs.readFile(path.join(DATA_ROOT, 'colleges', f), 'utf8');
        return JSON.parse(raw) as CollegeRecord;
      }),
  );

  cachedColleges = loaded
    .filter((c) => evaluateCollegeEligibility(c, { validStateSlugs: validStates, validCitySlugs: validCities }).indexable)
    .sort((a, b) => a.name.localeCompare(b.name));

  return cachedColleges;
}

export async function getCollegeBySlug(slug: string): Promise<CollegeRecord | undefined> {
  const colleges = await getPublishedColleges();
  return colleges.find((c) => c.slug === slug);
}

/**
 * Flagship high-search-volume colleges that receive dedicated attribute sub-pages:
 * /colleges/[slug]/fees/, /cutoff/, /placements/, /courses/
 */
export const FLAGSHIP_SLUGS = new Set([
  'iit-bhubaneswar',
  'nit-rourkela',
  'aiims-bhubaneswar',
  'iim-sambalpur',
  'kiit-bhubaneswar',
  'soa-university-bhubaneswar',
  'xim-university-bhubaneswar',
  'utkal-university-bhubaneswar',
  'outr-bhubaneswar',
  'vssut-burla-sambalpur',
  'iiit-bhubaneswar',
  'cv-raman-global',
  'silicon-university-bhubaneswar',
  'scb-medical-college-cuttack',
  'ravenshaw-university-cuttack',
  'igit-sarang',
  'parala-maharaja-engineering-college-berhampur',
  'imi-bhubaneswar',
  'niser-bhubaneswar',
  'iiser-berhampur',
]);

export function isFlagshipCollege(slug: string): boolean {
  return FLAGSHIP_SLUGS.has(slug);
}

export function extractCollegeDisplayStats(college: CollegeRecord, seedHighlight?: string): FlagshipHighlights {
  const naac = college.accreditations.find((a) => a.body === 'NAAC')?.gradeOrStatus ?? null;
  const topNirf = college.rankings.find((r) => r.framework === 'NIRF');
  const nirfSummary = topNirf
    ? topNirf.rank
      ? `NIRF ${topNirf.year} ${topNirf.category} #${topNirf.rank}`
      : `NIRF ${topNirf.year} ${topNirf.category} (${topNirf.rankBand})`
    : null;

  const text = [seedHighlight || '', ...college.highlights].join(' ');
  const seatMatch = text.match(/([\d,]+\s+(?:total\s+)?(?:BTech|MBBS|total MBBS)\s+seats[^.;]*)/i);
  const feeMatch = text.match(/(?:fees?|tuition)[^.;]*(?:INR|₹)\s*[\d.,]+[^\s.;]*(?:\s*-\s*(?:INR|₹)?\s*[\d.,]+\w*)?[^.;]*/i);
  const placementMatch = text.match(/(?:average|median)\s+(?:MBA\s+|BCA\s+)?package[^.;]*(?:INR|₹)\s*[\d.,]+\s*LPA/i);

  return {
    nirfSummary,
    naacGrade: naac,
    seatSummary: seatMatch ? seatMatch[1].trim() : null,
    feeSummary: feeMatch ? feeMatch[0].trim() : null,
    placementSummary: placementMatch ? placementMatch[0].trim() : null,
  };
}

export async function getCompactColleges() {
  const [colleges, seedMap] = await Promise.all([getPublishedColleges(), getSeedHighlightsMap()]);
  return colleges.map((c) => {
    const stats = extractCollegeDisplayStats(c, seedMap.get(c.slug));
    return {
      slug: c.slug,
      name: c.name,
      shortName: c.shortName || c.name,
      cityName: c.cityName,
      district: c.district || c.cityName,
      ownership: c.ownership,
      institutionType: c.institutionType,
      naacGrade: stats.naacGrade,
      nirfSummary: stats.nirfSummary,
      feeSummary: stats.feeSummary,
      seatSummary: stats.seatSummary,
      placementSummary: stats.placementSummary,
      exams: c.admission.acceptedExams.value ?? [],
      courses: c.courses.map((cr) => cr.degree),
      streams: c.categorySlugs,
      officialWebsite: c.officialWebsite,
      isFlagship: isFlagshipCollege(c.slug),
    };
  });
}
