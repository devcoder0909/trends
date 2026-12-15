import type { CompactCollegeInfo } from '@/components/DirectoryProvider';
import type { CourseTabDefinition, EnrichedRankingCollege } from '@/lib/data/course-rankings';
import type { QuickFactRow } from '@/components/QuickFactsTable';
import { formatConciseFee, formatConcisePlacement } from '@/lib/data/formatters';

function resolveTabKey(slugOrKey: string): string {
  const s = slugOrKey.toLowerCase();
  if (s === 'btech' || s.includes('btech')) return 'btech';
  if (s === 'mtech' || s.includes('mtech')) return 'mtech';
  if (s === 'polytechnic' || s.includes('polytechnic') || s.includes('diploma')) return 'polytechnic';
  if (s === 'bca' || s.includes('bca')) return 'bca';
  if (s === 'mca' || s.includes('mca')) return 'mca';
  if (s === 'mba' || s.includes('mba') || s === 'management') return 'mba';
  if (s === 'bba' || s.includes('bba')) return 'bba';
  if (s === 'mha' || s.includes('mha')) return 'mha';
  if (s === 'bsc' || s.includes('bsc')) return 'bsc';
  if (s === 'msc' || s.includes('msc') || s === 'science') return 'msc';
  if (s === 'engineering' || s.includes('engineering')) return 'engineering';
  return 'all';
}

function resolvePortalCitation(slugOrKey: string, exams: string[]): { value: string; href: string } {
  const s = slugOrKey.toLowerCase();
  const joined = `${s} ${exams.join(' ').toLowerCase()}`;
  if (joined.includes('medical') || joined.includes('mbbs') || joined.includes('neet') || joined.includes('nursing')) {
    return { value: 'mcc.nic.in · ojee.nic.in (NEET-UG 85% Quota)', href: '/odisha-neet-ug-counselling/' };
  }
  if (joined.includes('polytechnic') || joined.includes('diploma')) {
    return { value: 'skill.samsodisha.gov.in (SCTE&VT Odisha)', href: '/top-diploma-colleges-in-odisha/' };
  }
  if (joined.includes('bsc') || joined.includes('msc') || joined.includes('bba') || joined.includes('bca') || joined.includes('degree')) {
    return { value: 'samsodisha.gov.in · ojee.nic.in · scholarship.odisha.gov.in', href: '/sams-odisha-plus-3-admission/' };
  }
  return { value: 'ojee.nic.in · josaa.nic.in · scholarship.odisha.gov.in', href: '/ojee-counselling-odisha/' };
}

export function buildCategoryQuickFactsRows(
  colleges: Array<CompactCollegeInfo | EnrichedRankingCollege>,
  courseRankingsMap: Record<string, CourseTabDefinition>,
  options: {
    slugOrKey: string;
    defaultExams?: string[];
  },
): QuickFactRow[] {
  const tabKey = resolveTabKey(options.slugOrKey);
  const tab = courseRankingsMap[tabKey];

  const govtCount = colleges.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = Math.max(0, colleges.length - govtCount);

  // Fee range strictly from verified entries or college summaries matching this slice
  const slugSet = new Set(colleges.map((c) => c.slug));
  const matchingEntries = tab
    ? Object.entries(tab.entries)
        .filter(([slug]) => slugSet.has(slug))
        .map(([, entry]) => entry)
    : [];

  const sortedFees = matchingEntries
    .filter((e) => typeof e.feeInr === 'number' && e.feeInr > 0)
    .sort((a, b) => (a.feeInr as number) - (b.feeInr as number));

  const cheapestFee = sortedFees[0]?.feeLabel || null;
  const topFee = sortedFees.length > 1 ? sortedFees[sortedFees.length - 1]?.feeLabel : null;
  const fallbackFeeSummary = colleges.find((c) => c.feeSummary)?.feeSummary || null;
  const feeValue =
    cheapestFee && topFee && cheapestFee !== topFee
      ? `${formatConciseFee(cheapestFee) || cheapestFee} to ${formatConciseFee(topFee) || topFee} (Govt vs Private/Deemed)`
      : cheapestFee
        ? `${formatConciseFee(cheapestFee) || cheapestFee} (Verified Benchmark)`
        : fallbackFeeSummary
          ? formatConciseFee(fallbackFeeSummary) || fallbackFeeSummary
          : 'Varies by Government vs Private institution track';

  const seatCounts = colleges
    .map((c) => c.seatSummary)
    .filter((s): s is string => Boolean(s))
    .slice(0, 2);
  const intakeValue =
    seatCounts.length > 0
      ? `${colleges.length} verified colleges (${govtCount} Govt/Public · ${pvtCount} Private) — e.g. ${seatCounts.join('; ')}`
      : `${colleges.length} verified colleges (${govtCount} Govt/Public · ${pvtCount} Private/Deemed)`;

  const topExams =
    options.defaultExams && options.defaultExams.length > 0
      ? options.defaultExams.slice(0, 6)
      : tab?.topExams?.length
        ? tab.topExams.slice(0, 6)
        : Array.from(new Set(colleges.flatMap((c) => c.exams))).slice(0, 6);

  const nirfLeaders = colleges
    .filter((c) => Boolean(c.nirfSummary))
    .slice(0, 3)
    .map((c) => `${c.shortName} (${c.nirfSummary})`)
    .join(', ');

  const sortedPkgs = matchingEntries
    .filter((e) => typeof e.avgPkgInr === 'number' && e.avgPkgInr > 0)
    .sort((a, b) => (b.avgPkgInr as number) - (a.avgPkgInr as number));
  const bestAvg = sortedPkgs[0]?.avgPkgLabel || null;
  const highestPkg = matchingEntries
    .filter((e) => typeof e.highPkgInr === 'number' && e.highPkgInr > 0)
    .sort((a, b) => (b.highPkgInr as number) - (a.highPkgInr as number))[0]?.highPkgLabel;
  const fallbackPkg = colleges.find((c) => c.placementSummary)?.placementSummary || null;

  const packageValue = bestAvg
    ? `${bestAvg} Top Avg${highestPkg ? ` · up to ${highestPkg} Highest` : ''}`
    : fallbackPkg
      ? formatConcisePlacement(fallbackPkg) || fallbackPkg
      : 'Published per annual institutional NIRF / placement report';

  const portal = resolvePortalCitation(options.slugOrKey, topExams);

  return [
    { label: 'Total Fees', value: feeValue },
    { label: 'Seat Intake', value: intakeValue },
    { label: 'Entrance Exams', value: topExams.join(', ') || 'State & institutional merit counselling' },
    { label: 'NIRF 2025 Rank', value: nirfLeaders || 'Includes state statutory & NAAC-accredited institutions' },
    { label: 'Median Package', value: packageValue },
    { label: 'Official Website', value: portal.value, href: portal.href, isExternal: false },
  ];
}
