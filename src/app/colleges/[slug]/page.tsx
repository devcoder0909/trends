import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  getCollegeBySlug,
  getCompactColleges,
  getPublishedColleges,
  getSeedHighlightsMap,
} from '@/lib/data/colleges';
import { getCollegeMainMetadata } from '@/lib/seo/college-meta';
import { buildCanonical, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema, buildFaqSchema, type FaqItem } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CollegeShell } from '@/components/CollegeShell';
import { CollegeCard } from '@/components/CollegeCard';

export const dynamicParams = false;

export async function generateStaticParams() {
  const colleges = await getPublishedColleges();
  return colleges.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const college = await getCollegeBySlug(slug);
  if (!college) return {};
  return getCollegeMainMetadata(college);
}

export default async function CollegeProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, allColleges, allCompact, seedMap] = await Promise.all([
    getCollegeBySlug(slug),
    getPublishedColleges(),
    getCompactColleges(),
    getSeedHighlightsMap(),
  ]);
  if (!college) notFound();

  const { currentYear, academicSession } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug));
  const canonical = buildCanonical(`/colleges/${college.slug}/`);
  const exams = college.admission.acceptedExams.value?.join(', ') ?? 'official entrance / merit counseling';

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') },
    { name: focusName, url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `What courses are offered at ${focusName} for ${academicSession}?`,
      answer: `${college.name} offers ${college.courses.map((c) => c.courseName).join(', ')} in ${college.cityName}, Odisha.`,
    },
    {
      question: `Which entrance exams are accepted by ${focusName} in ${currentYear}?`,
      answer: `Admissions are conducted through ${college.admission.admissionAuthority.value ?? 'official counseling'} via ${exams}.`,
    },
    {
      question: `What is the official website of ${focusName}?`,
      answer: college.officialWebsite
        ? `Verify official notices, fee structures, and cutoffs directly at ${college.officialWebsite}.`
        : `Official portal status: ${college.officialWebsiteUnavailableReason ?? 'Pending verification'}.`,
    },
  ];

  const relatedCompact = allCompact
    .filter((c) => c.slug !== college.slug)
    .filter((c) => c.cityName === college.cityName || c.streams.some((s) => college.categorySlugs.includes(s)))
    .slice(0, 4);

  const hubLinks = [
    { label: 'All Colleges in Odisha', href: '/colleges-odisha/' },
    ...(college.ownership === 'Government'
      ? [{ label: 'Government Colleges in Odisha', href: '/government-colleges-odisha/' }]
      : [{ label: 'Private Colleges in Odisha', href: '/private-colleges-odisha/' }]),
    ...(college.categorySlugs.includes('engineering')
      ? [{ label: 'Engineering Colleges in Odisha', href: '/engineering-colleges-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('medical')
      ? [{ label: 'Medical Colleges in Odisha', href: '/medical-colleges-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('mba')
      ? [{ label: 'MBA Colleges in Odisha', href: '/mba-colleges-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('mca')
      ? [{ label: 'MCA Colleges in Odisha', href: '/mca-colleges-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('bca')
      ? [{ label: 'BCA Colleges in Odisha', href: '/bca-colleges-odisha/' }]
      : []),
    ...(['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur'].includes(college.city)
      ? [{ label: `Colleges in ${college.cityName}`, href: `/colleges-${college.city}/` }]
      : []),
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildCollegeSchema(college, canonical),
    buildFaqSchema(faqs),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="overview"
      h1={`${college.name} (${college.cityName}) ${currentYear}: Courses, Fees & Admissions`}
      subtitle={college.description}
    >
      <JsonLd schemas={schemas} />

      <section aria-label="At a glance summary" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase text-slate-500">Location</div>
          <div className="mt-1 font-bold text-slate-900">
            {college.cityName}, {college.district ?? college.cityName}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase text-slate-500">Established</div>
          <div className="mt-1 font-bold text-slate-900">{college.establishedYear ?? 'Check official portal'}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase text-slate-500">Entrance Exams</div>
          <div className="mt-1 font-bold text-slate-900">{exams}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold uppercase text-slate-500">NIRF / NAAC</div>
          <div className="mt-1 font-bold text-slate-900">
            {[stats.nirfSummary, stats.naacGrade ? `NAAC ${stats.naacGrade}` : null].filter(Boolean).join(' · ') ||
              'Not listed'}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900">{focusName} Verified Highlights ({currentYear})</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          {college.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">
            {focusName} Courses &amp; Eligibility ({academicSession})
          </h2>
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="p-3">Program</th>
              <th className="p-3">Stream</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Verified Intake</th>
              <th className="p-3">Entrance Exams</th>
              <th className="p-3">Annual Tuition</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {college.courses.map((cr) => (
              <tr key={cr.courseSlug}>
                <td className="p-3 font-semibold text-slate-900">{cr.courseName}</td>
                <td className="p-3 text-slate-700">{cr.stream}</td>
                <td className="p-3 text-slate-700">{cr.durationYears ? `${cr.durationYears} yrs` : '—'}</td>
                <td className="p-3 text-slate-700">
                  {cr.intake.value !== null ? `${cr.intake.value} seats` : 'Not yet verified'}
                </td>
                <td className="p-3 text-slate-700">{cr.admissionExams.join(', ') || 'Merit'}</td>
                <td className="p-3 text-slate-700">
                  {cr.annualFeeInr.value ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}` : 'Check official circular'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">{focusName} Fees &amp; Placements ({currentYear})</h2>
          <p className="mt-2 text-sm text-slate-700">
            <strong>Fee Overview:</strong> {stats.feeSummary ?? college.fees.feeNotes ?? 'Verify on official website.'}
          </p>
          <p className="mt-2 text-sm text-slate-700">
            <strong>Placement Overview:</strong>{' '}
            {stats.placementSummary ?? college.placements.reportingNote ?? 'Pending verified NIRF placement disclosure.'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">Source Attribution &amp; Trust Signals</h2>
          <ul className="mt-2 space-y-2 text-xs text-slate-700">
            {college.sourceRecords.map((src) => (
              <li key={src.sourceUrl}>
                <strong>{src.sourceName}</strong> ({src.verifiedAt}) —{' '}
                <a
                  href={src.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  {src.sourceUrl}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">
            Last Verified: {college.lastVerified} · Record count in directory: {allColleges.length}
          </p>
        </div>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">{focusName} FAQs ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Category directories">
        <h2 className="mb-3 text-lg font-bold text-slate-900">Browse Related Odisha Hubs</h2>
        <div className="flex flex-wrap gap-2">
          {hubLinks.map((hl) => (
            <Link
              key={hl.href}
              href={hl.href}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 hover:border-blue-400"
            >
              {hl.label}
            </Link>
          ))}
        </div>
      </section>

      {relatedCompact.length > 0 && (
        <section aria-label="Similar colleges">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Compare Similar Odisha Colleges</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {relatedCompact.map((rc) => (
              <CollegeCard key={rc.slug} college={rc} />
            ))}
          </div>
        </section>
      )}
    </CollegeShell>
  );
}
