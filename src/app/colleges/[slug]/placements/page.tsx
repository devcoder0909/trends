import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  FLAGSHIP_SLUGS,
  getCollegeBySlug,
  getSeedHighlightsMap,
} from '@/lib/data/colleges';
import { getCollegeSubPageMetadata } from '@/lib/seo/college-meta';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema, buildFaqSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CollegeShell } from '@/components/CollegeShell';

export const dynamicParams = false;

export async function generateStaticParams() {
  return Array.from(FLAGSHIP_SLUGS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const college = await getCollegeBySlug(slug);
  if (!college) return {};
  return getCollegeSubPageMetadata(college, 'placements');
}

export default async function CollegePlacementsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, seedMap] = await Promise.all([getCollegeBySlug(slug), getSeedHighlightsMap()]);
  if (!college) notFound();

  const { currentYear } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug));
  const canonical = buildCanonical(`/colleges/${college.slug}/placements/`);

  const faqs = [
    {
      question: `How does ${focusName} report official placement statistics?`,
      answer: `Verified placement metrics are published only from official Career Development / NIRF Data Submitted reports rather than unverified estimates.`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
      { name: 'Placements', url: canonical },
    ]),
    buildCollegeSchema(college, canonical),
    buildFaqSchema(faqs),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="placements"
      h1={`${focusName} Placements ${currentYear} - Packages, NIRF & Outcomes`}
      subtitle={`Source-verified placement highlights, NIRF standing, and official placement disclosures for ${college.name}.`}
    >
      <JsonLd schemas={schemas} />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Placement Disclosure ({currentYear})</h2>
        <p className="text-sm text-slate-700">
          <strong>Verified Package Highlight:</strong>{' '}
          {stats.placementSummary ?? 'Awaiting direct NIRF / institutional placement report verification.'}
        </p>
        <p className="text-sm text-slate-700">
          <strong>Median Salary (Audited Field):</strong>{' '}
          {college.placements.medianSalaryInr.value
            ? `₹${college.placements.medianSalaryInr.value.toLocaleString('en-IN')}`
            : 'Not yet verified'}
        </p>
        <p className="text-sm text-slate-600">{college.placements.reportingNote}</p>
        {stats.nirfSummary && (
          <p className="text-sm text-slate-700">
            <strong>NIRF Standing:</strong> {stats.nirfSummary}
          </p>
        )}
      </section>

      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <Link href={`/colleges/${college.slug}/fees/`} className="text-blue-700 hover:underline">
          View {focusName} Fees &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/cutoff/`} className="text-blue-700 hover:underline">
          View {focusName} Cutoffs &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
