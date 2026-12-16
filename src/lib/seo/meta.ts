import type { Metadata } from 'next';
import { getSeoYear } from './year';
import { buildCleanDescription } from './seo-core';

export const SITE_URL = (process.env.SITE_URL || 'https://trendingrightnow.online').replace(/\/+$/, '');
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'India College & Exam Hub';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;

export function buildCanonical(pathname: string): string {
  const clean = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return `${SITE_URL}${clean}`;
}

/**
 * Ensures <title> is strictly between 30 and 60 characters
 * using dash (-) or colon (:) separators rather than pipes (|).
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
 * Joins clean sentences into 140-155 chars without mid-sentence truncation or stray fragments.
 */
export function fitSeoDescription(primary: string, extension?: string): string {
  const { academicSession } = getSeoYear();
  const sentences = primary
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const extSentences = (
    extension ??
    `Covers verified approvals, ${academicSession} fees, exams, and official admission portals across India.`
  )
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return buildCleanDescription([...sentences, ...extSentences], 155, 140);
}

export function buildNextMetadata(input: {
  titleCandidates: string[];
  description: string;
  descriptionExtension?: string;
  pathname: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}): Metadata {
  const title = fitSeoTitle(input.titleCandidates);
  const description = fitSeoDescription(input.description, input.descriptionExtension);
  const canonical = buildCanonical(input.pathname);
  const ogImageUrl = input.image
    ? input.image.startsWith('http')
      ? input.image
      : `${SITE_URL}${input.image.startsWith('/') ? '' : '/'}${input.image}`
    : DEFAULT_OG_IMAGE;
  const ogImageWidth = input.image ? input.imageWidth ?? 1200 : 1200;
  const ogImageHeight = input.image ? input.imageHeight ?? 630 : 630;
  const ogImageAlt = input.imageAlt ?? `${SITE_NAME} - India Colleges, Exams & Boards`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: input.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: input.type ?? 'website',
      locale: 'en_IN',
      images: [
        {
          url: ogImageUrl,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
  };
}
