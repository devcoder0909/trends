import fs from 'node:fs/promises';
import path from 'node:path';
import {
  getMasterCollegesMap,
  getPublishedColleges,
  getCompactColleges,
  type MasterOfferedCourse,
  type MasterPlacementsSummary,
} from './colleges';
import type { CompactCollegeInfo } from '@/components/DirectoryProvider';

import {
  DEFAULT_FILTER_STATE,
  filterCollegesByState,
  type FilterState,
} from './stream-taxonomy';

const COURSE_RANKINGS_PATH = path.resolve(process.cwd(), 'data/seo/course-rankings.json');

export interface CourseRankEntry {
  meritRank: number;
  courseLabel: string;
  feeInr?: number | null;
  feeLabel?: string | null;
  avgPkgInr?: number | null;
  avgPkgLabel?: string | null;
  highPkgInr?: number | null;
  highPkgLabel?: string | null;
  placementPct?: number | null;
  roiPercent?: number | null;
  exams?: string[] | null;
  cutoffNote?: string | null;
}

export interface CourseTabDefinition {
  slugKey: string;
  tabLabel: string;
  courseTitle: string;
  topExams: string[];
  cutoffSummary: string;
  entries: Record<string, CourseRankEntry>;
}

export interface CourseRankingsDataset {
  generatedAt: string;
  courses: Record<string, CourseTabDefinition>;
}

export interface EnrichedRankingCollege extends CompactCollegeInfo {
  ownershipDisplay: string;
  nirfRankNum: number | null;
  cutoffSnapshot: string | null;
  seatIntakeSnapshot: string | null;
  admissionChannel: string | null;
  offeredCourses: MasterOfferedCourse[];
  placementsSummary: MasterPlacementsSummary | null;
  primaryFeeInr: number | null;
  primaryAvgInr: number | null;
  primaryHighInr: number | null;
}

let cachedRankings: CourseRankingsDataset | null = null;

function compactRankEntry(entry: CourseRankEntry): CourseRankEntry {
  const out: CourseRankEntry = {
    meritRank: entry.meritRank,
    courseLabel: entry.courseLabel,
  };
  if (entry.feeInr != null) out.feeInr = entry.feeInr;
  if (entry.feeLabel != null) out.feeLabel = entry.feeLabel;
  if (entry.avgPkgInr != null) out.avgPkgInr = entry.avgPkgInr;
  if (entry.avgPkgLabel != null) out.avgPkgLabel = entry.avgPkgLabel;
  if (entry.highPkgInr != null) out.highPkgInr = entry.highPkgInr;
  if (entry.highPkgLabel != null) out.highPkgLabel = entry.highPkgLabel;
  if (entry.placementPct != null) out.placementPct = entry.placementPct;
  if (entry.roiPercent != null) out.roiPercent = entry.roiPercent;
  if (entry.exams && entry.exams.length > 0) out.exams = entry.exams;
  if (entry.cutoffNote != null) out.cutoffNote = entry.cutoffNote;
  return out;
}

export async function getCourseRankingsDataset(): Promise<CourseRankingsDataset> {
  if (cachedRankings) return cachedRankings;
  const raw = await fs.readFile(COURSE_RANKINGS_PATH, 'utf8');
  const parsed = JSON.parse(raw) as CourseRankingsDataset;
  const compactedCourses: Record<string, CourseTabDefinition> = {};
  for (const [k, tab] of Object.entries(parsed.courses || {})) {
    const compactedEntries: Record<string, CourseRankEntry> = {};
    for (const [slug, entry] of Object.entries(tab.entries || {})) {
      compactedEntries[slug] = compactRankEntry(entry);
    }
    compactedCourses[k] = {
      ...tab,
      entries: compactedEntries,
    };
  }
  cachedRankings = {
    generatedAt: parsed.generatedAt,
    courses: compactedCourses,
  };
  return cachedRankings;
}

