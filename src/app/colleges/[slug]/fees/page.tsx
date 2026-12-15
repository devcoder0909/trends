import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  FLAGSHIP_SLUGS,
  getCollegeBySlug,
  getMasterCollegeBySlug,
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
  const [college, master] = await Promise.all([getCollegeBySlug(slug), getMasterCollegeBySlug(slug)]);
  if (!college) return {};
  return getCollegeSubPageMetadata(college, 'fees', master);
}

export default async function CollegeFeesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, seedMap, master] = await Promise.all([
    getCollegeBySlug(slug),
    getSeedHighlightsMap(),
    getMasterCollegeBySlug(slug),
  ]);
  if (!college) notFound();

  const { academicSession } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug), master);
  const canonical = buildCanonical(`/colleges/${college.slug}/fees/`);
  const offeredCourses = master?.offeredCourses ?? [];
  const tuitionRangeLabel = college.fees.tuitionRangeAnnual.value?.label ?? null;
  const hostelRangeLabel = college.fees.hostelFeeAnnual.value?.label ?? null;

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

      <section className="card-editorial space-y-4 p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">Official Fee Summary (<span className="num-mono">{academicSession}</span>)</h2>
        <p className="text-sm text-[#475569]">
          <strong className="font-semibold text-[#0f172a]">Reported Fee Highlight:</strong>{' '}
          <span className="num-mono text-[#0f172a]">{stats.feeSummary ?? 'Not yet published in verified summary.'}</span>
        </p>
        {(tuitionRangeLabel || hostelRangeLabel) && (
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <div className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-4">
              <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Annual Tuition (Audited)</div>
              <div className="num-mono mt-1.5 text-sm font-medium text-[#0f172a]">
                {tuitionRangeLabel ?? 'Check official portal'}
              </div>
            </div>
            <div className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-4">
              <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Annual Hostel Fee (Audited)</div>
              <div className="num-mono mt-1.5 text-sm font-medium text-[#0f172a]">
                {hostelRangeLabel ?? '—'}
              </div>
            </div>
          </div>
        )}
        {college.fees.feeNotes && <p className="text-sm text-[#475569]">{college.fees.feeNotes}</p>}
      </section>

      {offeredCourses.length > 0 && (
        <section className="card-editorial overflow-x-auto overflow-hidden">
          <div className="border-b border-[#e2e8f0] px-6 py-4">
            <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
              Course-Wise Verified Total Fee Schedule (<span className="num-mono">{academicSession}</span>)
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              Grounded in verified institutional schedules. Confirm semester breakups and hostel charges on the official portal.
            </p>
          </div>
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">Course</th>
                <th className="p-3.5">Duration</th>
                <th className="p-3.5">Verified Total Fee (INR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {offeredCourses.map((oc) => (
                <tr key={oc.course} className="hover:bg-[#f8fafc]">
                  <td className="p-3.5 font-medium text-[#0f172a]">{oc.course}</td>
                  <td className="num-mono p-3.5 text-[#475569]">{oc.duration && oc.duration !== 'Verify on official portal' ? oc.duration : '—'}</td>
                  <td className="num-mono p-3.5 font-medium text-[#0f172a]">{oc.totalFeesInr || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="card-editorial overflow-x-auto overflow-hidden">
        <div className="border-b border-[#e2e8f0] px-6 py-4">
          <h2 className="text-base font-medium tracking-[-0.01em] text-[#0f172a]">Audited Program Tuition Fields</h2>
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
            <tr className="border-b border-[#e2e8f0]">
              <th className="p-3.5">Program</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Annual Tuition (Verified)</th>
              <th className="p-3.5">Total Tuition (Verified)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2e8f0]">
            {college.courses.map((cr) => (
              <tr key={cr.courseSlug} className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-medium text-[#0f172a]">{cr.courseName}</td>
                <td className="num-mono p-3.5 text-[#475569]">{cr.durationYears ? `${cr.durationYears} yrs` : '—'}</td>
                <td className="num-mono p-3.5 text-[#0f172a]">
                  {cr.annualFeeInr.value && cr.annualFeeInr.value > 0
                    ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}`
                    : '—'}
                </td>
                <td className="num-mono p-3.5 font-medium text-[#0f172a]">
                  {cr.totalFeeInr.value && cr.totalFeeInr.value > 0
                    ? `₹${cr.totalFeeInr.value.toLocaleString('en-IN')}`
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card-editorial bg-[#f8fafc] p-6">
        <h2 className="text-base font-medium tracking-[-0.01em] text-[#0f172a]">Estimate Net Fees After e-Medhabruti &amp; TFW Waivers</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
          Odisha domicile students may qualify for OSSP e-Medhabruti scholarships or 5% supernumerary OJEE Tuition Fee
          Waiver (TFW) seats depending on family income and category eligibility.
        </p>
        <Link
          href="/tools/odisha-college-fee-scholarship-roi-calculator/"
          className="mt-4 inline-flex items-center rounded-lg bg-[#ff5522] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#e04416]"
        >
          Open Odisha Fee, e-Medhabruti &amp; TFW ROI Calculator &rarr;
        </Link>
      </section>

      <div className="flex flex-wrap gap-3 text-sm font-medium">
        <Link href={`/colleges/${college.slug}/cutoff/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#ff5522] hover:bg-[#e2e8f0]">
          View {focusName} Cutoffs &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/placements/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#ff5522] hover:bg-[#e2e8f0]">
          View {focusName} Placements &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
