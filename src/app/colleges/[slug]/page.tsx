import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  extractCollegeDisplayStats,
  getCollegeBySlug,
  getCollegeLogoUrl,
  getCompactColleges,
  getMasterCollegeBySlug,
  getPublishedColleges,
  getSeedHighlightsMap,
  type MasterOfferedCourse,
} from '@/lib/data/colleges';
import type { CollegeCourseOffering } from '@/lib/data/types';
import { getCollegeMainMetadata } from '@/lib/seo/college-meta';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema, buildFaqSchema, type FaqItem } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CollegeShell } from '@/components/CollegeShell';
import { CollegeCard } from '@/components/CollegeCard';

export const dynamicParams = false;

interface UnifiedCourseRow {
  key: string;
  title: string;
  subtitle: string | null;
  stream: string;
  duration: string;
  intake: string;
  exams: string;
  totalFee: string;
}

function normalizeCourseKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function buildUnifiedCourseRows(
  collegeCourses: CollegeCourseOffering[],
  masterCourses: MasterOfferedCourse[],
  fallbackExams: string[],
): UnifiedCourseRow[] {
  const usedMaster = new Set<number>();
  const matchedIndices = new Array<number>(collegeCourses.length).fill(-1);

  // Pass 1: exact normalized course/degree name or verified fee-reference note match
  collegeCourses.forEach((cr, ci) => {
    const crNameNorm = normalizeCourseKey(cr.courseName);
    const crDegNorm = normalizeCourseKey(cr.degree);
    const idx = masterCourses.findIndex(
      (mc, mi) =>
        !usedMaster.has(mi) &&
        (normalizeCourseKey(mc.course) === crNameNorm ||
          normalizeCourseKey(mc.course) === crDegNorm ||
          Boolean(mc.totalFeesInr && cr.totalFeeInr.notes?.includes(mc.totalFeesInr))),
    );
    if (idx !== -1) {
      usedMaster.add(idx);
      matchedIndices[ci] = idx;
    }
  });

  // Pass 2: safe fallback for B.Sc (Hons) <-> BSc Honours without crossing Nursing/Agriculture
  collegeCourses.forEach((cr, ci) => {
    if (matchedIndices[ci] !== -1) return;
    if (cr.courseSlug !== 'bsc') return;
    const idx = masterCourses.findIndex((mc, mi) => {
      if (usedMaster.has(mi)) return false;
      const mcNorm = normalizeCourseKey(mc.course);
      return mcNorm.startsWith('bsc') && !mcNorm.includes('nursing') && !mcNorm.includes('agri');
    });
    if (idx !== -1) {
      usedMaster.add(idx);
      matchedIndices[ci] = idx;
    }
  });

  const rows: UnifiedCourseRow[] = collegeCourses.map((cr, ci) => {
    const mc = matchedIndices[ci] !== -1 ? masterCourses[matchedIndices[ci]] : null;
    const title = mc ? mc.course : cr.courseName;
    const subtitle =
      mc && normalizeCourseKey(mc.course) !== normalizeCourseKey(cr.courseName) ? cr.courseName : null;
    const duration =
      mc?.duration && mc.duration !== 'Verify on official portal'
        ? mc.duration
        : cr.durationYears
          ? `${cr.durationYears} yrs`
          : 'Verify on official portal';
    const totalFee = mc
      ? mc.totalFeesInr ?? 'Verify on official portal'
      : cr.totalFeeInr.value && cr.totalFeeInr.value > 0
        ? `₹${cr.totalFeeInr.value.toLocaleString('en-IN')}`
        : cr.annualFeeInr.value && cr.annualFeeInr.value > 0
          ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}/yr`
          : 'Verify on official portal';

    return {
      key: `${cr.courseSlug}-${ci}`,
      title,
      subtitle,
      stream: cr.stream,
      duration,
      intake: cr.intake.value !== null ? `${cr.intake.value} seats` : 'Not yet verified',
      exams: cr.admissionExams.join(', ') || fallbackExams.join(', ') || 'Merit',
      totalFee,
    };
  });

  masterCourses.forEach((mc, mi) => {
    if (usedMaster.has(mi)) return;
    rows.push({
      key: `master-${mi}-${normalizeCourseKey(mc.course)}`,
      title: mc.course,
      subtitle: null,
      stream: 'Verified Offering',
      duration: mc.duration || 'Verify on official portal',
      intake: 'Verify on official portal',
      exams: fallbackExams.join(', ') || 'Official counseling',
      totalFee: mc.totalFeesInr ?? 'Verify on official portal',
    });
  });

  return rows;
}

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
  const [college, allColleges, allCompact, seedMap, master, logoUrl] = await Promise.all([
    getCollegeBySlug(slug),
    getPublishedColleges(),
    getCompactColleges(),
    getSeedHighlightsMap(),
    getMasterCollegeBySlug(slug),
    getCollegeLogoUrl(slug),
  ]);
  if (!college) notFound();

  const { currentYear, academicSession } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug), master);
  const canonical = buildCanonical(`/colleges/${college.slug}/`);
  const exams = college.admission.acceptedExams.value?.join(', ') ?? 'official entrance / merit counseling';
  const courseRows = buildUnifiedCourseRows(
    college.courses,
    master?.offeredCourses ?? [],
    master?.entranceExams ?? college.admission.acceptedExams.value ?? [],
  );
  const ps = master?.placementsSummary ?? null;
  const placementMetrics = [
    ps?.average_package_lpa ? { label: 'Average Package', value: ps.average_package_lpa } : null,
    ps?.median_package_lpa ? { label: 'Median Package', value: ps.median_package_lpa } : null,
    ps?.highest_package_lpa ? { label: 'Highest Package', value: ps.highest_package_lpa } : null,
    ps?.internship_stipend ? { label: 'Internship Stipend', value: ps.internship_stipend } : null,
    ps?.service_bond ? { label: 'Service Bond', value: ps.service_bond } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);
  const topRecruiters = ps?.top_recruiters ?? [];

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') },
    { name: focusName, url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `What courses are offered at ${focusName} for ${academicSession}?`,
      answer: `${college.name} offers ${courseRows.map((c) => c.title).join(', ')} in ${college.cityName}, Odisha.`,
    },
    {
      question: `Which entrance exams are accepted by ${focusName} in ${currentYear}?`,
      answer: `Admissions are conducted through ${master?.admissionChannel ?? college.admission.admissionAuthority.value ?? 'official counseling'} via ${exams}.`,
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
    ...(college.categorySlugs.includes('law')
      ? [{ label: 'Law Colleges in Odisha', href: '/law-colleges-in-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('pharmacy')
      ? [{ label: 'B.Pharm Colleges in Odisha', href: '/bpharm-colleges-in-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('nursing')
      ? [{ label: 'B.Sc Nursing Colleges in Odisha', href: '/bsc-nursing-colleges-in-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('agriculture')
      ? [{ label: 'Agriculture Colleges in Odisha', href: '/agriculture-colleges-in-odisha/' }]
      : []),
    ...(college.categorySlugs.includes('paramedical')
      ? [{ label: 'Paramedical Colleges in Odisha', href: '/paramedical-colleges-in-odisha/' }]
      : []),
    ...(['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur', 'balasore', 'puri'].includes(college.city)
      ? [{ label: `Colleges in ${college.cityName}`, href: `/colleges-${college.city}/` }]
      : []),
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildCollegeSchema(college, canonical, logoUrl ? buildCanonical(logoUrl) : null),
    buildFaqSchema(faqs),
  ];

  return (
    <CollegeShell
      college={college}
      activeTab="overview"
      logoUrl={logoUrl}
      h1={`${college.name} (${college.cityName}) ${currentYear}: Courses, Fees & Admissions`}
      subtitle={college.description}
    >
      <JsonLd schemas={schemas} />

      <section aria-label="At a glance summary" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-editorial p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Location</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">
            {college.cityName}, {college.district ?? college.cityName}
          </div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Established</div>
          <div className="num-mono mt-1.5 text-base font-medium text-[#0f172a]">
            {college.establishedYear ?? 'Check official portal'}
          </div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Entrance Exams</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">{exams}</div>
        </div>
        <div className="card-editorial p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">NIRF / NAAC</div>
          <div className="num-mono mt-1.5 text-sm font-medium text-[#0f766e]">
            {[stats.nirfSummary, stats.naacGrade ? `NAAC ${stats.naacGrade}` : null].filter(Boolean).join(' · ') ||
              'Not listed'}
          </div>
        </div>
      </section>

      <section className="card-editorial p-6">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">{focusName} Verified Highlights ({currentYear})</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
          {college.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className="card-editorial overflow-x-auto overflow-hidden">
        <div className="border-b border-[#f1f5f9] px-6 py-4">
          <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">
            {focusName} Offered Courses &amp; Total Fees ({academicSession})
          </h2>
          {master?.admissionChannel && (
            <p className="mt-1 text-xs text-[#475569]">
              <strong className="text-[#0f172a]">Admission Channel:</strong> {master.admissionChannel}
            </p>
          )}
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#f1f5f9] text-[11px] font-semibold uppercase tracking-[0.3px] text-[#1e293b]">
            <tr className="border-b border-[#e2e8f0]">
              <th className="p-3.5">Program</th>
              <th className="p-3.5">Stream</th>
              <th className="p-3.5">Duration</th>
              <th className="p-3.5">Verified Intake</th>
              <th className="p-3.5">Entrance Exams</th>
              <th className="p-3.5">Verified Total Fees</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {courseRows.map((row) => (
              <tr key={row.key} className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">
                  <div>{row.title}</div>
                  {row.subtitle && <div className="text-xs font-normal text-[#64748b]">{row.subtitle}</div>}
                </td>
                <td className="p-3.5 text-[#475569]">{row.stream}</td>
                <td className="num-mono p-3.5 text-xs text-[#475569]">{row.duration}</td>
                <td className="num-mono p-3.5 text-xs text-[#475569]">{row.intake}</td>
                <td className="p-3.5 text-[#475569]">{row.exams}</td>
                <td className="num-mono p-3.5 font-medium text-[#0f172a]">{row.totalFee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section
        aria-label="Cutoff, Seat Intake and Placement Highlights"
        className="card-editorial space-y-4 p-6"
      >
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">
          Cutoff, Seat Intake &amp; Placement Highlights ({currentYear})
        </h2>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-[#f1f5f9] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Admission Channel</div>
            <div className="mt-1 text-sm font-semibold text-[#0f172a]">
              {master?.admissionChannel ??
                college.admission.admissionAuthority.value ??
                'Official counseling / institutional admission'}
            </div>
          </div>
          <div className="rounded-lg border border-[#f1f5f9] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Cutoff Snapshot</div>
            <div className="mt-1 text-sm font-semibold text-[#0f172a]">
              {master?.cutoffSnapshot ?? 'Refer to official counseling releases'}
            </div>
          </div>
          <div className="rounded-lg border border-[#f1f5f9] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Seat Intake Snapshot</div>
            <div className="num-mono mt-1 text-sm font-medium text-[#0f172a]">
              {master?.seatIntakeSnapshot ?? stats.seatSummary ?? 'Verify seat matrix on official portal'}
            </div>
          </div>
        </div>

        {placementMetrics.length > 0 ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {placementMetrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">{metric.label}</div>
                  <div className="num-mono mt-1 text-base font-medium text-[#15803d]">{metric.value}</div>
                </div>
              ))}
            </div>
            {topRecruiters.length > 0 && (
              <div>
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Top Recruiters</div>
                <div className="flex flex-wrap gap-2">
                  {topRecruiters.map((recruiter) => (
                    <span
                      key={recruiter}
                      className="rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-semibold text-[#1e293b]"
                    >
                      {recruiter}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-[#475569]">
            <strong className="text-[#0f172a]">Placement Overview:</strong>{' '}
            {stats.placementSummary ?? college.placements.reportingNote ?? 'Pending verified NIRF placement disclosure'}
          </p>
        )}
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="card-editorial p-6">
          <h2 className="text-lg font-semibold text-[#0f172a]">{focusName} Fees &amp; Placements ({currentYear})</h2>
          <p className="mt-2 text-sm text-[#475569]">
            <strong className="text-[#0f172a]">Fee Overview:</strong> {stats.feeSummary ?? college.fees.feeNotes ?? 'Verify on official website.'}
          </p>
          <p className="mt-2 text-sm text-[#475569]">
            <strong className="text-[#0f172a]">Placement Overview:</strong>{' '}
            {stats.placementSummary ?? college.placements.reportingNote ?? 'Pending verified NIRF placement disclosure.'}
          </p>
        </div>

        <div className="card-editorial p-6">
          <h2 className="text-lg font-semibold text-[#0f172a]">Source Attribution &amp; Trust Signals</h2>
          <ul className="mt-2 space-y-2 text-xs text-[#475569]">
            {college.sourceRecords.map((src) => (
              <li key={src.sourceUrl}>
                <strong className="text-[#0f172a]">{src.sourceName}</strong> ({src.verifiedAt}) —{' '}
                <a
                  href={src.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0f766e] hover:underline"
                >
                  {src.sourceUrl}
                </a>
              </li>
            ))}
          </ul>
          <p className="num-mono mt-3 text-xs text-[#64748b]">
            Last Verified: {college.lastVerified} · Record count in directory: {allColleges.length}
          </p>
        </div>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">{focusName} FAQs ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Category directories">
        <h2 className="mb-3 text-lg font-semibold text-[#0f172a]">Browse Related Odisha Hubs</h2>
        <div className="flex flex-wrap gap-2">
          {hubLinks.map((hl) => (
            <Link
              key={hl.href}
              href={hl.href}
              className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] transition hover:border-[#99f6e4] hover:bg-[#f0fdfa] hover:text-[#0f766e]"
            >
              {hl.label}
            </Link>
          ))}
        </div>
      </section>

      {relatedCompact.length > 0 && (
        <section aria-label="Similar colleges">
          <h2 className="mb-3 text-lg font-semibold text-[#0f172a]">Compare Similar Odisha Colleges</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCompact.map((rc) => (
              <CollegeCard key={rc.slug} college={rc} />
            ))}
          </div>
        </section>
      )}
    </CollegeShell>
  );
}
