import fs from 'node:fs/promises';
import path from 'node:path';
import type { CollegeRecord } from './types';
import { evaluateCollegeEligibility } from '../validation/indexing-gate';
import {
  compactCourseTag,
  formatConciseFee,
  formatConcisePlacement,
  formatSinglePackage,
  type CourseFeeEntry,
} from './formatters';

const DATA_ROOT = path.resolve(process.cwd(), 'data');

export interface FlagshipHighlights {
  nirfSummary: string | null;
  naacGrade: string | null;
  seatSummary: string | null;
  feeSummary: string | null;
  placementSummary: string | null;
}

export interface MasterOfferedCourse {
  course: string;
  duration: string;
  totalFeesInr: string | null;
}

export interface MasterPlacementsSummary {
  average_package_lpa?: string;
  median_package_lpa?: string;
  highest_package_lpa?: string;
  top_recruiters?: string[];
  internship_stipend?: string;
  service_bond?: string;
}

export interface MasterCollegeRecord {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  city: string;
  district: string;
  ownershipLabel: string;
  institutionType: string;
  streams: string[];
  officialDomain: string;
  entranceExams: string[];
  admissionChannel: string | null;
  offeredCourses: MasterOfferedCourse[];
  placementsSummary: MasterPlacementsSummary | null;
  cutoffSnapshot: string | null;
  seatIntakeSnapshot: string | null;
  highlights: string | null;
  competitorGapAndOutrankAngle: string | null;
}

let cachedColleges: CollegeRecord[] | null = null;
let cachedSeedHighlights: Map<string, string> | null = null;
let cachedMasterMap: Map<string, MasterCollegeRecord> | null = null;
let cachedLogoMap: Map<string, string> | null = null;

interface LogoManifestEntry {
  id: string;
  filename: string;
}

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

export async function getMasterCollegesMap(): Promise<Map<string, MasterCollegeRecord>> {
  if (cachedMasterMap) return cachedMasterMap;
  const map = new Map<string, MasterCollegeRecord>();
  try {
    const raw = await fs.readFile(path.join(DATA_ROOT, 'seo', 'master-colleges.json'), 'utf8');
    const parsed = JSON.parse(raw) as { collegesBySlug: Record<string, MasterCollegeRecord> };
    for (const [slug, rec] of Object.entries(parsed.collegesBySlug || {})) {
      map.set(slug, rec);
    }
  } catch {
    // fallback if file absent
  }
  cachedMasterMap = map;
  return map;
}

export async function getMasterCollegeBySlug(slug: string): Promise<MasterCollegeRecord | undefined> {
  const map = await getMasterCollegesMap();
  return map.get(resolveCollegeSlug(slug));
}

export async function getCollegeLogoMap(): Promise<Map<string, string>> {
  if (cachedLogoMap) return cachedLogoMap;
  const map = new Map<string, string>();
  try {
    const raw = await fs.readFile(path.join(DATA_ROOT, 'odisha_college_logos', 'manifest.json'), 'utf8');
    const entries = JSON.parse(raw) as LogoManifestEntry[];
    for (const entry of entries) {
      if (!entry?.id || !entry?.filename) continue;
      const url = `/images/colleges/${entry.filename}`;
      map.set(entry.id, url);
      map.set(resolveCollegeSlug(entry.id), url);
    }
  } catch {
    // Logo manifest optional fallback
  }
  cachedLogoMap = map;
  return map;
}

export async function getCollegeLogoUrl(slug: string): Promise<string | null> {
  const map = await getCollegeLogoMap();
  return map.get(slug) ?? map.get(resolveCollegeSlug(slug)) ?? null;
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

export function extractCollegeDisplayStats(
  college: CollegeRecord,
  seedHighlight?: string,
  masterEntry?: MasterCollegeRecord,
): FlagshipHighlights {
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

  const firstMasterFeeEntry = (masterEntry?.offeredCourses || []).find(
    (oc) => formatConciseFee(oc.totalFeesInr, oc.course) !== null,
  );
  const masterFees = firstMasterFeeEntry
    ? formatConciseFee(firstMasterFeeEntry.totalFeesInr, firstMasterFeeEntry.course)
    : null;

  const masterPlacement = masterEntry?.placementsSummary
    ? formatConcisePlacement(masterEntry.placementsSummary)
    : null;

  return {
    nirfSummary,
    naacGrade: naac,
    seatSummary: masterEntry?.seatIntakeSnapshot || (seatMatch ? seatMatch[1].trim() : null),
    feeSummary: masterFees || (feeMatch ? formatConciseFee(feeMatch[0].trim()) : null),
    placementSummary: masterPlacement || (placementMatch ? formatConcisePlacement(placementMatch[0].trim()) : null),
  };
}

export async function getCompactColleges() {
  const [colleges, seedMap, masterMap, logoMap] = await Promise.all([
    getPublishedColleges(),
    getSeedHighlightsMap(),
    getMasterCollegesMap(),
    getCollegeLogoMap(),
  ]);
  return colleges.map((c) => {
    const stats = extractCollegeDisplayStats(c, seedMap.get(c.slug), masterMap.get(c.slug));
    const master = masterMap.get(c.slug);
    const courseTitles = Array.from(
      new Set([
        ...c.courses.map((cr) => cr.courseName),
        ...(master?.offeredCourses || []).map((oc) => oc.course),
      ]),
    );
    const courseFees: CourseFeeEntry[] = [];
    for (const oc of master?.offeredCourses || []) {
      const formatted = formatConciseFee(oc.totalFeesInr, oc.course);
      if (formatted) {
        courseFees.push({ course: compactCourseTag(oc.course), fee: formatted });
      }
    }
    if (courseFees.length === 0) {
      for (const cr of c.courses) {
        const val = cr.totalFeeInr.value && cr.totalFeeInr.value > 0
          ? `₹${cr.totalFeeInr.value.toLocaleString('en-IN')}`
          : cr.annualFeeInr.value && cr.annualFeeInr.value > 0
            ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}/yr`
            : cr.totalFeeInr.notes || null;
        const formatted = formatConciseFee(val, cr.degree || cr.courseName);
        if (formatted) {
          courseFees.push({ course: compactCourseTag(cr.degree || cr.courseName), fee: formatted });
        }
      }
    }
    const cleanCourses = Array.from(
      new Set(c.courses.map((cr) => compactCourseTag(cr.degree))),
    );
    return {
      slug: c.slug,
      name: c.name,
      shortName: c.shortName || c.name,
      stateName: c.stateName || 'Odisha',
      cityName: c.cityName,
      district: c.district || c.cityName,
      ownership: c.ownership,
      institutionType: c.institutionType,
      naacGrade: stats.naacGrade,
      nirfSummary: stats.nirfSummary,
      feeSummary: courseFees[0]?.fee ?? stats.feeSummary,
      courseFees,
      seatSummary: stats.seatSummary,
      placementSummary: stats.placementSummary,
      cardPackage: formatSinglePackage(master?.placementsSummary ?? stats.placementSummary),
      exams: c.admission.acceptedExams.value ?? [],
      courses: cleanCourses,
      courseTitles,
      streams: c.categorySlugs,
      officialWebsite: c.officialWebsite,
      logoUrl: logoMap.get(c.slug) ?? null,
      isFlagship: isFlagshipCollege(c.slug),
    };
  });
}

export type CompactCollegeInfo = Awaited<ReturnType<typeof getCompactColleges>>[number];
