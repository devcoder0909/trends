import type { CollegeRecord, CourseRecord } from '../data/types';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildWebsiteSchema(siteUrl: string, siteName: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    alternateName: 'TrendingRightNow',
    url: `${siteUrl.replace(/\/+$/, '')}/`,
    inLanguage: 'en-IN',
  };
}

export function buildOrganizationSchema(
  siteUrl: string,
  siteName: string,
  logoUrl: string,
): Record<string, unknown> {
  const cleanUrl = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    alternateName: 'TrendingRightNow',
    url: `${cleanUrl}/`,
    logo: logoUrl,
    description:
      'Source-transparent Indian education platform covering verified colleges, entrance exams, CBSE and state school boards, scholarships, and exam updates.',
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };
}

/**
 * Generates CollegeOrUniversity JSON-LD strictly from visible, verified fields.
 * Never fabricates aggregateRating or review entries.
 */
export function buildCollegeSchema(
  college: CollegeRecord,
  canonicalUrl: string,
  logoAbsoluteUrl?: string | null,
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: college.name,
    url: canonicalUrl,
    ...(logoAbsoluteUrl ? { logo: logoAbsoluteUrl } : {}),
    description: college.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: college.address,
      addressLocality: college.cityName,
      addressRegion: college.stateName,
      ...(college.pincode ? { postalCode: college.pincode } : {}),
      addressCountry: 'IN',
    },
  };

  if (college.shortName) {
    schema.alternateName = college.shortName;
  }

  if (college.establishedYear) {
    schema.foundingDate = String(college.establishedYear);
  }

  if (college.officialWebsite) {
    schema.sameAs = [college.officialWebsite];
  }

  return schema;
}

export function buildDirectoryItemListSchema(
  title: string,
  canonicalUrl: string,
  colleges: CollegeRecord[],
  baseSiteUrl: string,
): Record<string, unknown> {
  const cleanBase = baseSiteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    url: canonicalUrl,
    numberOfItems: colleges.length,
    itemListElement: colleges.map((col, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: col.name,
      url: `${cleanBase}/colleges/${col.slug}/`,
    })),
  };
}

export function buildCourseSchema(course: CourseRecord, canonicalUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.overview,
    url: canonicalUrl,
    educationalLevel: course.level,
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildSimpleItemListSchema(
  title: string,
  canonicalUrl: string,
  items: Array<{ name: string; url: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    url: canonicalUrl,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function buildArticleSchema(input: {
  headline: string;
  description: string;
  canonicalUrl: string;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageCaption?: string;
  datePublished?: string;
  dateModified: string;
  publisherName: string;
  siteUrl: string;
  keywords?: string[];
  aboutName?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': input.canonicalUrl,
    },
    ...(input.imageUrl
      ? {
          image: [
            {
              '@type': 'ImageObject',
              url: input.imageUrl,
              ...(input.imageWidth ? { width: input.imageWidth } : {}),
              ...(input.imageHeight ? { height: input.imageHeight } : {}),
              ...(input.imageCaption ? { caption: input.imageCaption } : {}),
            },
          ],
        }
      : {}),
    datePublished: input.datePublished ?? '2026-12-14',
    dateModified: input.dateModified,
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords.join(', ') } : {}),
    ...(input.aboutName ? { about: { '@type': 'Thing', name: input.aboutName } } : {}),
    author: {
      '@type': 'Organization',
      name: input.publisherName,
      url: input.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: input.publisherName,
      url: input.siteUrl,
    },
    inLanguage: 'en-IN',
  };
}

export function buildNewsArticleSchema(input: {
  headline: string;
  description: string;
  canonicalUrl: string;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageCaption?: string;
  datePublished: string;
  dateModified: string;
  articleSection: string;
  publisherName: string;
  siteUrl: string;
  keywords?: string[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: input.headline,
    description: input.description,
    url: input.canonicalUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': input.canonicalUrl,
    },
    ...(input.imageUrl
      ? {
          image: [
            {
              '@type': 'ImageObject',
              url: input.imageUrl,
              ...(input.imageWidth ? { width: input.imageWidth } : {}),
              ...(input.imageHeight ? { height: input.imageHeight } : {}),
              ...(input.imageCaption ? { caption: input.imageCaption } : {}),
            },
          ],
        }
      : {}),
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    articleSection: input.articleSection,
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords.join(', ') } : {}),
    author: {
      '@type': 'Organization',
      name: input.publisherName,
      url: input.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: input.publisherName,
      url: input.siteUrl,
    },
    inLanguage: 'en-IN',
  };
}

export function buildEventSchema(input: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  url: string;
  organizerName: string;
  organizerUrl: string;
  countryName?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: input.name,
    description: input.description,
    startDate: input.startDate,
    ...(input.endDate ? { endDate: input.endDate } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: `${input.countryName ?? 'India'} Examination Centres`,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: input.organizerName,
      url: input.organizerUrl,
    },
    url: input.url,
  };
}
