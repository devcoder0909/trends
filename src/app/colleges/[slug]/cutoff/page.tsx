import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FLAGSHIP_SLUGS, getCollegeBySlug } from '@/lib/data/colleges';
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
  const college = await getCollegeBySlug(slug);
  if (!college) notFound();

  const { admissionYear } = getSeoYear();
  const focusName = college.shortName || college.name;
  const exams = college.admission.acceptedExams.value ?? [];
  const canonical = buildCanonical(`/colleges/${college.slug}/cutoff/`);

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
