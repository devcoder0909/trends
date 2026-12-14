import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FLAGSHIP_SLUGS, getCollegeBySlug } from '@/lib/data/colleges';
import { getCollegeSubPageMetadata } from '@/lib/seo/college-meta';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema } from '@/lib/schema/jsonld';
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
  return getCollegeSubPageMetadata(college, 'courses');
}

export default async function CollegeCoursesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const college = await getCollegeBySlug(slug);
  if (!college) notFound();

  const { academicSession } = getSeoYear();
  const focusName = college.shortName || college.name;
  const canonical = buildCanonical(`/colleges/${college.slug}/courses/`);

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
      { name: 'Courses', url: canonical },
    ]),
    buildCollegeSchema(college, canonical),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="courses"
      h1={`${focusName} Courses ${academicSession} - Degrees, Eligibility & Intake`}
      subtitle={`Complete list of verified degree programs, duration, entrance exams, and eligibility at ${college.name}.`}
    >
      <JsonLd schemas={schemas} />

      <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="p-3">Course Name</th>
              <th className="p-3">Stream</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Verified Intake</th>
              <th className="p-3">Entrance Exams</th>
              <th className="p-3">Eligibility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {college.courses.map((cr) => (
              <tr key={cr.courseSlug}>
                <td className="p-3 font-semibold text-slate-900">{cr.courseName}</td>
                <td className="p-3">{cr.stream}</td>
                <td className="p-3">{cr.durationYears ? `${cr.durationYears} yrs` : '—'}</td>
                <td className="p-3">{cr.intake.value !== null ? `${cr.intake.value} seats` : 'Not yet verified'}</td>
                <td className="p-3">{cr.admissionExams.join(', ') || 'Merit'}</td>
                <td className="p-3 text-slate-600">{cr.eligibility.value ?? 'Verify on official website'}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
