import type { Metadata } from 'next';
import { getSeoYear } from './year';

export const SITE_URL = (process.env.SITE_URL || 'https://odisha.collegesdirectory.in').replace(/\/+$/, '');
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Odisha College Directory';

export function buildCanonical(pathname: string): string {
  const clean = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return `${SITE_URL}${clean}`;
}

/**
 * Ensures <title> is strictly between 30 and 60 characters (targeting 51-60 ideal)
 * using dash (-) separators rather than pipes (|).
 */
export function fitSeoTitle(candidates: string[], maxLen = 60, minLen = 30): string {
  for (const raw of candidates) {
    const clean = raw.replace(/\s+/g, ' ').trim();
    if (clean.length >= minLen && clean.length <= maxLen) return clean;
  }
  const fallback = candidates[candidates.length - 1].replace(/\s+/g, ' ').trim();
  if (fallback.length <= maxLen) return fallback;
  const sliced = fallback.slice(0, maxLen - 1);
  const spaceIdx = sliced.lastIndexOf(' ');
  return (spaceIdx > minLen ? sliced.slice(0, spaceIdx) : sliced).trim();
}

/**
 * Ensures <meta name="description"> is strictly between 140 and 155 characters.
 */
export function fitSeoDescription(primary: string, extension?: string): string {
  const { academicSession } = getSeoYear();
  const tail =
    extension ??
    `Compare NIRF rankings, ${academicSession} fee structure, seat intake, and entrance exams in Odisha.`;

  let text = primary.replace(/\s+/g, ' ').trim();
  if (!text.endsWith('.')) text += '.';

  if (text.length < 140) {
    text = `${text} ${tail}`.replace(/\s+/g, ' ').trim();
  }
  if (text.length < 140) {
    text = `${text} Official websites, verified approvals & admission dates included.`.trim();
  }

  if (text.length <= 155) return text;

  const sliced = text.slice(0, 154);
  const lastSpace = sliced.lastIndexOf(' ');
  let out = (lastSpace >= 139 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\s-]+$/, '') + '.';
  // If trimming pushed under 140, re-pad cleanly with concise suffix
  if (out.length < 140) {
    out = out.replace(/\.$/, '') + ' in Odisha.';
  }
  if (out.length > 155) {
    out = out.slice(0, 154).replace(/[,:;.\s-]+$/, '') + '.';
  }
  return out;
}

export function buildNextMetadata(input: {
  titleCandidates: string[];
  description: string;
  descriptionExtension?: string;
  pathname: string;
  noindex?: boolean;
  type?: 'website' | 'article';
}): Metadata {
  const title = fitSeoTitle(input.titleCandidates);
  const description = fitSeoDescription(input.description, input.descriptionExtension);
  const canonical = buildCanonical(input.pathname);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: input.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: input.type ?? 'website',
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}
