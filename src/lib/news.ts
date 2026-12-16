import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';

export type NewsCategory = 'Boards' | 'Exams' | 'Colleges' | 'Scholarships';

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Boards',
  'Exams',
  'Colleges',
  'Scholarships',
];

export interface NewsFaqItem {
  q: string;
  a: string;
}

export interface NewsFrontmatter {
  title: string;
  slug: string;
  category: NewsCategory;
  publishedAt: string;
  updatedAt: string;
  summary: string;
  tags: string[];
  featured: boolean;
  faqs: NewsFaqItem[];
  examSlug?: string;
  focusKeyword?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
}

export interface NewsPost extends NewsFrontmatter {
  content: string;
  contentHtml: string;
  readingMinutes: number;
  urlPath: string;
}

const NEWS_DIR = path.resolve(process.cwd(), 'content/news');

const VALID_CATEGORIES = new Set<string>(NEWS_CATEGORIES);

function normalizeCategory(raw: unknown): NewsCategory {
  if (typeof raw === 'string' && VALID_CATEGORIES.has(raw.trim())) {
    return raw.trim() as NewsCategory;
  }
  return 'Boards';
}

function normalizeIsoDate(raw: unknown, fallback = '2026-12-16'): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}/.test(raw.trim())) {
    return raw.trim().slice(0, 10);
  }
  return fallback;
}

function normalizeFaqs(raw: unknown): NewsFaqItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const obj = item as Record<string, unknown>;
      const q = typeof obj.q === 'string' ? obj.q.trim() : '';
      const a = typeof obj.a === 'string' ? obj.a.trim() : '';
      return q && a ? { q, a } : null;
    })
    .filter((item): item is NewsFaqItem => item !== null);
}

function enhanceRenderedHtml(html: string): string {
  return html
    .replace(
      /<table(\s[^>]*)?>([\s\S]*?)<\/table>/gi,
      (_match, attrs = '', inner) =>
        `<div class="table-shell" data-hscroll="true"><table class="data-table"${attrs}>${inner}</table></div>`,
    )
    .replace(
      /<a\s+href="(https?:\/\/[^"]+)"([^>]*)>/gi,
      (_match, href, rest = '') =>
        rest.includes('target=')
          ? `<a href="${href}"${rest}>`
          : `<a href="${href}" target="_blank" rel="noopener noreferrer"${rest}>`,
    );
}

