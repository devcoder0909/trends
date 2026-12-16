import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  formatNewsDate,
  getAllNews,
  getNewsBySlug,
  getRelatedHubsForNews,
} from '@/lib/news';
import {
  buildCanonical,
  buildNextMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from '@/lib/seo/meta';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildNewsArticleSchema,
} from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CbseFaqAccordion } from '@/components/CbseFaqAccordion';
import { NEWS_BADGE_CLASS } from '@/components/LatestNewsStrip';

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllNews();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsBySlug(slug);
  if (!post) return {};

  const makeWordSafeShortTitle = (raw: string, maxLen: number) => {
    const clean = raw.replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    const sliced = clean.slice(0, maxLen);
    const lastSpace = sliced.lastIndexOf(' ');
    return (lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced).replace(/[:;,\-–—]+$/, '').trim();
  };

  const meta = buildNextMetadata({
    titleCandidates: [
      post.title,
      makeWordSafeShortTitle(post.title, 60),
      `${makeWordSafeShortTitle(post.title, 50)} - News`,
    ],
    description: post.summary || `${post.title} — verified education news update covering official portals, dates, and student instructions.`,
    pathname: post.urlPath,
    type: 'article',
    image: post.image,
    imageWidth: post.imageWidth,
    imageHeight: post.imageHeight,
    imageAlt: post.imageAlt || post.title,
  });

  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: `${post.publishedAt}T00:00:00+05:30`,
      modifiedTime: `${post.updatedAt}T00:00:00+05:30`,
      tags: post.tags,
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getNewsBySlug(slug);
  if (!post) notFound();

  const allPosts = await getAllNews();
  const moreNews = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const relatedHubs = getRelatedHubsForNews(post);
  const canonical = buildCanonical(post.urlPath);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'News', url: buildCanonical('/news/') },
    { name: post.category, url: buildCanonical('/news/') },
    { name: post.title, url: canonical },
  ];

  const faqItems = post.faqs.map((f) => ({ question: f.q, answer: f.a }));

  const imageAbsoluteUrl = post.image ? `${SITE_URL}${post.image}` : DEFAULT_OG_IMAGE;

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildNewsArticleSchema({
      headline: post.title,
      description: post.summary,
      canonicalUrl: canonical,
      imageUrl: imageAbsoluteUrl,
      imageWidth: post.image ? post.imageWidth : 1200,
      imageHeight: post.image ? post.imageHeight : 630,
      imageCaption: post.imageCaption || post.imageAlt || post.title,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      articleSection: post.category,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: post.focusKeyword ? [post.focusKeyword, ...post.tags] : post.tags,
    }),
  ];

  if (faqItems.length > 0) {
    schemas.push(buildFaqSchema(faqItems));
  }

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="card-editorial p-5 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={`rounded-full border px-2.5 py-1 ${NEWS_BADGE_CLASS[post.category]}`}>
            {post.category}
          </span>
          {post.featured && (
            <span className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-[#0f172a]">
              Featured Alert
            </span>
          )}
          <span className="num-mono rounded-full bg-[#f1f5f9] px-2.5 py-1 font-medium text-[#475569]">
            {post.readingMinutes} min read
          </span>
        </div>

        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
          {post.title}
        </h1>

        {/* Editorial Trust Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#e2e8f0] pb-4 text-xs text-[#475569]">
          <span>
            By{' '}
            <Link
              href="/editorial-policy-and-data-sources/"
              className="font-semibold text-[#0f172a] hover:text-[#f35514] hover:underline"
            >
              Editorial Desk
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Updated{' '}
            <time dateTime={post.updatedAt} className="num-mono font-semibold text-[#0f172a]">
              {formatNewsDate(post.updatedAt)}
            </time>
          </span>
          {post.publishedAt !== post.updatedAt && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Published{' '}
                <time dateTime={post.publishedAt} className="num-mono">
                  {formatNewsDate(post.publishedAt)}
                </time>
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="num-mono">{post.readingMinutes} min read</span>
        </div>

        {/* Answer-First Summary Box */}
        {post.summary && (
          <div className="mt-5 rounded-xl border border-[#ffcab8] bg-[#fff3ee]/70 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#f35514]">
              Quick Summary
            </div>
            <p className="mt-1 text-sm leading-relaxed text-[#0f172a]">{post.summary}</p>
          </div>
        )}

        {/* Featured Hero Image (LCP, explicit dimensions, zero CLS) */}
        {post.image && (
          <figure className="mt-5 overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc]">
            <div
              className={post.imageFit === 'contain' ? 'flex justify-center p-4 sm:p-6' : ''}
              style={post.imageBg ? { backgroundColor: post.imageBg } : undefined}
            >
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                width={post.imageWidth || 1200}
                height={post.imageHeight || 675}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className={
                  post.imageFit === 'contain'
                    ? 'max-h-[300px] w-auto object-contain'
                    : 'aspect-[16/9] w-full object-cover'
                }
              />
            </div>
            {post.imageCaption && (
              <figcaption className="border-t border-[#e2e8f0] bg-white px-4 py-2 text-xs text-[#475569]">
                {post.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Styled Markdown Body */}
        <div
          className="news-prose mt-6"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {post.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#f1f5f9] pt-4 text-xs">
            <span className="font-semibold text-[#475569]">Topics:</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#f1f5f9] px-2.5 py-1 font-medium text-[#0f172a]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>

      {/* Contextual FAQ Accordion */}
      {faqItems.length > 0 && (
        <section aria-label="Frequently Asked Questions" className="space-y-3">
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            Frequently Asked Questions
          </h2>
          <CbseFaqAccordion items={faqItems} compact={false} defaultOpenFirst />
        </section>
      )}

      {/* Related Odisha College & Board Hubs */}
      <section aria-label="Related Odisha College and Board Hubs" className="card-editorial bg-[#f8fafc] p-5 sm:p-6">
        <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">
          Related Board Hubs &amp; Odisha College Directories
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {relatedHubs.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className="card-editorial-hover flex items-center justify-between gap-2 p-4"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#0f172a]">{hub.label}</div>
                <div className="truncate text-xs text-[#475569]">{hub.desc}</div>
              </div>
              <span aria-hidden="true" className="shrink-0 font-semibold text-[#f35514]">
                &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* More News */}
      {moreNews.length > 0 && (
        <section aria-label="More education news updates" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">More Education News</h2>
            <Link href="/news/" className="text-xs font-semibold text-[#f35514] hover:underline">
              View All News &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moreNews.map((item) => (
              <Link
                key={item.slug}
                href={item.urlPath}
                className="card-editorial-hover flex flex-col justify-between p-4"
              >
                <div>
                  <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold">
                    <span className={`rounded-full border px-2 py-0.5 ${NEWS_BADGE_CLASS[item.category]}`}>
                      {item.category}
                    </span>
                    <time dateTime={item.updatedAt} className="num-mono font-normal text-[#475569]">
                      {formatNewsDate(item.updatedAt)}
                    </time>
                  </div>
                  <div className="line-clamp-2 text-sm font-semibold text-[#0f172a]">{item.title}</div>
                </div>
                <div className="mt-2 text-xs font-semibold text-[#f35514]">Read Alert &rarr;</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
