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
import { getComparisonPages } from '@/lib/seo/pillars';
import { getCollegeMainMetadata } from '@/lib/seo/college-meta';
import { getCollegeEditorialGuide } from '@/lib/seo/college-guides';
import { resolveExamHref } from '@/lib/exam-links';
import { compareLinksFor, relatedColleges, smartTitle } from '@/lib/seo/seo-core';
import { buildCanonical, SITE_NAME } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildCollegeSchema, buildFaqSchema, type FaqItem } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { CollegeShell } from '@/components/CollegeShell';
import { CollegeCard } from '@/components/CollegeCard';
import { QuickFactsTable, type QuickFactRow } from '@/components/QuickFactsTable';
import {
  ArrowRightIcon,
  AwardIcon,
  BriefcaseIcon,
  BuildingIcon,
  CheckCircleIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
} from '@/components/Icons';

export const dynamicParams = false;

interface UnifiedCourseRow {
  key: string;
  title: string;
  subtitle: string | null;
  stream: string;
  duration: string;
  intake: string;
  eligibility: string | null;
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
          : '—';
    const totalFee = mc
      ? mc.totalFeesInr ?? '—'
      : cr.totalFeeInr.value && cr.totalFeeInr.value > 0
        ? `₹${cr.totalFeeInr.value.toLocaleString('en-IN')}`
        : cr.annualFeeInr.value && cr.annualFeeInr.value > 0
          ? `₹${cr.annualFeeInr.value.toLocaleString('en-IN')}/yr`
          : '—';

    return {
      key: `${cr.courseSlug}-${ci}`,
      title,
      subtitle,
      stream: cr.stream,
      duration,
      intake: cr.intake.value !== null ? `${cr.intake.value} seats` : '—',
      eligibility: cr.eligibility.value || null,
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
      duration: mc.duration || '—',
      intake: '—',
      eligibility: null,
      exams: fallbackExams.join(', ') || 'Official counseling',
      totalFee: mc.totalFeesInr ?? '—',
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
  const [college, master] = await Promise.all([getCollegeBySlug(slug), getMasterCollegeBySlug(slug)]);
  if (!college) return {};
  return getCollegeMainMetadata(college, master);
}

export default async function CollegeProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [college, allCompact, seedMap, master, logoUrl, allComparisons] = await Promise.all([
    getCollegeBySlug(slug),
    getCompactColleges(),
    getSeedHighlightsMap(),
    getMasterCollegeBySlug(slug),
    getCollegeLogoUrl(slug),
    getComparisonPages(),
  ]);
  if (!college) notFound();

  const { currentYear, academicSession, admissionYear } = getSeoYear();
  const focusName = college.shortName || college.name;
  const stats = extractCollegeDisplayStats(college, seedMap.get(college.slug), master);
  const editorialGuide = getCollegeEditorialGuide(college.slug, {
    currentYear,
    academicSession,
    admissionYear,
    college,
    master,
    seedHighlight: seedMap.get(college.slug),
    stats,
  });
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

  const feeFaqs = (master?.offeredCourses || [])
    .filter((mc) => mc.totalFeesInr)
    .slice(0, 3)
    .map((mc) => `${mc.course}: ${mc.totalFeesInr}`);

  const officialDomain = college.officialWebsite
    ? new URL(college.officialWebsite).hostname.replace(/^www\./, '')
    : null;
  const portalHint = college.officialWebsite || (officialDomain ? `https://${officialDomain}` : null);

