import fs from 'node:fs/promises';
import path from 'node:path';
import type { CollegeRecord } from '../data/types';
import { getHubBySlug, HUB_DEFINITIONS, type HubDefinition } from './hubs';
import { getSeoYear } from './year';
import { slugToTitle } from './seo-core';

const PILLARS_PATH = path.resolve(process.cwd(), 'data/seo/pillars.json');

export interface RankedCollegeRef {
  rank: number;
  slug: string;
  rawId?: string;
  name?: string | null;
  ownership?: string | null;
}

export interface KeywordPageEntry {
  slug: string;
  priority: number;
  primaryKeyword: string;
  titleTemplate: string;
  h1Template?: string | null;
  metaTemplate: string;
  rankedColleges: RankedCollegeRef[];
}

export interface LongtailDirectoryEntry {
  slug: string;
  priority: number;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntent: string | null;
  titleTemplate: string;
  h1Template?: string | null;
  metaTemplate: string;
  editorialNote: string | null;
  rankedColleges: RankedCollegeRef[];
}

export interface PillarPageEntry {
  id: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string | null;
  titleTemplate: string;
  metaDescriptionTemplate: string;
  h1Template: string | null;
  editorialNote: string | null;
  keyGroundedFacts: Record<string, string>;
  featuredCollegeSlugs: string[];
  spokeLinks: string[];
  schemaTypes: string[];
}

export interface ComparisonPageEntry {
  id: string;
  slug: string;
  fullSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  metaDescriptionTemplate: string;
  collegeSlugs: string[];
  comparisonAxes: string[];
  parentPillar: string | null;
}

export interface CityMultiStreamHubEntry {
  id: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  metaDescriptionTemplate: string;
  collegeSlugs: string[];
}

export interface TopCollegeListEntry {
  id: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string | null;
  titleTemplate: string;
  metaDescriptionTemplate: string;
  h1Template: string | null;
  rankedCollegeSlugs: string[];
}

export interface CourseWisePageEntry {
  id: string;
  course: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  metaDescriptionTemplate: string;
  h1Template: string | null;
  entranceExams: string[];
  rankedCollegeSlugs: string[];
}

export interface PillarsDataset {
  generatedAt: string;
  sourceSummary: string;
  aliases: Record<string, string>;
  keywordPages: KeywordPageEntry[];
  longtailDirectoryPages: LongtailDirectoryEntry[];
  pillarPages: PillarPageEntry[];
  comparisonPages: ComparisonPageEntry[];
  cityMultiStreamHubs: CityMultiStreamHubEntry[];
  topCollegePillarLists: TopCollegeListEntry[];
  courseWisePages: CourseWisePageEntry[];
}

export type UnifiedPageKind =
  | 'hub'
  | 'keyword-directory'
  | 'longtail-directory'
  | 'pillar-guide'
  | 'city-hub'
  | 'top-list'
  | 'course-wise';

export interface UnifiedFlatPage {
  slug: string;
  kind: UnifiedPageKind;
  label: string;
  badgeLabel: string;
  h1: string;
  titleCandidates: string[];
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  editorialNote: string | null;
  keyGroundedFacts: Record<string, string> | null;
  rankedRefs: RankedCollegeRef[];
  hubDefinition: HubDefinition | null;
  defaultExams: string[];
  spokeLinks: string[];
  includeArticleSchema: boolean;
  lockedCity?: string;
}

let cachedDataset: PillarsDataset | null = null;

