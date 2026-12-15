import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FLAGSHIP_SLUGS, getCollegeBySlug, getMasterCollegeBySlug } from '@/lib/data/colleges';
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
        <p className="text-xs leading-relaxed text-[#64748b]">
          Opening and closing ranks vary by category, domicile quota, and round. Consult official JoSAA, OJEE, MCC, or
          institutional counseling releases for exact {admissionYear} round-wise ranks.
        </p>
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
                className="inline-flex items-center rounded-lg bg-[#ff5522] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#e04416]"
              >
                {tool.label} &rarr;
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3 text-sm font-medium">
        <Link href={`/colleges/${college.slug}/courses/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#ff5522] hover:bg-[#e2e8f0]">
          View {focusName} Courses &amp; Intake &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/fees/`} className="rounded-full bg-[#f1f5f9] px-4 py-2 text-[#ff5522] hover:bg-[#e2e8f0]">
          View {focusName} Fees &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
