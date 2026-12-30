import fs from 'node:fs/promises';
import path from 'node:path';
import {
  COURSE_NAV_DEFINITIONS,
  MIN_COLLEGES_FOR_CITY_COURSE,
  slugifyCityName,
  type CourseNavDefinition,
} from '@/lib/data/course-nav';
import { getCompactColleges, type CompactCollegeInfo } from '@/lib/data/colleges';
import { getCourseRankingsDataset } from '@/lib/data/course-rankings';
import { getSeoYear } from './year';
import { smartTitle } from './seo-core';

export interface CourseTaxonomyMetadata {
  slug: string;
  name: string;
  shortName: string;
  level: string;
  stream: string;
  typicalDurationYears: number | null;
  overview: string;
  typicalEligibility: string;
  commonEntranceExams: string[];
  careerPathways: string[];
}

export interface ProgrammaticCourseRouteData {
  slug: string;
  def: CourseNavDefinition;
  courseMeta: CourseTaxonomyMetadata | null;
  cityName: string | null;
  citySlug: string | null;
  matchingColleges: CompactCollegeInfo[];
  availableCities: Array<{ cityName: string; citySlug: string; count: number; href: string }>;
  titleCandidates: string[];
  description: string;
  h1: string;
  introParagraph: string;
  pathname: string;
}

const COURSES_DIR = path.resolve(process.cwd(), 'data/courses');
let cachedCourseFiles: Map<string, CourseTaxonomyMetadata> | null = null;

export async function getCourseMetadataMap(): Promise<Map<string, CourseTaxonomyMetadata>> {
  if (cachedCourseFiles) return cachedCourseFiles;
  const map = new Map<string, CourseTaxonomyMetadata>();
  const entries = await fs.readdir(COURSES_DIR);
  for (const file of entries) {
    if (!file.endsWith('.json')) continue;
    const raw = await fs.readFile(path.join(COURSES_DIR, file), 'utf8');
    const parsed = JSON.parse(raw) as CourseTaxonomyMetadata;
    map.set(parsed.slug, parsed);
  }
  cachedCourseFiles = map;
  return map;
}

export async function getRankedSlugsByCourseMap(): Promise<Record<string, string[]>> {
  const ds = await getCourseRankingsDataset();
  const out: Record<string, string[]> = {};
  for (const [key, tab] of Object.entries(ds.courses)) {
    out[key] = Object.keys(tab.entries || {});
  }
  return out;
}

export function getProgrammaticCourseSlugs(): string[] {
  return COURSE_NAV_DEFINITIONS.filter((d) => d.key !== 'all').map((d) => d.key);
}

export function getProgrammaticCourseDef(slug: string): CourseNavDefinition | undefined {
  return COURSE_NAV_DEFINITIONS.find((d) => d.key === slug && d.key !== 'all');
}