export function applySeoTokens(template: string): string {
  const { currentYear, academicSession, admissionYear } = getSeoYear();
  return template
    .replace(/\{ADMISSION_YEAR\}/g, String(admissionYear))
    .replace(/\{YEAR\}/g, String(currentYear))
    .replace(/\{SESSION\}/g, academicSession)
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildTitleCandidates(primary: string): string[] {
  const clean = applySeoTokens(primary);
  const { currentYear } = getSeoYear();
  const list: string[] = [clean];

  // Compact variant if template is slightly > 60 chars (e.g. removing trailing '& Fees' or replacing 'Colleges in Odisha')
  list.push(
    clean
      .replace(/\s+&\s+Fees$/i, '')
      .replace(/\s+-\s+Govt\s+&\s+Private\s+Fees$/i, ' - Odisha')
      .replace(/^Top\s+/i, '')
      .trim(),
  );
  list.push(
    clean
      .replace(/Colleges in Odisha/gi, 'Colleges Odisha')
      .replace(/\s+&\s+[^-]+$/i, '')
      .trim(),
  );
  list.push(`${clean.slice(0, 50).replace(/\s+\S*$/, '')} ${currentYear}`.trim());
  return Array.from(new Set(list)).filter(Boolean);
}

export async function getPillarsDataset(): Promise<PillarsDataset> {
  if (cachedDataset) return cachedDataset;
  const raw = await fs.readFile(PILLARS_PATH, 'utf8');
  cachedDataset = JSON.parse(raw) as PillarsDataset;
  return cachedDataset;
}

function toTitleLabel(slug: string): string {
  return slugToTitle(slug);
}

export async function getUnifiedFlatPages(): Promise<UnifiedFlatPage[]> {
  const ds = await getPillarsDataset();
  const { currentYear, academicSession } = getSeoYear();

  const kwMap = new Map(ds.keywordPages.map((k) => [k.slug, k]));
  const cityHubMap = new Map(ds.cityMultiStreamHubs.map((c) => [c.slug, c]));

  const pagesBySlug = new Map<string, UnifiedFlatPage>();

  // 1. Register core 17 HUB_DEFINITIONS (enriched with keywordPages / cityMultiStreamHubs ranking & metadata if present)
  for (const hub of HUB_DEFINITIONS) {
    const kw = kwMap.get(hub.slug);
    const city = cityHubMap.get(hub.slug);

    const baseShort = hub.shortLabel.replace(/\s+in\s+Odisha$/i, '').trim();
    const isOwnershipHub =
      hub.slug === 'private-colleges-odisha' || hub.slug === 'government-colleges-odisha';

    const h1 =
      kw?.h1Template
        ? applySeoTokens(kw.h1Template)
        : hub.kind === 'city'
          ? `${hub.h1Prefix} ${currentYear} - Top Institutes & Courses`
          : isOwnershipHub
            ? `${hub.h1Prefix} ${currentYear} - Fees, NIRF & Courses`
            : `${hub.h1Prefix} ${currentYear} - Govt & Private`;

    const titleCandidates =
      kw?.h1Template
        ? [...buildTitleCandidates(kw.titleTemplate), `${hub.h1Prefix} ${currentYear} - Govt & Private`]
        : hub.kind === 'city'
          ? [
              `${hub.h1Prefix} ${currentYear} - Govt & Private`,
              `Best ${hub.shortLabel} ${currentYear} - Fees & Cutoffs`,
              ...(city ? buildTitleCandidates(city.titleTemplate) : []),
            ]
          : isOwnershipHub
            ? [
                `Top ${baseShort} in Odisha ${currentYear}: Fees & NIRF`,
                `${hub.h1Prefix} ${currentYear} - Courses & Exams`,
                ...(kw ? buildTitleCandidates(kw.titleTemplate) : []),
              ]
            : [
                `${hub.h1Prefix} ${currentYear} - Govt & Private`,
                `Top ${baseShort} in Odisha ${currentYear} - Govt & Private`,
                `Top ${baseShort} in Odisha ${currentYear}`,
                ...(kw ? buildTitleCandidates(kw.titleTemplate) : []),
              ];

    const description = kw
      ? applySeoTokens(kw.metaTemplate)
      : city
        ? applySeoTokens(city.metaDescriptionTemplate)
        : `Explore top government and private ${hub.descriptionTopic} for ${academicSession}. Compare NIRF rankings, total fees, placements, and entrance exams.`;

    const rankedRefs: RankedCollegeRef[] = kw
      ? kw.rankedColleges
      : city
        ? city.collegeSlugs.map((slug, idx) => ({ rank: idx + 1, slug }))
        : [];

    const lockedCity =
      hub.kind === 'city'
        ? hub.slug.replace('colleges-', '').replace(/^[a-z]/, (c) => c.toUpperCase())
        : undefined;

    pagesBySlug.set(hub.slug, {
      slug: hub.slug,
      kind: 'hub',
      label: hub.label,
      badgeLabel: hub.kind === 'city' ? 'City Hub' : 'Odisha Directory',
      h1,
      titleCandidates,
      description,
      primaryKeyword: kw?.primaryKeyword || city?.primaryKeyword || hub.label.toLowerCase(),
      secondaryKeywords: city?.secondaryKeywords || [],
      editorialNote: null,
      keyGroundedFacts: null,
      rankedRefs,
      hubDefinition: hub,
      defaultExams: hub.defaultExams,
      spokeLinks: hub.relatedHubSlugs.map((s) => `/${s}/`),
      includeArticleSchema: false,
      lockedCity,
    });
  }

  // 2. Register additional keywordPages (private-engineering-colleges-odisha, government-engineering-colleges-odisha)
  for (const kw of ds.keywordPages) {
    if (pagesBySlug.has(kw.slug)) continue;
    const isPrivate = kw.slug.includes('private-engineering');
    const title = applySeoTokens(kw.titleTemplate);
    pagesBySlug.set(kw.slug, {
      slug: kw.slug,
      kind: 'keyword-directory',
      label: toTitleLabel(kw.slug),
      badgeLabel: isPrivate ? 'Private Engineering' : 'Government Engineering',
      h1: title,
      titleCandidates: buildTitleCandidates(kw.titleTemplate),
      description: applySeoTokens(kw.metaTemplate),
      primaryKeyword: kw.primaryKeyword,
      secondaryKeywords: [],
      editorialNote: null,
      keyGroundedFacts: null,
      rankedRefs: kw.rankedColleges,
      hubDefinition: {
        slug: kw.slug,
        label: toTitleLabel(kw.slug),
        shortLabel: isPrivate ? 'Private Engineering' : 'Govt Engineering',
        kind: 'stream',
        descriptionTopic: isPrivate
          ? 'private BTech engineering colleges and deemed universities in Odisha'
          : 'government engineering colleges and national institutes in Odisha',
        h1Prefix: title.replace(/\s+\d{4}.*$/, ''),
        filterFn: (c: CollegeRecord) =>
          c.categorySlugs.includes('engineering') &&
          (isPrivate ? c.ownership === 'Private' : c.ownership === 'Government' || c.ownership === 'Government-Aided'),
        defaultExams: isPrivate ? ['KIITEE', 'SAAT', 'JEE Main', 'OJEE'] : ['JEE Main', 'JEE Advanced', 'OJEE'],
        relatedHubSlugs: [
          'engineering-colleges-odisha',
          'btech-colleges-odisha',
          isPrivate ? 'government-engineering-colleges-odisha' : 'private-engineering-colleges-odisha',
          'ojee-engineering-colleges-odisha',
        ],
      },
      defaultExams: isPrivate ? ['KIITEE', 'SAAT', 'JEE Main', 'OJEE'] : ['JEE Main', 'JEE Advanced', 'OJEE'],
      spokeLinks: [
        '/engineering-colleges-odisha/',
        '/btech-colleges-odisha/',
        isPrivate ? '/government-engineering-colleges-odisha/' : '/private-engineering-colleges-odisha/',
        '/ojee-engineering-colleges-odisha/',
      ],
      includeArticleSchema: false,
    });
  }

  // 3. Register additional cityMultiStreamHubs (Balasore, Puri)
  for (const city of ds.cityMultiStreamHubs) {
    if (pagesBySlug.has(city.slug)) continue;
    const citySlug = city.slug.replace('colleges-', '');
    const cityName = citySlug.charAt(0).toUpperCase() + citySlug.slice(1);
    const title = applySeoTokens(city.titleTemplate);
    pagesBySlug.set(city.slug, {
      slug: city.slug,
      kind: 'city-hub',
      label: `Colleges in ${cityName}`,
      badgeLabel: `${cityName} City Hub`,
      h1: title,
      titleCandidates: buildTitleCandidates(city.titleTemplate),
      description: applySeoTokens(city.metaDescriptionTemplate),
      primaryKeyword: city.primaryKeyword,
      secondaryKeywords: city.secondaryKeywords,
      editorialNote: null,
      keyGroundedFacts: null,
      rankedRefs: city.collegeSlugs.map((slug, idx) => ({ rank: idx + 1, slug })),
      hubDefinition: {
        slug: city.slug,
        label: `Colleges in ${cityName}`,
        shortLabel: `${cityName} Colleges`,
        kind: 'city',
        descriptionTopic: `colleges and universities in ${cityName}, Odisha`,
        h1Prefix: `Colleges in ${cityName}`,
        filterFn: (c: CollegeRecord) => c.city === citySlug,
        defaultExams: ['SAMS Odisha', 'CPET', 'NEET-UG'],
        relatedHubSlugs: ['colleges-odisha', 'universities-odisha', 'medical-colleges-odisha', 'colleges-bhubaneswar'],
      },
      defaultExams: ['SAMS Odisha', 'CPET', 'NEET-UG'],
      spokeLinks: ['/colleges-odisha/', '/universities-odisha/', '/medical-colleges-odisha/'],
      includeArticleSchema: false,
      lockedCity: cityName,
    });
  }

  // 4. Register longtailDirectoryPages (16 hubs)
  for (const lt of ds.longtailDirectoryPages) {
    if (pagesBySlug.has(lt.slug)) continue;
    const title = applySeoTokens(lt.titleTemplate);
    const h1 = lt.h1Template ? applySeoTokens(lt.h1Template) : title;
    const label = toTitleLabel(lt.slug);
    const defaultExams = lt.slug.includes('mbbs') || lt.slug.includes('medical')
      ? ['NEET-UG', 'OJEE Medical Counseling']
      : lt.slug.includes('diploma') || lt.slug.includes('polytechnic')
        ? ['SAMS Odisha Diploma (10th Merit)', 'SCTE&VT Odisha', 'OJEE Lateral Entry']
        : lt.slug.includes('mba')
          ? ['CAT', 'XAT', 'CMAT', 'OJEE MBA']
          : lt.slug.includes('mca')
            ? ['OJEE MCA', 'NIMCET']
            : lt.slug.includes('bca') || lt.slug.includes('degree')
              ? ['SAMS Odisha', 'CPET', 'Institutional Entrance']
              : ['JEE Main', 'OJEE', 'KIITEE', 'SAAT'];

    const lockedCity = lt.slug.includes('bhubaneswar') ? 'Bhubaneswar' : undefined;

    pagesBySlug.set(lt.slug, {
      slug: lt.slug,
      kind: 'longtail-directory',
      label,
      badgeLabel: lt.searchIntent || 'Targeted Directory',
      h1,
      titleCandidates: buildTitleCandidates(lt.titleTemplate),
      description: applySeoTokens(lt.metaTemplate),
      primaryKeyword: lt.primaryKeyword,
      secondaryKeywords: lt.secondaryKeywords ?? [],
      editorialNote: lt.editorialNote,
      keyGroundedFacts: null,
      rankedRefs: lt.rankedColleges,
      hubDefinition: null,
      defaultExams,
      spokeLinks: [
        '/colleges-odisha/',
        '/ojee-counselling-odisha/',
        '/engineering-colleges-odisha/',
        '/mba-colleges-odisha/',
      ],
      includeArticleSchema: false,
      lockedCity,
    });
  }

  // 5. Register pillarPages (5 authoritative counselling/scholarship/cutoff hubs)
  for (const pl of ds.pillarPages) {
    const h1 = pl.h1Template ? applySeoTokens(pl.h1Template) : applySeoTokens(pl.titleTemplate);
    pagesBySlug.set(pl.slug, {
      slug: pl.slug,
      kind: 'pillar-guide',
      label: toTitleLabel(pl.slug),
      badgeLabel: 'Pillar Guide',
      h1,
      titleCandidates: buildTitleCandidates(pl.titleTemplate),
      description: applySeoTokens(pl.metaDescriptionTemplate),
      primaryKeyword: pl.primaryKeyword,
      secondaryKeywords: pl.secondaryKeywords,
      editorialNote: pl.editorialNote,
      keyGroundedFacts: pl.keyGroundedFacts,
      rankedRefs: pl.featuredCollegeSlugs.map((slug, idx) => ({ rank: idx + 1, slug })),
      hubDefinition: null,
      defaultExams: ['OJEE', 'JEE Main', 'NEET-UG', 'SAMS Odisha'],
      spokeLinks: pl.spokeLinks,
      includeArticleSchema: true,
    });
  }

  // 6. Register topCollegePillarLists (12 listicle hubs)
  for (const tp of ds.topCollegePillarLists) {
    if (pagesBySlug.has(tp.slug)) continue;
    const h1 = tp.h1Template ? applySeoTokens(tp.h1Template) : applySeoTokens(tp.titleTemplate);
    pagesBySlug.set(tp.slug, {
      slug: tp.slug,
      kind: 'top-list',
      label: toTitleLabel(tp.slug),
      badgeLabel: 'Ranked Pillar List',
      h1,
      titleCandidates: buildTitleCandidates(tp.titleTemplate),
      description: applySeoTokens(tp.metaDescriptionTemplate),
      primaryKeyword: tp.primaryKeyword,
      secondaryKeywords: tp.secondaryKeywords,
      editorialNote: null,
      keyGroundedFacts: null,
      rankedRefs: tp.rankedCollegeSlugs.map((slug, idx) => ({ rank: idx + 1, slug })),
      hubDefinition: null,
      defaultExams: ['NIRF', 'JEE Main', 'OJEE', 'CAT', 'SAMS Odisha'],
      spokeLinks: [
        '/top-10-colleges-in-odisha/',
        '/nirf-ranked-colleges-in-odisha/',
        '/colleges-odisha/',
        '/ojee-counselling-odisha/',
      ],
      includeArticleSchema: true,
    });
  }

  // 7. Register courseWisePages (10 course-wise directories)
  for (const cw of ds.courseWisePages) {
    if (pagesBySlug.has(cw.slug)) continue;
    const h1 = cw.h1Template ? applySeoTokens(cw.h1Template) : applySeoTokens(cw.titleTemplate);
    pagesBySlug.set(cw.slug, {
      slug: cw.slug,
      kind: 'course-wise',
      label: `${cw.course} Colleges in Odisha`,
      badgeLabel: `${cw.course} Directory`,
      h1,
      titleCandidates: buildTitleCandidates(cw.titleTemplate),
      description: applySeoTokens(cw.metaDescriptionTemplate),
      primaryKeyword: cw.primaryKeyword,
      secondaryKeywords: cw.secondaryKeywords,
      editorialNote: null,
      keyGroundedFacts: null,
      rankedRefs: cw.rankedCollegeSlugs.map((slug, idx) => ({ rank: idx + 1, slug })),
      hubDefinition: null,
      defaultExams: cw.entranceExams,
      spokeLinks: [
        '/colleges-odisha/',
        '/ojee-counselling-odisha/',
        '/sams-odisha-plus-3-admission/',
        '/bpharm-colleges-in-odisha/',
        '/law-colleges-in-odisha/',
      ],
      includeArticleSchema: false,
    });
  }

  return Array.from(pagesBySlug.values());
}

export async function getFlatPageBySlug(slug: string): Promise<UnifiedFlatPage | undefined> {
  const all = await getUnifiedFlatPages();
  return all.find((p) => p.slug === slug);
}

export async function getComparisonPages(): Promise<ComparisonPageEntry[]> {
  const ds = await getPillarsDataset();
  return ds.comparisonPages;
}

export async function getComparisonBySlug(slug: string): Promise<ComparisonPageEntry | undefined> {
  const all = await getComparisonPages();
  return all.find((c) => c.slug === slug);
}

export function getCoreHubBySlug(slug: string) {
  return getHubBySlug(slug);
}
