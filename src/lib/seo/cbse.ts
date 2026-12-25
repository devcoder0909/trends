import fs from 'node:fs/promises';
import path from 'node:path';
import { applySeoTokens, buildTitleCandidates } from './pillars';
import { smartTitle } from './seo-core';
import { getSeoYear } from './year';

const CBSE_DATA_PATH = path.resolve(process.cwd(), 'data/seo/cbse.json');

export interface CbseMainPillar {
  id: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  titleTemplate: string;
  metaDescriptionTemplate: string;
  h1Template: string;
  keySubjects: string[];
  keyStreams: string[];
  officialSources: string[];
  spokeLinks: string[];
}

export interface CbseSubjectPage {
  id: string;
  classLevel: 'Class 10' | 'Class 12' | string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  subjectCodes: string[];
  officialSources: string[];
}

export interface CbseFunnelPage {
  id: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  titleTemplate: string;
  metaDescriptionTemplate: string;
  internalCollegeFunnels: string[];
}

export interface CbseDataset {
  generatedAt: string;
  strategy: string;
  officialSources: string[];
  mainPillars: CbseMainPillar[];
  subjectCoursePages: CbseSubjectPage[];
  funnelPages: CbseFunnelPage[];
}

export type CbsePageKind = 'cbse-pillar' | 'cbse-subject' | 'cbse-funnel';

export interface UnifiedCbsePage {
  id: string;
  slug: string;
  kind: CbsePageKind;
  label: string;
  badgeLabel: string;
  classLevel: string;
  h1: string;
  titleCandidates: string[];
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  keySubjects: string[];
  keyStreams: string[];
  subjectCodes: string[];
  officialSources: string[];
  spokeLinks: string[];
  internalCollegeFunnels: string[];
  isCalculator: boolean;
}

let cachedCbse: CbseDataset | null = null;

export async function getCbseDataset(): Promise<CbseDataset> {
  if (cachedCbse) return cachedCbse;
  const raw = await fs.readFile(CBSE_DATA_PATH, 'utf8');
  cachedCbse = JSON.parse(raw) as CbseDataset;
  return cachedCbse;
}

function makeSubjectShortTitle(s: CbseSubjectPage, session: string): string[] {
  const full = applySeoTokens(s.titleTemplate);
  const mapCompact: Record<string, string> = {
    'cbse-10-maths': `CBSE Class 10 Maths ${session}: Standard vs Basic & SQP`,
    'cbse-10-science': `CBSE Class 10 Science ${session}: Physics Chem Bio & SQP`,
    'cbse-10-sst': `CBSE Class 10 SST ${session}: Syllabus, Map Work & SQP`,
    'cbse-10-english': `CBSE Class 10 English ${session}: Literature & SQP`,
    'cbse-12-physics': `CBSE Class 12 Physics ${session}: Syllabus & Sample Paper`,
    'cbse-12-chemistry': `CBSE Class 12 Chemistry ${session}: Syllabus & SQP`,
    'cbse-12-maths': `CBSE Class 12 Maths ${session}: Core vs Applied & SQP`,
    'cbse-12-biology': `CBSE Class 12 Biology ${session}: Syllabus & Sample Paper`,
    'cbse-12-commerce': `CBSE Class 12 Commerce ${session}: Accounts BST & Eco SQP`,
    'cbse-12-cs-ip': `CBSE Class 12 CS & IP ${session}: Python, SQL & SQP`,
  };
  return Array.from(
    new Set([full, mapCompact[s.id] || '', ...buildTitleCandidates(s.titleTemplate)].filter(Boolean)),
  );
}

function makeSubjectDescription(s: CbseSubjectPage, session: string): string {
  const codes = s.subjectCodes.join(', ');
  const subjectName = smartTitle(s.primaryKeyword.replace(/^cbse class (10|12)\s*/i, ''));
  const compact = `CBSE ${s.classLevel} ${subjectName} (${session}) syllabus, code ${codes}, marking scheme & SQP PDFs.`;
  const base = `CBSE ${s.classLevel} ${subjectName} (${session}) syllabus, code ${codes}, marking scheme, sample paper PDFs & prep guide.`;
  const candidate = base.length <= 155 ? base : compact;
  if (candidate.length >= 140) return candidate;
  const withOfficial = `${candidate} Includes official cbseacademic.nic.in blueprint.`;
  if (withOfficial.length <= 155) return withOfficial;
  const shortOfficial = `${candidate} Check cbseacademic.nic.in guide.`;
  return shortOfficial.length <= 155 ? shortOfficial : `${candidate} Official NCERT guide.`;
}

