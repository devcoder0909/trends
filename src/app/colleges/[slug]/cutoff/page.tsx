import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FLAGSHIP_SLUGS, getCollegeBySlug, getMasterCollegeBySlug } from '@/lib/data/colleges';
import type { CollegeRecord } from '@/lib/data/types';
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
  return getCollegeSubPageMetadata(college, 'cutoff', master);
}

interface CollegeCutoffEntry {
  program: string;
  exam: string;
  quota: string;
  category: string;
  round: string;
  year: number;
  openingRank?: number | string | null;
  closingRank: number | string;
  sourceUrl?: string | null;
}

export default async function CollegeCutoffPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, master] = await Promise.all([getCollegeBySlug(slug), getMasterCollegeBySlug(slug)]);
  if (!college) notFound();

  const { admissionYear } = getSeoYear();
  const focusName = college.shortName || college.name;
  const exams = college.admission.acceptedExams.value ?? [];
  const canonical = buildCanonical(`/colleges/${college.slug}/cutoff/`);
  const cutoffRows =
    (college as CollegeRecord & { cutoffs?: CollegeCutoffEntry[] }).cutoffs?.filter(
      (r) => r && r.closingRank !== null && r.closingRank !== undefined && String(r.closingRank).trim() !== '',
    ) ?? [];

  const isMedical =
    college.categorySlugs.includes('medical') || exams.some((exam) => /neet/i.test(exam));
  const isOjeeRelevant =
    college.categorySlugs.some((cat) => ['engineering', 'btech', 'mba', 'mca', 'pharmacy'].includes(cat)) ||
    exams.some((exam) => /ojee|jee/i.test(exam));
  const isSamsRelevant = exams.some((exam) => /sams|cpet/i.test(exam));

  const toolLinks: Array<{ label: string; href: string }> = [
    ...(isOjeeRelevant
      ? [{ label: 'OJEE Rank & College Predictor', href: '/tools/ojee-rank-college-predictor/' }]
      : []),
    ...(isMedical
      ? [{ label: 'Odisha NEET 85% State Quota & AIQ Cutoff Checker', href: '/tools/odisha-neet-85-quota-cutoff-checker/' }]
      : []),
    ...(isSamsRelevant
      ? [{ label: 'SAMS Odisha +3 Cutoff Checker', href: '/tools/sams-odisha-plus-3-cutoff-checker/' }]
      : []),
  ];

  const faqs = [
    {
      question: `Which exams determine ${focusName} cutoff ranks for ${admissionYear}?`,
      answer: `${college.name} admissions rely on ${exams.join(', ') || 'merit counseling'} managed through ${college.admission.admissionAuthority.value ?? 'official admission portals'}.`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
      { name: 'Cutoff', url: canonical },
    ]),
    buildCollegeSchema(college, canonical),
    buildFaqSchema(faqs),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="cutoff"
      h1={`${focusName} Cutoff ${admissionYear} - Counseling & Entrance Ranks`}
      subtitle={`Accepted entrance exams, counseling authorities, and official cutoff verification channels for ${college.name}.`}
    >
      <JsonLd schemas={schemas} />

      <section aria-label="Cutoff and intake summary" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Cutoff Snapshot</div>
          <div className="num-mono mt-2 text-sm font-medium text-[#0f172a]">
            {master?.cutoffSnapshot ?? 'No published branch-wise closing ranks verified here'}
          </div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Seat Intake Snapshot</div>
          <div className="num-mono mt-2 text-sm font-medium text-[#0f172a]">
            {master?.seatIntakeSnapshot ?? '—'}
          </div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Admission Channel</div>
          <div className="mt-2 text-sm font-semibold text-[#0f172a]">
            {master?.admissionChannel ?? 'Institutional / state counselling'}
          </div>
        </div>
      </section>

      {cutoffRows.length > 0 && (
        <section aria-label={`${focusName} verified closing ranks`} className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
                {focusName} Closing Ranks (Un-Gated Official Reference Table)
              </h2>
              <p className="mt-1 text-xs text-[#475569]">
                Zero login or phone number required. Final regular round closing ranks from published JoSAA, MCC, and OJEE counselling disclosures.
              </p>
            </div>
            <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-1 text-xs font-semibold text-[#15803d]">
              {cutoffRows.length} Verified Rows
            </span>
          </div>
          <div className="table-shell" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Program / Branch</th>
                  <th>Exam</th>
                  <th>Quota</th>
                  <th>Category</th>
                  <th>Round</th>
                  <th>Year</th>
                  <th>Closing Rank</th>
                </tr>
              </thead>
              <tbody>
                {cutoffRows.map((row, idx) => (
                  <tr key={`${row.program}-${row.quota}-${row.category}-${row.round}-${idx}`}>
                    <td className="font-semibold text-[#0f172a]">{row.program}</td>
                    <td className="text-[#475569]">{row.exam}</td>
                    <td className="text-[#475569]">{row.quota}</td>
                    <td className="text-[#475569]">{row.category}</td>
                    <td className="text-[#475569]">{row.round}</td>
                    <td className="num-mono text-[#475569]">{row.year}</td>
                    <td className="num-mono font-semibold text-[#c2410c]">
                      {typeof row.closingRank === 'number'
                        ? row.closingRank.toLocaleString('en-IN')
                        : row.closingRank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#64748b]">
            Source:{' '}
            {cutoffRows[0]?.sourceUrl ? (
              <a
                href={cutoffRows[0].sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#c2410c] hover:underline"
              >
                {new URL(cutoffRows[0].sourceUrl).hostname} ↗
              </a>
            ) : (
              'Official counselling authority releases'
            )}
            . Note: Exact ranks shift each year based on seat matrix, category reservation, and special/spot rounds.
          </p>
        </section>
      )}

      <section className="card-editorial space-y-3 p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">Admission &amp; Cutoff Pathways (<span className="num-mono">{admissionYear}</span>)</h2>
        <p className="text-sm text-[#475569]">
          <strong className="font-semibold text-[#0f172a]">Admission Authority:</strong> {college.admission.admissionAuthority.value ?? 'Official Institute Portal'}
        </p>
        <p className="text-sm text-[#475569]">
          <strong className="font-semibold text-[#0f172a]">Accepted Entrance Exams:</strong> {exams.join(', ') || 'Merit-based'}
        </p>
        <p className="text-sm text-[#475569]">
          <strong className="font-semibold text-[#0f172a]">Selection Process:</strong> {college.admission.selectionProcess.value ?? 'Counseling round merit allocation.'}
        </p>
        <p className="text-xs leading-relaxed text-[#475569]">
          Opening and closing ranks vary by category, domicile quota, and round. Consult official JoSAA, OJEE, MCC, or
          institutional counseling releases for exact {admissionYear} round-wise ranks.
        </p>

        <div className="table-shell mt-3" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Counselling Factor</th>
                <th>{focusName} Verified Rule / Scope</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Institution Type</td>
                <td className="text-[#475569]">{college.ownership} · {college.institutionType} ({college.cityName}, Odisha)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Counselling Authority</td>
                <td className="text-[#475569]">{master?.admissionChannel || college.admission.admissionAuthority.value || 'Centralized / Institutional Portal'}</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Quota &amp; Reservation Impact</td>
                <td className="text-[#475569]">Home State vs Other State / All-India quotas, category reservations (UR, EWS, OBC/SEBC, SC, ST), and special/spot rounds govern final closing rank shifts.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Documents Required at Reporting</td>
                <td className="text-[#475569]">Scorecard &amp; Rank Card, Provisional Allotment Letter, Class 10 &amp; 12 Marksheets, Domicile/Caste Certificate (if applicable), and Photo ID.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {toolLinks.length > 0 && (
        <section className="card-editorial bg-[#f8fafc] p-6">
          <h2 className="text-base font-medium tracking-[-0.01em] text-[#0f172a]">Check Counseling Eligibility &amp; Rank Tools</h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Explore quota-wise counseling trends and college predictors relevant to {focusName}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {toolLinks.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="inline-flex items-center rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#9a3412]"
              >
                {tool.label} &rarr;
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3 text-sm font-medium">
        <Link href={`/colleges/${college.slug}/courses/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#c2410c] hover:bg-[#e2e8f0]">
          View {focusName} Courses &amp; Intake &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/fees/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#c2410c] hover:bg-[#e2e8f0]">
          View {focusName} Fees &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