export async function getRankingDirectoryPayload() {
  const [rankingsDs, publishedRecords, compactColleges, masterMap] = await Promise.all([
    getCourseRankingsDataset(),
    getPublishedColleges(),
    getCompactColleges(),
    getMasterCollegesMap(),
  ]);

  const recordMap = new Map(publishedRecords.map((r) => [r.slug, r]));
  const allEntries = rankingsDs.courses.all?.entries || {};

  const enrichedColleges: EnrichedRankingCollege[] = compactColleges.map((c) => {
    const rec = recordMap.get(c.slug);
    const master = masterMap.get(c.slug);
    const topNirf = rec?.rankings.find((r) => r.framework === 'NIRF' && typeof r.rank === 'number')?.rank ?? null;
    const allEntry = allEntries[c.slug];

    const ownershipDisplay =
      master?.ownershipLabel === 'Deemed (Private)'
        ? 'Deemed (Private)'
        : rec?.institutionType === 'Government-Aided College' || c.ownership === 'Government-Aided'
          ? 'Govt-Aided'
          : c.ownership;

    const fallbackOffered: MasterOfferedCourse[] = (rec?.courses || []).map((cr) => ({
      course: cr.courseName,
      duration: cr.durationYears ? `${cr.durationYears} Years` : 'Verify on portal',
      totalFeesInr: cr.totalFeeInr?.notes?.replace(/^Verified Master Fee Reference:\s*/i, '') || null,
    }));

    const rawOffered = master?.offeredCourses?.length ? master.offeredCourses : fallbackOffered;
    const compactOffered: MasterOfferedCourse[] = rawOffered.map((oc) => ({
      course: oc.course,
      duration: oc.duration === 'Verify on official portal' ? '' : oc.duration,
      totalFeesInr: oc.totalFeesInr,
    }));
    const recruiters = master?.placementsSummary?.top_recruiters;
    const compactPlacements: MasterPlacementsSummary | null =
      recruiters && recruiters.length > 0 ? { top_recruiters: recruiters } : null;

    return {
      ...c,
      ownershipDisplay,
      nirfRankNum: topNirf,
      cutoffSnapshot: master?.cutoffSnapshot ?? null,
      seatIntakeSnapshot: master?.seatIntakeSnapshot ?? null,
      admissionChannel: master?.admissionChannel ?? rec?.admission.selectionProcess.value ?? null,
      offeredCourses: compactOffered,
      placementsSummary: compactPlacements,
      primaryFeeInr: allEntry?.feeInr ?? null,
      primaryAvgInr: allEntry?.avgPkgInr ?? null,
      primaryHighInr: allEntry?.highPkgInr ?? null,
    };
  });

  const orderedCourseTabs: CourseTabDefinition[] = [
    'all',
    'engineering',
    'btech',
    'mtech',
    'polytechnic',
    'bca',
    'mca',
    'mba',
    'bba',
    'mha',
    'bsc',
    'msc',
  ]
    .map((key) => rankingsDs.courses[key])
    .filter((item): item is CourseTabDefinition => Boolean(item));

  return {
    courseTabs: orderedCourseTabs,
    colleges: enrichedColleges,
  };
}

function resolveRankKeyForPreset(f: Partial<FilterState>): string {
  const d = f.degree?.toLowerCase() || '';
  if (d === 'b.tech' || d === 'btech') return 'btech';
  if (d === 'm.tech' || d === 'mtech') return 'mtech';
  if (d.includes('polytechnic') || d.includes('diploma')) return 'polytechnic';
  if (d === 'bca') return 'bca';
  if (d === 'mca') return 'mca';
  if (d === 'mba' || d === 'pgdm') return 'mba';
  if (d === 'bba') return 'bba';
  if (d === 'mha') return 'mha';
  if (d === 'b.sc') return 'bsc';
  if (d === 'm.sc') return 'msc';
  if (f.stream === 'Engineering') return 'engineering';
  if (f.stream === 'Management') return 'mba';
  if (f.stream === 'Computer Applications') return 'mca';
  if (f.stream === 'Science') return 'bsc';
  return 'all';
}

/**
 * Strips heavy modal-only fields and scopes SSR directory payload to the page's initial slice.
 * Client <CollegeDirectory> lazily loads /directory-payload.json only when the user filters or opens Quick Info.
 */
export function slimRankingPayloadForPage(
  allColleges: EnrichedRankingCollege[],
  courseRankingsMap: Record<string, CourseTabDefinition>,
  initialFilters: Partial<FilterState> = {},
  curatedSlugs?: string[],
): {
  colleges: EnrichedRankingCollege[];
  courseRankings: Record<string, CourseTabDefinition>;
  totalDirectoryCount: number;
} {
  const curatedSet = curatedSlugs && curatedSlugs.length > 0 ? new Set(curatedSlugs) : null;
  const preset: FilterState = { ...DEFAULT_FILTER_STATE, ...initialFilters };
  const hasNarrowPreset = Boolean(preset.stream || preset.degree || preset.city || preset.ownership || preset.exam || curatedSet);

  const curatedList = curatedSet ? allColleges.filter((c) => curatedSet.has(c.slug)) : [];
  const baseList = curatedList.length > 0 ? curatedList : allColleges;

  const matched = hasNarrowPreset
    ? baseList.filter((c) => filterCollegesByState([c], preset).length > 0)
    : baseList;

  const targetList =
    matched.length > 0
      ? matched
      : curatedList.length > 0
        ? curatedList
        : allColleges;
  const activeKey = resolveRankKeyForPreset(preset);
  const activeTab = courseRankingsMap[activeKey] || courseRankingsMap.all;

  const slimmedColleges: EnrichedRankingCollege[] = targetList.map((c) => ({
    ...c,
    cutoffSnapshot: null,
    seatIntakeSnapshot: null,
    offeredCourses: [],
    placementsSummary: null,
  }));

  const scopedRankings: Record<string, CourseTabDefinition> = {};
  if (activeTab) {
    const allowedSlugs = new Set(slimmedColleges.map((c) => c.slug));
    const filteredEntries = Object.fromEntries(
      Object.entries(activeTab.entries || {}).filter(([slug]) => allowedSlugs.has(slug)),
    );
    scopedRankings[activeTab.slugKey] = {
      ...activeTab,
      entries: filteredEntries,
    };
  }

  return {
    colleges: slimmedColleges,
    courseRankings: scopedRankings,
    totalDirectoryCount: allColleges.length,
  };
}