function toHumanLabel(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bCbse\b/g, 'CBSE')
    .replace(/\bSqp\b/g, 'SQP')
    .replace(/\bIp\b/g, 'IP')
    .replace(/\bCs\b/g, 'CS');
}

export async function getUnifiedCbsePages(): Promise<UnifiedCbsePage[]> {
  const ds = await getCbseDataset();
  const { currentYear, academicSession, admissionYear } = getSeoYear();
  const pages: UnifiedCbsePage[] = [];

  for (const p of ds.mainPillars) {
    const isExamYearPillar =
      p.id === 'cbse-pillar-datesheet' ||
      p.id === 'cbse-pillar-two-phase' ||
      p.id === 'cbse-pillar-practical-admit';
    const replaceExamYear = (str: string) =>
      isExamYearPillar
        ? str.replaceAll('{YEAR}', String(admissionYear)).replaceAll('{SESSION}', academicSession)
        : applySeoTokens(str);

    const h1 = replaceExamYear(p.h1Template || p.titleTemplate);
    const compactPillarMap: Record<string, string> = {
      'cbse-pillar-datesheet': `CBSE Date Sheet ${admissionYear} Class 10 & 12 - Time Table`,
      'cbse-pillar-two-phase': `CBSE Class 10 Two-Phase Exam ${admissionYear}: Rules Guide`,
      'cbse-pillar-practical-admit': `CBSE Practical Exam & Admit Card ${admissionYear}: SOP`,
    };
    const titleCandidates = Array.from(
      new Set([
        compactPillarMap[p.id] || '',
        replaceExamYear(p.titleTemplate),
        replaceExamYear(p.titleTemplate)
          .replace(/Sample Papers & Date Sheet/i, 'Syllabus & SQP')
          .replace(/Syllabus, Passing Marks & Date Sheet/i, 'Syllabus & Passing Marks')
          .replace(/Passing Marks, Streams & SQP/i, 'Streams & Passing Marks')
          .replace(/Streams, Syllabus, SQP & Date Sheet/i, 'Syllabus & Streams')
          .replace(/Subject-Wise PDF & Weightage/i, 'Subject-Wise PDF')
          .replace(/SQP & Marking Scheme/i, 'SQP & Blueprint')
          .replace(/Subject-Wise Time Table/i, 'Time Table PDF'),
        `CBSE Board ${p.primaryKeyword.replace(/^cbse\s*/i, '')} ${isExamYearPillar ? admissionYear : currentYear}`,
      ].filter(Boolean)),
    );

    const defaultSpokes =
      p.spokeLinks.length > 0
        ? p.spokeLinks
        : p.id.includes('10')
          ? ['/cbse-class-10/', '/cbse-sample-papers-class-10-12/', '/courses-after-10th/']
          : p.id.includes('12')
            ? ['/cbse-class-12/', '/cbse-sample-papers-class-10-12/', '/courses-after-12th-science/']
            : ['/cbse-class-10/', '/cbse-class-12/', '/cbse-class-10-syllabus/', '/cbse-class-12-syllabus/'];

    const funnels =
      p.id.includes('10')
        ? ['/courses-after-10th/', '/cbse-bhubaneswar-region-odisha/', '/polytechnic-colleges-in-odisha/']
        : ['/courses-after-12th-science/', '/courses-after-12th-commerce/', '/sams-odisha-plus-3-admission/', '/ojee-counselling-odisha/'];

    pages.push({
      id: p.id,
      slug: p.slug,
      kind: 'cbse-pillar',
      label: toHumanLabel(p.slug),
      badgeLabel: 'CBSE Board Pillar',
      classLevel: p.id.includes('10') && !p.id.includes('12') ? 'Class 10' : p.id.includes('12') && !p.id.includes('10') ? 'Class 12' : 'Class 10 & 12',
      h1,
      titleCandidates,
      description: replaceExamYear(p.metaDescriptionTemplate),
      primaryKeyword: p.primaryKeyword,
      secondaryKeywords: p.secondaryKeywords,
      keySubjects: p.keySubjects,
      keyStreams: p.keyStreams,
      subjectCodes: [],
      officialSources: p.officialSources,
      spokeLinks: defaultSpokes,
      internalCollegeFunnels: funnels,
      isCalculator: false,
    });
  }

  for (const s of ds.subjectCoursePages) {
    const isClass10 = s.classLevel === 'Class 10';
    const siblingSlugs = ds.subjectCoursePages
      .filter((other) => other.classLevel === s.classLevel && other.slug !== s.slug)
      .map((other) => `/${other.slug}/`);

    const classHub = isClass10 ? '/cbse-class-10/' : '/cbse-class-12/';
    const syllabusHub = isClass10 ? '/cbse-class-10-syllabus/' : '/cbse-class-12-syllabus/';

    const funnels = isClass10
      ? ['/courses-after-10th/', '/cbse-10th-12th-percentage-calculator/', '/polytechnic-colleges-in-odisha/']
      : s.id.includes('commerce')
        ? ['/courses-after-12th-commerce/', '/top-bcom-colleges-in-odisha/', '/top-bba-colleges-in-odisha/']
        : s.id.includes('biology')
          ? ['/courses-after-12th-science/', '/medical-colleges-odisha/', '/odisha-neet-ug-counselling/', '/bpharm-colleges-in-odisha/']
          : ['/courses-after-12th-science/', '/btech-colleges-odisha/', '/odisha-btech-cutoff-jee-main/', '/bca-colleges-odisha/'];

    pages.push({
      id: s.id,
      slug: s.slug,
      kind: 'cbse-subject',
      label: toHumanLabel(s.slug),
      badgeLabel: `CBSE ${s.classLevel} Subject`,
      classLevel: s.classLevel,
      h1: applySeoTokens(s.titleTemplate),
      titleCandidates: makeSubjectShortTitle(s, academicSession),
      description: makeSubjectDescription(s, academicSession),
      primaryKeyword: s.primaryKeyword,
      secondaryKeywords: s.secondaryKeywords,
      keySubjects: [],
      keyStreams: [],
      subjectCodes: s.subjectCodes,
      officialSources: s.officialSources,
      spokeLinks: [classHub, syllabusHub, '/cbse-sample-papers-class-10-12/', ...siblingSlugs],
      internalCollegeFunnels: funnels,
      isCalculator: false,
    });
  }

  for (const f of ds.funnelPages) {
    const title = f.titleTemplate
      .replaceAll('{YEAR}', String(admissionYear))
      .replaceAll('{SESSION}', academicSession)
      .replace(/\s+/g, ' ')
      .trim();
    const titleCandidates = Array.from(
      new Set([
        title,
        title.replace(/\(Odisha\)\s*/i, '').replace(/Best of 5 Rule/i, 'Best of 5'),
        ...buildTitleCandidates(
          f.titleTemplate.replaceAll('{YEAR}', String(admissionYear)).replaceAll('{SESSION}', academicSession),
        ),
      ]),
    );

    const classLevel = f.slug.includes('10th') && !f.slug.includes('12th') ? 'After Class 10' : f.slug.includes('12th') && !f.slug.includes('10th') ? 'After Class 12' : 'Class 10 & 12';

    pages.push({
      id: f.id,
      slug: f.slug,
      kind: 'cbse-funnel',
      label: toHumanLabel(f.slug),
      badgeLabel: f.slug.includes('percentage') ? 'Interactive Calculator' : 'Career & Admission Guide',
      classLevel,
      h1: title,
      titleCandidates,
      description: f.metaDescriptionTemplate
        .replaceAll('{YEAR}', String(admissionYear))
        .replaceAll('{SESSION}', academicSession)
        .replace(/\s+/g, ' ')
        .trim(),
      primaryKeyword: f.primaryKeyword,
      secondaryKeywords: f.secondaryKeywords,
      keySubjects: [],
      keyStreams: [],
      subjectCodes: [],
      officialSources: ['https://cbseacademic.nic.in', 'https://www.samsodisha.gov.in', 'https://ojee.nic.in'],
      spokeLinks: [
        '/cbse-class-10/',
        '/cbse-class-12/',
        '/cbse-bhubaneswar-region-odisha/',
        '/cbse-10th-12th-percentage-calculator/',
      ],
      internalCollegeFunnels: f.internalCollegeFunnels,
      isCalculator: f.slug === 'cbse-10th-12th-percentage-calculator',
    });
  }

  return pages;
}

export async function getCbsePageBySlug(slug: string): Promise<UnifiedCbsePage | undefined> {
  const all = await getUnifiedCbsePages();
  return all.find((p) => p.slug === slug);
}