async function renderMarkdown(markdown: string): Promise<string> {
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: true })
    .process(markdown);
  return enhanceRenderedHtml(String(processed));
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`|\-[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function formatNewsDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function getRelatedHubsForNews(post: Pick<NewsPost, 'category' | 'tags'>): Array<{ label: string; href: string; desc: string }> {
  const tagSet = new Set(post.tags.map((t) => t.toLowerCase()));
  const links: Array<{ label: string; href: string; desc: string }> = [];
  const pushUnique = (label: string, href: string, desc: string) => {
    if (!links.some((l) => l.href === href)) links.push({ label, href, desc });
  };

  if (tagSet.has('chse') || tagSet.has('bse')) {
    pushUnique('CHSE Odisha Board Hub', '/chse-board/', 'Syllabus, +2 rules & SAMS normalization');
    pushUnique('CHSE +2 Admit & Result Guide', '/chse-odisha-plus-2/', 'Passing marks, 4th optional & Instant exam');
    pushUnique('SAMS Odisha +3 Admission', '/sams-odisha-plus-3-admission/', 'Honours cutoffs & college allotment');
  }
  if (tagSet.has('cbse')) {
    pushUnique('CBSE Board Exams 2027 Hub', '/cbse-board/', 'Date sheet, SQPs, 50/20/30 pattern & syllabus');
    pushUnique('Class 10 Two-Phase Exam Guide', '/cbse-class-10-two-phase-exam/', 'Phase 1 vs May Phase 2 rules');
    pushUnique('CBSE Practical & Admit Card SOP', '/cbse-practical-exam-admit-card/', '75% attendance & exam-day checklist');
  }
  if (tagSet.has('jee') || tagSet.has('jee main') || tagSet.has('btech')) {
    pushUnique('JEE Main Odisha Hub', '/exams/jee-main-odisha/', 'NIT Rourkela, IIIT, OUTR & cutoffs');
    pushUnique('Odisha B.Tech Colleges', '/btech-colleges-odisha/', 'Fees, placements & JoSAA/OJEE ranks');
  }
  if (tagSet.has('neet') || tagSet.has('mbbs')) {
    pushUnique('NEET UG Odisha Hub', '/exams/neet-ug-odisha/', '85% State Quota & AIIMS seat matrix');
    pushUnique('Odisha Medical Colleges', '/medical-colleges-odisha/', 'Govt & private MBBS fees');
  }
  if (tagSet.has('ojee')) {
    pushUnique('OJEE 2027 Exam Hub', '/exams/ojee/', 'Counselling, seat allotment & colleges');
  }
  if (post.category === 'Scholarships' || tagSet.has('ossp') || tagSet.has('nsp')) {
    pushUnique('OSSP Odisha Scholarship Portal', '/ossp-odisha-scholarship-portal/', 'e-Medhabruti, Post-Matric & DBT');
    pushUnique('National Scholarship Portal (NSP)', '/national-scholarship-portal/', 'OTR, FaceAuth & central schemes');
  }

  pushUnique('All Odisha Colleges', '/colleges-odisha/', 'Compare 79 verified govt & private colleges');
  pushUnique('OSSP Scholarship Portal', '/ossp-odisha-scholarship-portal/', 'State scholarships & fee waivers');
  return links.slice(0, 6);
}

export async function getAllNews(): Promise<NewsPost[]> {
  let entries: string[];
  try {
    entries = await fs.readdir(NEWS_DIR);
  } catch {
    return [];
  }

  const mdFiles = entries.filter((name) => name.endsWith('.md') && !name.startsWith('_'));
  const posts: NewsPost[] = [];

  for (const filename of mdFiles) {
    const filePath = path.join(NEWS_DIR, filename);
    const raw = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(raw);

    const fallbackSlug = filename.replace(/\.md$/i, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    const slug =
      typeof data.slug === 'string' && data.slug.trim().length > 0
        ? data.slug.trim().replace(/^\/+|\/+$/g, '')
        : fallbackSlug;

    const title = typeof data.title === 'string' && data.title.trim() ? data.title.trim() : slug;
    const publishedAt = normalizeIsoDate(data.publishedAt);
    const updatedAt = normalizeIsoDate(data.updatedAt, publishedAt);
    const summary = typeof data.summary === 'string' ? data.summary.trim() : '';
    const tags = Array.isArray(data.tags)
      ? data.tags.map((t) => String(t).trim()).filter(Boolean)
      : [];
    const featured = Boolean(data.featured);
    const faqs = normalizeFaqs(data.faqs);
    const category = normalizeCategory(data.category);
    const examSlug = typeof data.examSlug === 'string' && data.examSlug.trim() ? data.examSlug.trim() : undefined;
    const focusKeyword = typeof data.focusKeyword === 'string' && data.focusKeyword.trim() ? data.focusKeyword.trim() : undefined;
    const image = typeof data.image === 'string' && data.image.trim() ? data.image.trim() : undefined;
    const imageAlt = typeof data.imageAlt === 'string' && data.imageAlt.trim() ? data.imageAlt.trim() : title;
    const imageCaption = typeof data.imageCaption === 'string' && data.imageCaption.trim() ? data.imageCaption.trim() : undefined;
    const imageWidth = typeof data.imageWidth === 'number' && data.imageWidth > 0 ? data.imageWidth : 1200;
    const imageHeight = typeof data.imageHeight === 'number' && data.imageHeight > 0 ? data.imageHeight : 675;
    const imageFit = data.imageFit === 'contain' ? 'contain' : 'cover';
    const imageBg = typeof data.imageBg === 'string' && data.imageBg.trim() ? data.imageBg.trim() : undefined;
    const trimmedBody = content.trim();
    const contentHtml = await renderMarkdown(trimmedBody);
    const readingMinutes = estimateReadingMinutes(trimmedBody);

    posts.push({
      title,
      slug,
      category,
      publishedAt,
      updatedAt,
      summary,
      tags,
      featured,
      faqs,
      examSlug,
      focusKeyword,
      image,
      imageAlt,
      imageCaption,
      imageWidth,
      imageHeight,
      imageFit,
      imageBg,
      content: trimmedBody,
      contentHtml,
      readingMinutes,
      urlPath: `/news/${slug}/`,
    });
  }

  return posts.sort((a, b) => {
    if (b.updatedAt !== a.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
    if (b.publishedAt !== a.publishedAt) return b.publishedAt.localeCompare(a.publishedAt);
    return a.slug.localeCompare(b.slug);
  });
}

export async function getNewsBySlug(slug: string): Promise<NewsPost | undefined> {
  const all = await getAllNews();
  return all.find((post) => post.slug === slug);
}

export async function getNewsByCategory(category: NewsCategory): Promise<NewsPost[]> {
  const all = await getAllNews();
  return all.filter((post) => post.category === category);
}

export async function getNewsMatchingTags(tags: string[], limit = 3): Promise<NewsPost[]> {
  const targets = new Set(tags.map((t) => t.toLowerCase()));
  const all = await getAllNews();
  return all
    .filter((post) => post.tags.some((tag) => targets.has(tag.toLowerCase())))
    .slice(0, limit);
}

export async function getNewsByExamSlug(
  examSlug: string,
  fallbackTags: string[] = [],
  limit = 3,
): Promise<NewsPost[]> {
  const normalized = examSlug.trim().toLowerCase();
  const tagTargets = new Set(fallbackTags.map((t) => t.toLowerCase()));
  const all = await getAllNews();
  return all
    .filter(
      (post) =>
        (post.examSlug && post.examSlug.toLowerCase() === normalized) ||
        (tagTargets.size > 0 && post.tags.some((t) => tagTargets.has(t.toLowerCase()))),
    )
    .slice(0, limit);
}
