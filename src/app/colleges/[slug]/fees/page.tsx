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
  return getCollegeSubPageMetadata(college, 'fees');
}

export default async function CollegeFeesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, seedMap] = await Promise.all([getCollegeBySlug(slug), getSeedHighlightsMap()]);
  if (!college) notFound();

  const { academicSession } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug));
  const canonical = buildCanonical(`/colleges/${college.slug}/fees/`);

  const faqs = [
    {
      question: `Where can students verify official ${focusName} fees for ${academicSession}?`,
      answer: college.officialWebsite
        ? `Always confirm semester tuition, caution deposits, and hostel fee circulars directly on ${college.officialWebsite}.`
        : `Verify fee schedules via the official state counseling portal (JoSAA/OJEE/SAMS).`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
      { name: 'Fees', url: canonical },
    ]),
    buildCollegeSchema(college, canonical),
    buildFaqSchema(faqs),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="fees"
      h1={`${focusName} Fee Structure ${academicSession} - Tuition & Hostel`}
      subtitle={`Verified tuition status, scholarship context, and official fee circular links for ${college.name}.`}
    >
      <JsonLd schemas={schemas} />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">Official Fee Summary ({academicSession})</h2>
        <p className="mt-2 text-sm text-slate-700">
          <strong>Reported Fee Highlight:</strong> {stats.feeSummary ?? 'Not yet published in verified summary.'}
        </p>
        <p className="mt-2 text-sm text-slate-600">{college.fees.feeNotes}</p>
      </section>

      <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="p-3">Program</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Annual Tuition (Verified)</th>
              <th className="p-3">Total Tuition (Verified)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {college.courses.map((cr) => (
              <tr key={cr.courseSlug}>
                <td className="p-3 font-semibold text-slate-900">{cr.courseName}</td>
                <td className="p-3">{cr.durationYears ? `${cr.durationYears} yrs` : '—'}</td>
                <td className="p-3">
                  {cr.annualFeeInr.value ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}` : 'Check official notice'}
                </td>
                <td className="p-3">
                  {cr.totalFeeInr.value ? `₹${cr.totalFeeInr.value.toLocaleString('en-IN')}` : 'Check official notice'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <Link href={`/colleges/${college.slug}/cutoff/`} className="text-blue-700 hover:underline">
          View {focusName} Cutoffs &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/placements/`} className="text-blue-700 hover:underline">
          View {focusName} Placements &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
