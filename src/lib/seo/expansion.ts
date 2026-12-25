import fs from 'node:fs/promises';
import path from 'node:path';
import { applySeoTokens, buildTitleCandidates } from './pillars';
import { getSeoYear } from './year';

const EXPANSION_PATH = path.resolve(process.cwd(), 'data/seo/expansion.json');

export interface ChseBseBoardPillar {
  id: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  metaDescriptionTemplate: string;
  officialPortal: string;
  funnelLinks: string[];
}

export interface EntranceExamHub {
  id: string;
  slug: string;
  fullSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  metaDescriptionTemplate: string;
  officialPortal: string;
  acceptingCollegeSlugs: string[];
}

export interface InteractiveToolEntry {
  id: string;
  slug: string;
  fullSlug: string;
  primaryKeyword: string;
  titleTemplate: string;
  metaDescriptionTemplate: string;
  toolInputs: string[];
}

export interface TrustPageEntry {
  id: string;
  slug: string;
  fullSlug: string;
  titleTemplate: string;
  metaDescriptionTemplate: string;
  verifiedOfficialSources: string[];
}

export interface ExpansionDataset {
  generatedAt: string;
  project: string;
  chseBseBoardPillars: ChseBseBoardPillar[];
  entranceExamHubs: EntranceExamHub[];
  interactiveTools: InteractiveToolEntry[];
  trustPages: TrustPageEntry[];
}

export interface UnifiedBoardPillarPage {
  id: string;
  slug: string;
  label: string;
  badgeLabel: string;
  boardLevel: string;
  h1: string;
  titleCandidates: string[];
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  officialPortal: string;
  funnelLinks: string[];
  isCalculator: boolean;
}

let cachedExpansion: ExpansionDataset | null = null;

export async function getExpansionDataset(): Promise<ExpansionDataset> {
  if (cachedExpansion) return cachedExpansion;
  const raw = await fs.readFile(EXPANSION_PATH, 'utf8');
  cachedExpansion = JSON.parse(raw) as ExpansionDataset;
  return cachedExpansion;
}

function toBoardLabel(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bBse\b/g, 'BSE')
    .replace(/\bChse\b/g, 'CHSE')
    .replace(/\bSams\b/g, 'SAMS')
    .replace(/\bPlus 2\b/g, '+2')
    .replace(/\bPlus 3\b/g, '+3');
}

export async function getUnifiedBoardPillars(): Promise<UnifiedBoardPillarPage[]> {
  const ds = await getExpansionDataset();
  const { academicSession, admissionYear } = getSeoYear();

  return ds.chseBseBoardPillars.map((p) => {
    const rawTitle = applySeoTokens(p.titleTemplate);
    const compactMap: Record<string, string> = {
      'board-bse-odisha-10th': `BSE Odisha 10th (HSC) ${admissionYear}: Result & Dates`,
      'board-bse-10th-syllabus-pyq': `BSE Odisha 10th Syllabus & Model Papers ${academicSession}`,
      'board-chse-odisha-plus2': `CHSE Odisha +2 (12th) ${admissionYear}: Admit Card & Dates`,
      'board-chse-syllabus-pyq': `CHSE +2 (12th) Syllabus & PYQs ${academicSession}`,
      'board-sams-plus2-admission': `SAMS Odisha +2 Admission ${admissionYear}: Merit & Dates`,
      'board-chse-science-after-12th': `Courses After +2 Science Odisha ${admissionYear}: BTech & MBBS`,
      'board-chse-commerce-arts-after-12th': `Courses After +2 Commerce & Arts Odisha ${admissionYear}`,
      'board-bse-chse-calculator': `BSE 10th & CHSE 12th Calculator ${admissionYear} (Odisha)`,
    };
    const candidates = Array.from(
      new Set([rawTitle, compactMap[p.id] || '', ...buildTitleCandidates(p.titleTemplate)].filter(Boolean)),
    );

    const boardLevel =
      p.id.includes('10th') || p.id.includes('plus2-admission')
        ? 'Class 10 / +2'
        : p.id.includes('calculator')
          ? 'Class 10 & +2'
          : 'CHSE +2';

    return {
      id: p.id,
      slug: p.slug,
      label: toBoardLabel(p.slug),
      badgeLabel: p.id.includes('calculator') ? 'Interactive Calculator' : 'Odisha Board Hub',
      boardLevel,
      h1: rawTitle,
      titleCandidates: candidates,
      description: applySeoTokens(p.metaDescriptionTemplate),
      primaryKeyword: p.primaryKeyword,
      secondaryKeywords: p.secondaryKeywords,
      officialPortal: p.officialPortal,
      funnelLinks: p.funnelLinks.length > 0 ? p.funnelLinks : ['/chse-odisha-plus-2/', '/sams-odisha-plus-3-admission/'],
      isCalculator: p.slug === 'bse-chse-odisha-percentage-calculator',
    };
  });
}

export async function getBoardPillarBySlug(slug: string): Promise<UnifiedBoardPillarPage | undefined> {
  const all = await getUnifiedBoardPillars();
  return all.find((p) => p.slug === slug);
}

export async function getEntranceExamHubs(): Promise<EntranceExamHub[]> {
  const ds = await getExpansionDataset();
  return ds.entranceExamHubs;
}

export async function getEntranceExamBySlug(slug: string): Promise<EntranceExamHub | undefined> {
  const all = await getEntranceExamHubs();
  return all.find((e) => e.slug === slug);
}

export async function getInteractiveTools(): Promise<InteractiveToolEntry[]> {
  const ds = await getExpansionDataset();
  return ds.interactiveTools;
}

export async function getInteractiveToolBySlug(slug: string): Promise<InteractiveToolEntry | undefined> {
  const all = await getInteractiveTools();
  return all.find((t) => t.slug === slug);
}

export async function getTrustPageBySlug(slug: string): Promise<TrustPageEntry | undefined> {
  const ds = await getExpansionDataset();
  return ds.trustPages.find((t) => t.slug === slug);
}