export async function getAllProgrammaticCoursePages(): Promise<ProgrammaticCourseRouteData[]> {
  const [compactColleges, courseMap, rankedSlugsMap] = await Promise.all([
    getCompactColleges(),
    getCourseMetadataMap(),
    getRankedSlugsByCourseMap(),
  ]);
  const { currentYear, academicSession } = getSeoYear();

  const pages: ProgrammaticCourseRouteData[] = [];

  for (const def of COURSE_NAV_DEFINITIONS) {
    if (def.key === 'all') continue;
    const rankedSet = new Set(rankedSlugsMap[def.key] || []);
    const matching = compactColleges.filter((c) => def.matches(c, rankedSet));
    if (matching.length === 0) continue;

    const courseMeta = def.courseFileSlug ? courseMap.get(def.courseFileSlug) ?? null : null;

    // Build valid cities (>= MIN_COLLEGES_FOR_CITY_COURSE) for this course/stream
    const cityBuckets = new Map<string, { cityName: string; colleges: CompactCollegeInfo[] }>();
    for (const c of matching) {
      const cSlug = slugifyCityName(c.cityName);
      const bucket = cityBuckets.get(cSlug) ?? { cityName: c.cityName, colleges: [] };
      bucket.colleges.push(c);
      cityBuckets.set(cSlug, bucket);
    }

    const availableCities = Array.from(cityBuckets.entries())
      .filter(([, b]) => b.colleges.length >= MIN_COLLEGES_FOR_CITY_COURSE)
      .map(([cSlug, b]) => ({
        cityName: b.cityName,
        citySlug: cSlug,
        count: b.colleges.length,
        href: `/${def.key}/${cSlug}/`,
      }))
      .sort((a, b) => b.count - a.count || a.cityName.localeCompare(b.cityName));

    const govtCount = matching.filter(
      (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
    ).length;
    const pvtCount = matching.length - govtCount;

    const cleanCourse = def.label;
    const customCourseCopy: Record<string, { titleCandidates: string[]; h1: string; desc: string }> = {
      btech: {
        titleCandidates: [
          `B.Tech Course Odisha ${academicSession}: Branches & OJEE`,
          `B.Tech Branches & Eligibility in Odisha ${currentYear}`,
        ],
        h1: `B.Tech Course Guide, Branches & Odisha Admissions (${academicSession})`,
        desc: `Complete B.Tech course guide for ${academicSession}: compare CSE, AI/ML, ECE, Mechanical & Civil branches, JoSAA/OJEE eligibility, fee slabs, and ${matching.length} Odisha colleges.`,
      },
      polytechnic: {
        titleCandidates: [
          `Polytechnic Diploma Course ${academicSession}: Branches & SAMS`,
          `Diploma Engineering Guide Odisha ${currentYear}: SCTE&VT`,
        ],
        h1: `Polytechnic Diploma Course, Branches & SAMS Merit Guide (${academicSession})`,
        desc: `Explore Odisha Polytechnic Diploma courses for ${academicSession}: Mechanical, Electrical, Civil & CSE branches, discontinued DET 10th merit via SAMS, and ${matching.length} institutes.`,
      },
      engineering: {
        titleCandidates: [
          `Engineering Courses & Branches Odisha ${academicSession}`,
          `Engineering Degrees Guide Odisha ${currentYear}: BTech & MTech`,
        ],
        h1: `Engineering Courses, Branches & Admission Channels in Odisha (${academicSession})`,
        desc: `Compare UG & PG Engineering courses (B.Tech, M.Tech, Diploma) across ${matching.length} Odisha colleges (${govtCount} Govt, ${pvtCount} Private) via JEE Main, OJEE & SAMS.`,
      },
    };
    const custom = customCourseCopy[def.key];
    const baseTitle =
      def.kind === 'stream'
        ? `${cleanCourse} Colleges & Courses in Odisha ${academicSession}`
        : `${cleanCourse} Colleges in Odisha ${academicSession}: Eligibility & Fees`;

    pages.push({
      slug: def.key,
      def,
      courseMeta,
      cityName: null,
      citySlug: null,
      matchingColleges: matching,
      availableCities,
      titleCandidates: custom
        ? custom.titleCandidates
        : [
            baseTitle,
            `${cleanCourse} Courses & Colleges in Odisha ${currentYear}`,
            `${cleanCourse} Directory Odisha (${currentYear}) - ${matching.length} Colleges`,
          ],
      description:
        custom?.desc ??
        `Compare ${matching.length} verified ${cleanCourse} colleges in Odisha (${govtCount} Govt, ${pvtCount} Private) for ${academicSession}, with fees, eligibility, and accepted exams.`,
      h1: custom?.h1 ?? `${cleanCourse} Colleges & Programs in Odisha (${academicSession})`,
      introParagraph:
        courseMeta?.overview ||
        `Browse ${matching.length} verified ${cleanCourse} colleges across Odisha, including ${govtCount} government/autonomous and ${pvtCount} private or deemed institutions.`,
      pathname: `/${def.key}/`,
    });

    for (const cityInfo of availableCities) {
      const cityColleges = cityBuckets.get(cityInfo.citySlug)?.colleges || [];
      const cityGovt = cityColleges.filter(
        (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
      ).length;
      const cityPvt = cityColleges.length - cityGovt;

      const isBtechBhubaneswar = def.key === 'btech' && cityInfo.citySlug === 'bhubaneswar';

      pages.push({
        slug: `${def.key}/${cityInfo.citySlug}`,
        def,
        courseMeta,
        cityName: cityInfo.cityName,
        citySlug: cityInfo.citySlug,
        matchingColleges: cityColleges,
        availableCities,
        titleCandidates: isBtechBhubaneswar
          ? [
              `Top BTech Colleges in Bhubaneswar ${currentYear + 1}: Fees & Cutoffs`,
              `Top BTech Colleges in Bhubaneswar ${academicSession} (${cityColleges.length})`,
            ]
          : [
              `${cleanCourse} Colleges in ${cityInfo.cityName} ${academicSession} (${cityColleges.length})`,
              `${cleanCourse} in ${cityInfo.cityName} ${currentYear}: Verified Fees & Cutoffs`,
              `${cleanCourse} Colleges in ${cityInfo.cityName} ${currentYear}`,
            ],
        description: isBtechBhubaneswar
          ? `Top BTech colleges in Bhubaneswar ${currentYear + 1}: compare ${cityColleges.length} verified govt & private engineering colleges by fees, placements, NIRF rank & OJEE/JEE Main cutoffs.`
          : `Discover ${cityColleges.length} verified ${cleanCourse} colleges in ${cityInfo.cityName}, Odisha (${cityGovt} Govt, ${cityPvt} Private) for ${academicSession} with fees and exams.`,
        h1: isBtechBhubaneswar
          ? `Top BTech Colleges in Bhubaneswar ${currentYear + 1}: Fees, Placements & Cutoffs`
          : `${smartTitle(cleanCourse)} Colleges in ${cityInfo.cityName}, Odisha (${academicSession})`,
        introParagraph: isBtechBhubaneswar
          ? `Top BTech colleges in Bhubaneswar (${cityGovt} Government & ${cityPvt} Private/Deemed) for ${currentYear + 1}: compare total BTech fees, NIRF rankings, median placement packages, OJEE & JEE Main cutoffs, and direct official college links without login walls.`
          : `Explore ${cityColleges.length} verified ${cleanCourse} institutions located specifically in ${cityInfo.cityName}, Odisha (${cityGovt} Government and ${cityPvt} Private), excluding out-of-district campuses.`,
        pathname: `/${def.key}/${cityInfo.citySlug}/`,
      });
    }
  }

  return pages;
}

export async function getProgrammaticCoursePage(
  courseSlug: string,
  citySlug?: string | null,
): Promise<ProgrammaticCourseRouteData | null> {
  const all = await getAllProgrammaticCoursePages();
  return (
    all.find(
      (p) => p.def.key === courseSlug && (citySlug ? p.citySlug === citySlug : p.citySlug === null),
    ) ?? null
  );
}
