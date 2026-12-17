import Link from 'next/link';
import type { Metadata } from 'next';
import { formatNewsDate, getAllNews } from '@/lib/news';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildBreadcrumbSchema,
  buildSimpleItemListSchema,
} from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { NewsIndexClient, type NewsCardData } from '@/components/NewsIndexClient';

export async function generateMetadata(): Promise<Metadata> {
  const { academicSession } = getSeoYear();
  const base = buildNextMetadata({
    titleCandidates: [
      `Education News & Exam Alerts ${academicSession} - Odisha Boards`,
      `Education News & Board Updates ${academicSession}`,
    ],
    description: `Latest education news, CHSE Odisha & CBSE 2027 board updates, admit cards, date sheets, OJEE/JEE/NEET exam alerts & Odisha scholarship deadlines.`,
    pathname: '/news/',
    type: 'website',
    image: '/images/news/chse-odisha-admit-card-2027.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: 'Odisha Education News, CHSE Admit Card 2027 and CBSE Exam Alerts',
  });
  return {
    ...base,
    alternates: {
      ...base.alternates,
      types: {
        'application/rss+xml': buildCanonical('/rss.xml').replace(/\/$/, ''),
      },
    },
  };
}

export default async function NewsIndexPage() {
  const posts = await getAllNews();
  const { academicSession } = getSeoYear();
  const canonical = buildCanonical('/news/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'News', url: canonical },
  ];

  const cardData: NewsCardData[] = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
    displayDate: formatNewsDate(p.updatedAt),
    summary: p.summary,
    tags: p.tags,
    featured: p.featured,
    readingMinutes: p.readingMinutes,
    urlPath: p.urlPath,
    image: p.image,
    imageAlt: p.imageAlt,
    imageWidth: p.imageWidth,
    imageHeight: p.imageHeight,
    imageFit: p.imageFit,
    imageBg: p.imageBg,
  }));

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `Education News, Board Updates & Exam Alerts ${academicSession}`,
      canonical,
      posts.map((p) => ({ name: p.title, url: buildCanonical(p.urlPath) })),
    ),
  ];

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#f35514]">
            Verified News Desk
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#475569]">
            {posts.length} Published Alerts
          </span>
          <a
            href="/rss.xml"
            className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-1 font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]"
          >
            RSS Feed ↗
          </a>
        </div>

        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
          Education News, Board Updates &amp; Exam Alerts <span className="num-mono">{academicSession.replace('-', '–')}</span>
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
          Source-verified notifications covering CHSE Odisha +2, CBSE Class 10 &amp; 12, OJEE, JEE Main, NEET-UG, SAMS Odisha admissions, and OSSP / NSP scholarships.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          <Link href="/cbse-board/" className="pill-cta-secondary">
            CBSE 2027 Hub
          </Link>
          <Link href="/chse-board/" className="pill-cta-secondary">
            CHSE Odisha Hub
          </Link>
          <Link href="/ossp-odisha-scholarship-portal/" className="pill-cta-secondary">
            OSSP Scholarships
          </Link>
        </div>
      </section>

      <NewsIndexClient posts={cardData} />

      <section className="card-editorial space-y-2 p-5">
        <h2 className="text-base font-semibold text-[#0f172a]">
          How We Verify Education Alerts &amp; Exam Notifications
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Every alert published on India College &amp; Exam Hub is cross-checked against primary notices from statutory
          bodies including CBSE (<code>cbse.gov.in</code>), CHSE Odisha and SAMS e-Space (<code>samsodisha.gov.in</code>),
          NTA (<code>nta.ac.in</code>), OJEE (<code>ojee.nic.in</code>), and official scholarship portals (NSP &amp;
          OSSP). Each post includes its verification timestamp, structured timeline table, official portal link, and
          updated RSS feed entry so students can track critical exam dates, admit card releases, and result links in
          one reliable feed.
        </p>
      </section>
    </div>
  );
}