  const nirf2025List = college.rankings
    .filter((r) => r.framework === 'NIRF' && r.year === 2025)
    .map((r) => `${r.category} ${r.rank ? `#${r.rank}` : `(${r.rankBand})`}`);
  const nirfSummaryForTable =
    nirf2025List.length > 0
      ? nirf2025List.join(', ')
      : stats.nirfSummary || (stats.naacGrade ? `Unranked in NIRF 2025 (NAAC ${stats.naacGrade})` : 'Not listed in NIRF 2025');

  const verifiedCourseIntakeList = courseRows
    .filter((r) => r.intake !== '—')
    .slice(0, 2)
    .map((r) => `${r.title}: ${r.intake}`);
  const quickFactIntake =
    master?.seatIntakeSnapshot ||
    stats.seatSummary ||
    (verifiedCourseIntakeList.length > 0 ? verifiedCourseIntakeList.join('; ') : null) ||
    'Sanctioned as per statutory AICTE / NMC / SAMS norms';

  const quickFactFees =
    feeFaqs.slice(0, 2).join('; ') ||
    stats.feeSummary ||
    college.fees.feeNotes ||
    'Published per course on official portal';

  const quickFactMedianPkg =
    [
      ps?.median_package_lpa ? `Median ${ps.median_package_lpa}` : null,
      ps?.average_package_lpa ? `Avg ${ps.average_package_lpa}` : null,
      ps?.highest_package_lpa ? `Highest ${ps.highest_package_lpa}` : null,
      ps?.internship_stipend ? `Stipend ${ps.internship_stipend}` : null,
    ]
      .filter(Boolean)
      .join(' · ') ||
    stats.placementSummary ||
    'Disclosed per annual institutional placement report';

  const fullCampusAddress = [college.address, college.pincode ? `PIN ${college.pincode}` : null]
    .filter(Boolean)
    .join(', ');
  const primaryAffiliation = college.affiliation[0]?.universityName || null;

  const quickFactRows: QuickFactRow[] = [
    { label: 'Total Fees', value: quickFactFees },
    { label: 'Seat Intake', value: quickFactIntake },
    {
      label: 'Entrance Exams',
      value: master?.admissionChannel ? `${exams} (${master.admissionChannel})` : exams,
    },
    { label: 'NIRF 2025 Rank', value: nirfSummaryForTable },
    { label: 'Median Package', value: quickFactMedianPkg },
    ...(primaryAffiliation ? [{ label: 'Affiliation / Governance', value: primaryAffiliation }] : []),
    ...(fullCampusAddress ? [{ label: 'Campus Address', value: fullCampusAddress }] : []),
    {
      label: 'Official Website',
      value: officialDomain || 'Institutional Portal Unavailable',
      href: college.officialWebsite || null,
      isExternal: Boolean(college.officialWebsite),
    },
  ];

  const baseFaqs: FaqItem[] = [
    ...(feeFaqs.length > 0
      ? [
          {
            question: `What is the total course fee at ${focusName} (${academicSession})?`,
            answer: `${focusName} total program fees include ${feeFaqs.join('; ')}. Candidates should verify hostel charges, OJEE TFW tuition waivers, and semester schedules directly on ${portalHint ?? 'the official institutional portal'}.`,
          },
        ]
      : []),
    ...(ps?.average_package_lpa || ps?.median_package_lpa || ps?.internship_stipend
      ? [
          {
            question: `What is the median and highest placement package at ${focusName}?`,
            answer: `According to verified placement disclosures, ${focusName} reports ${[
              ps?.median_package_lpa ? `Median ${ps.median_package_lpa}` : null,
              ps?.average_package_lpa ? `Average ${ps.average_package_lpa}` : null,
              ps?.highest_package_lpa ? `Highest ${ps.highest_package_lpa}` : null,
              ps?.internship_stipend ? `Internship Stipend ${ps.internship_stipend}` : null,
            ]
              .filter(Boolean)
              .join(', ')}.${topRecruiters.length > 0 ? ` Major recruiters include ${topRecruiters.slice(0, 4).join(', ')}.` : ''}`,
          },
        ]
      : []),
    {
      question: `Which entrance exams and counselling portals are used for ${focusName} admission?`,
      answer: (() => {
        const channel = master?.admissionChannel ?? college.admission.admissionAuthority.value;
        const cleanChannel = channel ? channel.replace(/\s*\([^)]*\)/g, '').trim() : '';
        const intakeSuffix = master?.seatIntakeSnapshot ? ` Sanctioned intake benchmark: ${master.seatIntakeSnapshot}.` : '';
        if (
          !cleanChannel ||
          exams.toLowerCase().includes(cleanChannel.toLowerCase()) ||
          cleanChannel.toLowerCase() === exams.toLowerCase()
        ) {
          return `${college.name} admits students through ${exams}.${intakeSuffix} Official notices are published at ${portalHint ?? 'the institutional portal'}.`;
        }
        return `${college.name} admits students via ${exams} with seat allotment managed through ${cleanChannel}.${intakeSuffix} Verify cutoffs and dates on ${portalHint ?? 'the official portal'}.`;
      })(),
    },
    ...(feeFaqs.length === 0 || (!ps?.average_package_lpa && !ps?.median_package_lpa && !ps?.internship_stipend)
      ? [
          {
            question: `Which courses and official portals apply to ${focusName} in Odisha?`,
            answer: `${focusName} offers ${courseRows.slice(0, 4).map((c) => c.title).join(', ')} in ${college.cityName}, Odisha (${college.ownership}). Verify official seat matrices and fee notifications on ${portalHint ?? 'the institutional website'} alongside Odisha counselling portals (OJEE / JoSAA / SAMS Odisha).`,
          },
        ]
      : []),
  ];

