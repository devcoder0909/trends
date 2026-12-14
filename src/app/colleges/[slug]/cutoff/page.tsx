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
  const college = await getCollegeBySlug(slug);
  if (!college) return {};
  return getCollegeSubPageMetadata(college, 'cutoff');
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
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Cutoff Snapshot</div>
          <div className="mt-2 text-sm font-bold text-slate-900">
            {master?.cutoffSnapshot ?? 'Refer to official counseling releases'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Seat Intake Snapshot</div>
          <div className="mt-2 text-sm font-bold text-slate-900">
            {master?.seatIntakeSnapshot ?? 'Refer to official counseling releases'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Admission Channel</div>
          <div className="mt-2 text-sm font-bold text-slate-900">
            {master?.admissionChannel ?? 'Refer to official counseling releases'}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Admission &amp; Cutoff Pathways ({admissionYear})</h2>
        <p className="text-sm text-slate-700">
          <strong>Admission Authority:</strong> {college.admission.admissionAuthority.value ?? 'Official Institute Portal'}
        </p>
        <p className="text-sm text-slate-700">
          <strong>Accepted Entrance Exams:</strong> {exams.join(', ') || 'Merit-based'}
        </p>
        <p className="text-sm text-slate-600">
          <strong>Selection Process:</strong> {college.admission.selectionProcess.value ?? 'Counseling round merit allocation.'}
        </p>
        <p className="text-xs text-slate-500">
          Opening and closing ranks vary by category, domicile quota, and round. Consult official JoSAA, OJEE, MCC, or
          institutional counseling releases for exact {admissionYear} round-wise ranks.
        </p>
      </section>

      {toolLinks.length > 0 && (
        <section className="rounded-xl border border-blue-200 bg-blue-50/70 p-5">
          <h2 className="text-base font-bold text-slate-900">Check Counseling Eligibility &amp; Rank Tools</h2>
          <p className="mt-1 text-sm text-slate-700">
            Explore quota-wise counseling trends and college predictors relevant to {focusName}.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {toolLinks.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                {tool.label} &rarr;
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <Link href={`/colleges/${college.slug}/courses/`} className="text-blue-700 hover:underline">
          View {focusName} Courses &amp; Intake &rarr;
        </Link>
        <Link href={`/colleges/${college.slug}/fees/`} className="text-blue-700 hover:underline">
          View {focusName} Fees &rarr;
        </Link>
      </div>
    </CollegeShell>
  );
}
