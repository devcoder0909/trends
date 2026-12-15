import Link from 'next/link';
import type { Metadata } from 'next';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';
import { slugifyCityName } from '@/lib/data/course-nav';
import { getPresetForSlug } from '@/lib/data/stream-taxonomy';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { CollegeDirectory } from '@/components/CollegeDirectory';
import { JsonLd } from '@/components/JsonLd';
import { MapPinIcon } from '@/components/Icons';

export async function generateMetadata(): Promise<Metadata> {
  const { colleges } = await getRankingDirectoryPayload();
  const { currentYear, academicSession } = getSeoYear();

  return buildNextMetadata({
    titleCandidates: [
      `Colleges in Odisha ${currentYear}: ${colleges.length} Verified Institutes`,
      `Odisha Colleges Directory ${academicSession}: Fees & Exams`,
    ],
    description: `Explore ${colleges.length} verified government and private colleges in Odisha for ${academicSession}. Filter by stream, degree, branch, city, and entrance exam.`,
    pathname: '/colleges/odisha/',
    type: 'website',
  });
}

export default async function OdishaCollegesStateHubPage() {
  const { colleges, courseTabs } = await getRankingDirectoryPayload();
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/colleges/odisha/');
  const courseRankingsMap = Object.fromEntries(courseTabs.map((t) => [t.slugKey, t]));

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

      <CollegeDirectory
        colleges={colleges}
        courseRankings={courseRankingsMap}
        initialFilters={getPresetForSlug('colleges-odisha')}
        initialH1={`Top Colleges in Odisha (${academicSession}): Fees, Courses & Admissions`}
        initialSubtitle={`Compare all ${colleges.length} verified colleges across Odisha using cascading Stream, Degree, Branch, City, Ownership, and Exam filters.`}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Colleges', href: '/colleges/' },
          { name: 'Odisha', href: '/colleges/odisha/' },
        ]}
        currentYear={currentYear}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
      />

      <section aria-label="Major Odisha education cities" className="card-editorial p-4">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#64748b]">
          <MapPinIcon className="h-3.5 w-3.5 text-[#ff5522]" />
          <span>Major Odisha Education Cities</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {topCities.map((city) => (
            <Link
              key={city.href}
              href={city.href}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3 text-xs font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
            >
              <span>{city.name}</span>
              <span className="num-mono text-[10px] text-[#64748b]">{city.count}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
