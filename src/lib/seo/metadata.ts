export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  siteName: string;
  twitterCard: 'summary' | 'summary_large_image';
}

export const SITE_BRAND = import.meta.env.PUBLIC_SITE_NAME || 'Odisha College Directory';
export const DEFAULT_SITE_URL = 'https://odisha.collegesdirectory.in';
export const CURRENT_YEAR = '2026';

export function buildCanonicalUrl(pathname: string, siteUrl?: URL | string): string {
  const base = (siteUrl ? String(siteUrl) : DEFAULT_SITE_URL).replace(/\/+$/, '');
  let normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (normalized !== '/' && !normalized.endsWith('/') && !normalized.includes('.')) {
    normalized = `${normalized}/`;
  }
  return `${base}${normalized}`;
}

/**
 * Ensures page <title> stays concise and strictly <= 60 characters without truncation artifacts.
 */
export function fitTitle(primary: string, fallbackShort?: string, maxLen = 60): string {
  const clean = primary.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  if (fallbackShort && fallbackShort.trim().length <= maxLen) {
    return fallbackShort.trim();
  }
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 24 ? sliced.slice(0, lastSpace) : sliced).trim();
}

/**
 * Builds high-CTR, Yoast/Rank Math optimized college title <= 60 chars with Focus Keyword + Long-Tail Modifiers + Current Year.
 */
export function buildCollegeSeoTitle(focusName: string, maxLen = 56): string {
  const clean = focusName.replace(/\s+/g, ' ').trim();
  const candidates = [
    `${clean}: Fees, Cutoff & Placements ${CURRENT_YEAR}`,
    `${clean}: Courses, Fees & Cutoffs ${CURRENT_YEAR}`,
    `${clean}: Fees, Courses & Admission ${CURRENT_YEAR}`,
    `${clean}: Courses & Admission ${CURRENT_YEAR}`,
    `${clean} Admission & Fees ${CURRENT_YEAR}`,
    `${clean} ${CURRENT_YEAR}`,
  ];
  for (const c of candidates) {
    if (c.length <= maxLen) return c;
  }
  return fitTitle(`${clean} ${CURRENT_YEAR}`, undefined, maxLen);
}

/**
 * Ensures meta descriptions are naturally readable and strictly within 120-158 characters.
 */
export function fitDescription(
  primary: string,
  extension = `Updated ${CURRENT_YEAR} verified facts, courses, and official links.`,
  minLen = 122,
  maxLen = 154,
): string {
  let text = primary.replace(/\s+/g, ' ').trim();
  if (!text.endsWith('.')) text += '.';

  if (text.length < minLen) {
    text = `${text} ${extension}`.replace(/\s+/g, ' ').trim();
  }
  if (text.length < minLen) {
    text = `${text} Source-backed Odisha directory for ${CURRENT_YEAR} admissions.`.trim();
  }

  if (text.length <= maxLen) return text;

  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = (lastSpace > minLen ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\s]+$/, '');
  return `${trimmed}.`;
}

export function createSeoMetadata(input: {
  title: string;
  fallbackTitle?: string;
  description: string;
  descriptionExtension?: string;
  pathname: string;
  siteUrl?: URL | string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
}): SeoMetadata {
  return {
    title: fitTitle(input.title, input.fallbackTitle),
    description: fitDescription(input.description, input.descriptionExtension),
    canonicalUrl: buildCanonicalUrl(input.pathname, input.siteUrl),
    robots: input.noindex ? 'noindex, follow' : 'index, follow',
    ogType: input.ogType ?? 'website',
    siteName: SITE_BRAND,
    twitterCard: 'summary',
  };
}
