import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
import { buildCourseNavItems, slugifyCityName } from '@/lib/data/course-nav';
import { getRankedSlugsByCourseMap } from '@/lib/seo/programmatic-taxonomy';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CourseNavChips } from '@/components/CourseNavChips';
import { DirectoryClient } from '@/components/DirectoryClient';
import { JsonLd } from '@/components/JsonLd';
import { MapPinIcon, ShieldCheckIcon } from '@/components/Icons';

export async function generateMetadata(): Promise<Metadata> {
  const colleges = await getCompactColleges();
  const { currentYear, academicSession } = getSeoYear();

  return buildNextMetadata({
    titleCandidates: [
      `Colleges in Odisha ${currentYear}: ${colleges.length} Verified Institutes`,
      `Odisha Colleges Directory ${academicSession}: Fees & Exams`,
    ],
    description: `Explore ${colleges.length} verified government and private colleges in Odisha for ${academicSession}. Filter by city, course, NIRF rank, fees, and entrance exam.`,
    pathname: '/colleges/odisha/',
    type: 'website',
  });
}

export default async function OdishaCollegesStateHubPage() {
  const [colleges, rankedSlugsMap] = await Promise.all([
    getCompactColleges(),
    getRankedSlugsByCourseMap(),
  ]);
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/colleges/odisha/');
  const navItems = buildCourseNavItems(colleges, {
    activeKey: 'all',
    rankedSlugsByCourse: rankedSlugsMap,
  });

  const govtCount = colleges.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = colleges.length - govtCount;

  const cityHubSlugs = new Set(['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur', 'balasore', 'puri']);
  const cityCounts = new Map<string, { name: string; count: number; href: string }>();
  for (const c of colleges) {
    const slug = slugifyCityName(c.cityName);
    if (!cityHubSlugs.has(slug)) continue;
    const prev = cityCounts.get(slug);
    cityCounts.set(slug, {
      name: c.cityName,
      count: (prev?.count || 0) + 1,
      href: `/colleges-${slug}/`,
    });
  }
  const topCities = Array.from(cityCounts.values()).sort((a, b) => b.count - a.count);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: buildCanonical('/colleges/') },
    { name: 'Odisha', url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `Colleges in Odisha ${currentYear}`,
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

      <CourseNavChips items={navItems} ariaLabel="Browse Odisha colleges by stream or course" />

      <section className="card-editorial p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            <span className="num-mono">{colleges.length} Verified Odisha Colleges</span>
          </span>
          <span className="num-mono rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#ff5522]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
          <span className="num-mono rounded bg-[#f1f5f9] px-2.5 py-1 text-[#475569]">
            Govt: {govtCount} · Private/Deemed: {pvtCount}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.5px] text-[#0f172a] sm:text-[32px] sm:leading-[1.2]">
          Top Colleges in Odisha ({academicSession}): Fees, Courses &amp; Admissions
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-[15px]">
          Compare all {colleges.length} verified colleges across Odisha by city, ownership, NIRF ranking, accepted entrance exams, and course fees.
        </p>

        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#64748b]">
            <MapPinIcon className="h-3.5 w-3.5 text-[#ff5522]" />
            <span>Major Odisha Education Cities</span>
          </div>
          <div className="chip-scroll">
            {topCities.map((city) => (
              <span key={city.href} className="inline-flex shrink-0">
                <Link
                  href={city.href}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3 text-xs font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
                >
                  <span>{city.name}</span>
                  <span className="num-mono text-[10px] text-[#64748b]">{city.count}</span>
                </Link>
                {' '}
              </span>
            ))}
          </div>
        </div>
      </section>

      <DirectoryClient colleges={colleges} heading={`All ${colleges.length} Verified Colleges in Odisha`} />
    </div>
  );
}