  const faqs: FaqItem[] = editorialGuide
    ? editorialGuide.faqs
    : baseFaqs;

  const relatedCompact = relatedColleges(college, allCompact, 3);
  const directComparisons = compareLinksFor(college.slug, allComparisons);

  const examTextJoined = (college.admission.acceptedExams.value ?? []).join(' ').toUpperCase();
  const examHubLinks = [
    ...(examTextJoined.includes('OJEE') ? [{ label: 'OJEE Participating Colleges', href: '/exams/ojee/' }] : []),
    ...(examTextJoined.includes('JEE') ? [{ label: 'JEE Main Odisha Colleges', href: '/exams/jee-main-odisha/' }] : []),
    ...(examTextJoined.includes('NEET') ? [{ label: 'NEET UG Odisha Seat Matrix', href: '/exams/neet-ug-odisha/' }] : []),
    ...(examTextJoined.includes('KIITEE') ? [{ label: 'KIITEE Exam Hub', href: '/exams/kiitee/' }] : []),
    ...(examTextJoined.includes('SAAT') ? [{ label: 'SAAT (SOA) Exam Hub', href: '/exams/saat/' }] : []),
    ...(/CAT|XAT|XGMT/i.test(examTextJoined) ? [{ label: 'XGMT / CAT / XAT MBA Hub', href: '/exams/xgmt-cat-xat-odisha/' }] : []),
    ...(examTextJoined.includes('CLAT') ? [{ label: 'CLAT Odisha Law Hub', href: '/exams/clat-odisha/' }] : []),
    ...(examTextJoined.includes('OUAT') ? [{ label: 'OUAT Entrance Hub', href: '/exams/ouat-entrance/' }] : []),
  ];

