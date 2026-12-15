import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
import { buildCourseNavItems } from '@/lib/data/course-nav';
import { getRankedSlugsByCourseMap } from '@/lib/seo/programmatic-taxonomy';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CourseNavChips } from '@/components/CourseNavChips';
import { DirectoryClient } from '@/components/DirectoryClient';
import { JsonLd } from '@/components/JsonLd';
import { ArrowRightIcon, MapPinIcon, ShieldCheckIcon } from '@/components/Icons';

export async function generateMetadata(): Promise<Metadata> {
  const colleges = await getCompactColleges();
  const { academicSession } = getSeoYear();

  return buildNextMetadata({
    titleCandidates: [
      `Colleges Directory India (${academicSession}) - Verified Odisha`,
      `Verified Colleges Directory ${academicSession} - Fees & Courses`,
    ],
    description: `Browse ${colleges.length} verified government and private colleges starting with Odisha for ${academicSession}. Filter by stream, city, fees, and entrance exam.`,
    pathname: '/colleges/',
    type: 'website',
  });
}

export default async function CollegesIndexPage() {
  const [colleges, rankedSlugsMap] = await Promise.all([
    getCompactColleges(),
    getRankedSlugsByCourseMap(),
  ]);
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/colleges/');
  const navItems = buildCourseNavItems(colleges, {
    activeKey: 'all',
    rankedSlugsByCourse: rankedSlugsMap,
  });

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `College Directory (${academicSession})`,
      canonical,
      colleges.slice(0, 30).map((c) => ({
        name: c.name,
        url: buildCanonical(`/colleges/${c.slug}/`),
      })),
    ),
  ];

  return (
    <div className="space-y-5">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <CourseNavChips items={navItems} ariaLabel="Browse colleges by stream or course" />

      <section className="card-editorial p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            <span className="num-mono">{colleges.length} Verified Institutions</span>
          </span>
          <span className="num-mono rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#ff5522]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.5px] text-[#0f172a] sm:text-[32px] sm:leading-[1.2]">
          College Discovery Directory ({academicSession})
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-[15px]">
          Explore verified Indian colleges starting with Odisha&apos;s engineering, medical, management, degree, and diploma institutions.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/colleges/odisha/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5522] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#e04416]"
          >
            <MapPinIcon className="h-3.5 w-3.5" />
            <span>Open Odisha State Hub ({colleges.length})</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <DirectoryClient colleges={colleges} heading="Search & Filter All Verified Colleges" />
    </div>
  );
}