  const hubLinks = [
    { label: 'All Colleges in Odisha', href: '/colleges-odisha/' },
    ...(college.ownership === 'Government'
      ? [{ label: 'Government Colleges in Odisha', href: '/government-colleges-odisha/' }]
      : [{ label: 'Private Colleges in Odisha', href: '/private-colleges-odisha/' }]),
    ...examHubLinks,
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

  const hasVerifiedIntake = courseRows.some((r) => r.intake !== '—');
  const hasVerifiedEligibility = courseRows.some((r) => Boolean(r.eligibility));
  const hasRealPlacementNote =
    Boolean(college.placements.reportingNote) &&
    !/will be updated directly from audited/i.test(college.placements.reportingNote || '');
  const hasPlacementSection =
    placementMetrics.length > 0 || Boolean(stats.placementSummary) || hasRealPlacementNote;
  const rankingAccreditationText = [stats.nirfSummary, stats.naacGrade ? `NAAC ${stats.naacGrade}` : null]
    .filter(Boolean)
    .join(' · ');

  const h1Name = college.name.toLowerCase().includes(college.cityName.toLowerCase())
    ? college.name
    : `${college.name} (${college.cityName})`;
  const locationLabel =
    college.district && college.district.toLowerCase() !== college.cityName.toLowerCase()
      ? `${college.cityName}, ${college.district}`
      : `${college.cityName}, Odisha`;

  const dedupedHighlights = college.highlights.filter((item, idx, arr) => {
    const norm = item.toLowerCase().replace(/[.]+$/, '').trim();
    const firstMatch = arr.findIndex((x) => x.toLowerCase().replace(/[.]+$/, '').trim() === norm);
    if (firstMatch !== idx) return false;
    return !arr.some(
      (other, j) =>
        j !== idx &&
        other.length > item.length &&
        other.toLowerCase().replace(/[.]+$/, '').trim().startsWith(norm),
    );
  });

  const resolvedSources = college.sourceRecords.map((sr) => {
    const href = sr.sourceType === 'official_college' && college.officialWebsite ? college.officialWebsite : sr.sourceUrl;
    let hostLabel: string | null = null;
    if (href) {
      try {
        hostLabel = new URL(href).hostname.replace(/^www\./, '');
      } catch {
        hostLabel = null;
      }
    }
    return { ...sr, href, hostLabel };
  });

  const jumpSections = [
    { href: '#overview', label: 'At a Glance' },
    ...(courseRows.length > 0 ? [{ href: '#courses-fees', label: 'Courses & Fees' }] : []),
    ...(hasPlacementSection ? [{ href: '#placements', label: 'Placements' }] : []),
    { href: '#cutoffs', label: 'Cutoffs & Admissions' },
    { href: '#sources', label: 'Approvals & Sources' },
    { href: '#faqs', label: 'FAQs' },
  ];

  const renderLinkedAnswer = (text: string) => {
    const parts = text.split(/(https?:\/\/[^\s)]+[^\s.,);])/g);
    return parts.map((part, i) =>
      /^https?:\/\//i.test(part) ? (
        <a
          key={`${part}-${i}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#c2410c] hover:underline"
        >
          {part.replace(/^https?:\/\/(www\.)?/i, '')}
        </a>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
  };

  return (
    <CollegeShell
      college={college}
      activeTab="overview"
      logoUrl={logoUrl}
      h1={`${h1Name} ${currentYear}: Courses, Fees & Admissions`}
      subtitle={college.description}
    >
      <JsonLd schemas={schemas} />

      <nav
        aria-label="College page section jump navigation"
        data-hscroll="true"
        className="chip-scroll card-editorial sticky top-[56px] z-20 bg-[#fffefb]/95 px-2.5 py-2 shadow-xs backdrop-blur-xs md:top-[97px] lg:top-[105px]"
      >
        {jumpSections.map((sec) => (
          <a
            key={sec.href}
            href={sec.href}
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-full border border-[#e5dfd5] bg-[#f8f4f0] px-3 text-xs font-semibold text-[#201515] transition hover:border-[#ff4f00] hover:bg-[#fff3ee] hover:text-[#c2410c]"
          >
            {sec.label}
          </a>
        ))}
      </nav>

      <section id="overview" aria-label="At a glance summary" className="grid grid-cols-2 gap-2.5 scroll-mt-28 sm:gap-3 lg:grid-cols-4 md:scroll-mt-44">
        <div className="card-editorial p-4 sm:p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Location</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">{locationLabel}</div>
        </div>
        {college.establishedYear && (
          <div className="card-editorial p-4 sm:p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Established</div>
            <div className="num-mono mt-1.5 text-base font-medium text-[#0f172a]">{college.establishedYear}</div>
          </div>
        )}
        <div className="card-editorial p-4 sm:p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">Entrance Exams</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {(() => {
              const seenExams = new Set<string>();
              const uniqueExams = (college.admission.acceptedExams.value ?? []).filter((ex) => {
                const k = ex.toLowerCase().replace(/[^a-z0-9]/g, '');
                if (seenExams.has(k)) return false;
                seenExams.add(k);
                return true;
              });
              return uniqueExams.length > 0 ? (
                uniqueExams.map((examName) => {
                  const href = resolveExamHref(examName);
                  return href ? (
                    <Link
                      key={examName}
                      href={href}
                      className="rounded-md border border-[#ffcab8] bg-[#fff3ee] px-2 py-0.5 text-xs font-semibold text-[#c2410c] hover:bg-[#ffe4d6]"
                    >
                      {examName}
                    </Link>
                  ) : (
                    <span
                      key={examName}
                      className="rounded-md bg-[#f1f5f9] px-2 py-0.5 text-xs font-semibold text-[#0f172a]"
                    >
                      {examName}
                    </span>
                  );
                })
              ) : (
                <span className="text-sm font-semibold text-[#0f172a]">{exams}</span>
              );
            })()}
          </div>
        </div>
        {rankingAccreditationText && (
          <div className="card-editorial p-4 sm:p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Rankings &amp; NAAC</div>
            <div className="num-mono mt-1.5 text-sm font-medium text-[#c2410c]">{rankingAccreditationText}</div>
          </div>
        )}
      </section>

      <QuickFactsTable sessionLabel={academicSession} rows={quickFactRows} />

      {college.slug === 'soa-university-bhubaneswar' && (
        <section
          aria-label="ITER Bhubaneswar Engineering constituent hub"
          className="card-editorial border-[#ffcab8] bg-[#fff3ee]/70 p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">
                Constituent Engineering Faculty Spotlight
              </div>
              <p className="mt-1 text-sm text-[#0f172a]">
                Comparing <strong>ITER Bhubaneswar</strong> (Faculty of Engineering &amp; Technology under SOA University)? Open our dedicated ITER B.Tech fee, hostel, NIRF #22 median salary, and peer comparison hub.
              </p>
            </div>
            <Link
              href="/colleges/soa-university-iter-bhubaneswar/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
            >
              <span>Explore ITER Engineering Hub</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      )}

      {dedupedHighlights.length > 0 && (
        <section className="card-editorial p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            <AwardIcon className="h-5 w-5 text-[#c2410c]" />
            <span>{focusName} Key Highlights ({currentYear})</span>
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#475569]">
            {dedupedHighlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-[#15803d]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {courseRows.length > 0 && (
        <section id="courses-fees" className="table-shell scroll-mt-20">
          <div className="border-b border-[#f1f5f9] px-5 py-3.5">
            <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
              <GraduationCapIcon className="h-5 w-5 text-[#c2410c]" />
              <span>Courses &amp; Fee Structure ({academicSession})</span>
            </h2>
            {master?.admissionChannel && (
              <p className="mt-1 text-xs text-[#475569]">
                <strong className="text-[#0f172a]">Admission Channel:</strong> {master.admissionChannel}
              </p>
            )}
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Program</th>
                <th>Stream</th>
                <th>Duration</th>
                {hasVerifiedIntake && <th>Verified Intake</th>}
                {hasVerifiedEligibility && <th className="hidden md:table-cell">Eligibility</th>}
                <th>Entrance Exams</th>
                <th className="text-right">Total Fees</th>
              </tr>
            </thead>
            <tbody>
              {courseRows.map((row) => (
                <tr key={row.key}>
                  <td className="font-semibold text-[#0f172a]">
                    <div>{row.title}</div>
                    {row.subtitle && <div className="text-xs font-normal text-[#64748b]">{row.subtitle}</div>}
                    {row.eligibility && (
                      <div className="mt-1 text-[11px] font-normal text-[#475569] md:hidden">
                        {row.eligibility}
                      </div>
                    )}
                  </td>
                  <td className="text-[#475569]">{row.stream}</td>
                  <td className="num-mono whitespace-nowrap text-xs text-[#475569]">{row.duration}</td>
                  {hasVerifiedIntake && <td className="num-mono whitespace-nowrap text-xs text-[#475569]">{row.intake}</td>}
                  {hasVerifiedEligibility && (
                    <td className="hidden max-w-[260px] text-xs text-[#475569] md:table-cell">
                      {row.eligibility || 'Refer official prospectus'}
                    </td>
                  )}
                  <td className="text-[#475569]">{row.exams}</td>
                  <td className="num-mono whitespace-nowrap text-right font-semibold text-[#0f172a]">{row.totalFee}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(college.fees.feeNotes || college.fees.hostelFeeAnnual?.value?.label) && (
            <div className="space-y-1 border-t border-[#efeae3] bg-[#f8f4f0]/60 px-4 py-3 text-xs text-[#475569] sm:px-5">
              {college.fees.feeNotes && (
                <p>
                  <strong className="font-semibold text-[#201515]">Fee Breakdown Note:</strong> {college.fees.feeNotes}
                </p>
              )}
              {college.fees.hostelFeeAnnual?.value?.label && (
                <p>
                  <strong className="font-semibold text-[#201515]">Hostel Charges:</strong> {college.fees.hostelFeeAnnual.value.label}
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {hasPlacementSection && (
        <section id="placements" aria-label="Placement Highlights" className="card-editorial scroll-mt-20 space-y-4 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            <BriefcaseIcon className="h-5 w-5 text-[#c2410c]" />
            <span>Placement Highlights ({currentYear})</span>
          </h2>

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
              {stats.placementSummary ?? college.placements.reportingNote}
            </p>
          )}
        </section>
      )}

      <section id="cutoffs" aria-label="Admissions and Entrance Details" className="card-editorial scroll-mt-20 space-y-4 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
          <BuildingIcon className="h-5 w-5 text-[#c2410c]" />
          <span>Admission &amp; Entrance Process ({academicSession})</span>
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
            <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Cutoff &amp; Merit Basis</div>
            <div className="mt-1 text-sm font-semibold text-[#0f172a]">
              {master?.cutoffSnapshot ??
                (college.admission.acceptedExams.value?.length
                  ? `Admissions via ${college.admission.acceptedExams.value.join(', ')} counselling and merit.`
                  : 'Merit and institutional counselling.')}
            </div>
          </div>
          {(master?.seatIntakeSnapshot || stats.seatSummary) && (
            <div className="rounded-lg border border-[#f1f5f9] bg-[#f8fafc] p-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">Seat Intake Snapshot</div>
              <div className="num-mono mt-1 text-sm font-medium text-[#0f172a]">
                {master?.seatIntakeSnapshot ?? stats.seatSummary}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="sources" className="card-editorial scroll-mt-20 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-[#0f172a]">
          <ShieldCheckIcon className="h-5 w-5 text-[#15803d]" />
          <span>Rankings, Approvals &amp; Verification</span>
        </h2>
        {(college.approvals.length > 0 || college.accreditations.length > 0 || college.rankings.length > 0) && (
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {college.approvals.map((ap) => (
              <span key={ap.body} className="rounded-full bg-[#f0fdf4] px-3 py-1 font-medium text-[#15803d]">
                Approved: {ap.body}
              </span>
            ))}
            {college.accreditations.map((ac) => (
              <span key={ac.body} className="rounded-full bg-[#f0fdf4] px-3 py-1 font-medium text-[#15803d]">
                {ac.body}: {ac.gradeOrStatus}
              </span>
            ))}
            {college.rankings.map((rk) => (
              <span key={`${rk.framework}-${rk.category}`} className="num-mono rounded-full bg-[#fff3ee] px-3 py-1 font-medium text-[#c2410c]">
                {rk.framework} {rk.year} {rk.category} {rk.rank ? `#${rk.rank}` : `(${rk.rankBand})`}
              </span>
            ))}
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64748b]">
          <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span>Sources:</span>
            {resolvedSources.map((s, idx) => (
              <span key={`${s.sourceName}-${idx}`} className="inline-flex items-center gap-1">
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#c2410c] hover:underline"
                  >
                    {s.sourceName}
                    {s.hostLabel ? ` (${s.hostLabel})` : ''}
                  </a>
                ) : (
                  <span>{s.sourceName}</span>
                )}
                <span className="num-mono text-[#94a3b8]">[{s.verifiedAt}]</span>
                {idx < resolvedSources.length - 1 && <span>·</span>}
              </span>
            ))}
          </span>
          <span className="num-mono">
            Last Verified: {college.lastVerified} · Reviewed by{' '}
            <Link href="/about/#editorial-board" className="font-semibold text-[#0f172a] hover:text-[#c2410c] hover:underline">
              {SITE_NAME} Editorial Desk
            </Link>{' '}
            (
            <Link href="/editorial-policy-and-data-sources/" className="font-medium text-[#c2410c] hover:underline">
              Sources &amp; Policy
            </Link>
            )
          </span>
        </div>
      </section>

      {editorialGuide && (
        <section id="deep-review" aria-label={editorialGuide.title} className="card-editorial scroll-mt-20 space-y-5 p-5 sm:p-6">
          <div className="space-y-2 border-b border-[#f1f5f9] pb-4">
            <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
              {editorialGuide.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#334155]">
              {editorialGuide.quickAnswer.map((seg, i) =>
                typeof seg === 'string' ? (
                  seg
                ) : seg.external ? (
                  <a
                    key={i}
                    href={seg.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#c2410c] hover:underline"
                  >
                    {seg.text}
                  </a>
                ) : (
                  <Link key={i} href={seg.href} className="font-semibold text-[#c2410c] hover:underline">
                    {seg.text}
                  </Link>
                ),
              )}
            </p>
          </div>

          <div className="table-shell bg-white" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>{editorialGuide.summaryTable.caption}</th>
                </tr>
              </thead>
              <tbody>
                {editorialGuide.summaryTable.rows.map((row) => (
                  <tr key={row.parameter}>
                    <td className="font-semibold text-[#0f172a]">{row.parameter}</td>
                    <td className="text-[#475569]">
                      {row.value.map((seg, i) =>
                        typeof seg === 'string' ? (
                          seg
                        ) : seg.external ? (
                          <a
                            key={i}
                            href={seg.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#c2410c] hover:underline"
                          >
                            {seg.text}
                          </a>
                        ) : (
                          <Link key={i} href={seg.href} className="font-semibold text-[#c2410c] hover:underline">
                            {seg.text}
                          </Link>
                        ),
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {editorialGuide.sections.map((section) => (
              <div key={section.heading} className="space-y-2.5">
                <h3 className="text-base font-semibold tracking-tight text-[#0f172a]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="text-sm leading-relaxed text-[#475569]">
                    {para.map((seg, i) =>
                      typeof seg === 'string' ? (
                        seg
                      ) : seg.external ? (
                        <a
                          key={i}
                          href={seg.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#c2410c] hover:underline"
                        >
                          {seg.text}
                        </a>
                      ) : (
                        <Link key={i} href={seg.href} className="font-semibold text-[#c2410c] hover:underline">
                          {seg.text}
                        </Link>
                      ),
                    )}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-1.5 pl-4 text-sm text-[#475569]">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {b.map((seg, i) =>
                          typeof seg === 'string' ? (
                            seg
                          ) : seg.external ? (
                            <a
                              key={i}
                              href={seg.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#c2410c] hover:underline"
                            >
                              {seg.text}
                            </a>
                          ) : (
                            <Link key={i} href={seg.href} className="font-semibold text-[#c2410c] hover:underline">
                              {seg.text}
                            </Link>
                          ),
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {directComparisons.length > 0 && (
        <section aria-label="Head-to-head comparisons" className="card-editorial p-5">
          <h2 className="mb-2.5 text-base font-semibold text-[#0f172a]">
            Head-to-Head Comparisons Featuring {focusName}
          </h2>
          <div className="chip-scroll">
            {directComparisons.map((cmp) => (
              <Link
                key={cmp.slug}
                href={cmp.fullSlug}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3.5 py-1.5 text-xs font-semibold text-[#c2410c] transition hover:bg-[#ffe4d9]"
              >
                <span>{smartTitle(cmp.primaryKeyword)}</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section id="faqs" aria-label="Frequently Asked Questions" className="scroll-mt-20 space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.2px] text-[#0f172a]">{focusName} FAQs ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">{renderLinkedAnswer(faq.answer)}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Category directories">
        <h2 className="mb-3 text-lg font-semibold text-[#0f172a]">Browse Related Odisha Hubs</h2>
        <div className="flex flex-wrap gap-2">
          {hubLinks.map((hl) => (
            <span key={hl.href} className="inline-flex">
              <Link
                href={hl.href}
                className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
              >
                {hl.label}
              </Link>
              {' '}
            </span>
          ))}
        </div>
      </section>

      {relatedCompact.length > 0 && (
        <section aria-label="Similar colleges">
          <h2 className="mb-3 text-lg font-semibold text-[#0f172a]">Similar Colleges in Odisha</h2>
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
