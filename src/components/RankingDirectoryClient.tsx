'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDirectory } from './DirectoryProvider';
import { CollegeDetailsModal } from './CollegeDetailsModal';
import { CollegeLogo } from './CollegeLogo';
import { CourseNavChips } from './CourseNavChips';
import {
  ArrowRightIcon,
  AwardIcon,
  ChevronRightIcon,
  FilterIcon,
  MapPinIcon,
  ScaleIcon,
  SearchIcon,
  ShieldCheckIcon,
  XIcon,
} from './Icons';
import type { ComputedCourseNavItem } from '@/lib/data/course-nav';
import type {
  CourseRankEntry,
  CourseTabDefinition,
  EnrichedRankingCollege,
} from '@/lib/data/course-rankings';

interface RankingDirectoryClientProps {
  colleges: EnrichedRankingCollege[];
  courseTabs: CourseTabDefinition[];
  courseNavItems?: ComputedCourseNavItem[];
  initialCourseKey?: string;
  initialOwnership?: 'All' | 'Government' | 'Private';
  initialSortBy?: 'merit' | 'lowest_fee' | 'highest_avg' | 'highest_pkg';
  lockCity?: string;
  geographyLabel: string;
  currentYear: number;
  academicSession: string;
  lastUpdatedDisplay: string;
  defaultHeader?: boolean;
  pageH1?: string;
  siloBreadcrumbs?: Array<{ name: string; href: string }>;
}

type SortKey = 'merit' | 'lowest_fee' | 'highest_avg' | 'highest_pkg';
type SummaryTab = 'top_ranked' | 'highest_placement' | 'cheapest_fees';
type FeeBandKey = '' | 'under_50k' | '50k_2l' | '2l_5l' | '5l_10l' | '10l_plus';

const FEE_BANDS: Array<{ key: FeeBandKey; label: string }> = [
  { key: '', label: 'All Fee Bands' },
  { key: 'under_50k', label: 'Under ₹50K' },
  { key: '50k_2l', label: '₹50K – ₹2L' },
  { key: '2l_5l', label: '₹2L – ₹5L' },
  { key: '5l_10l', label: '₹5L – ₹10L' },
  { key: '10l_plus', label: '₹10L+' },
];

const NAAC_OPTIONS = ['A++', 'A+', 'A', 'B++'];
const EXAM_OPTIONS = ['JEE Main', 'OJEE', 'GATE', 'CAT/CMAT', 'KIITEE', 'SAAT', 'CPET', 'NEET', 'Merit/+2'];

function formatInrShort(val: number | null): string {
  if (val === null || Number.isNaN(val)) return '—';
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(2)}K`;
  return `₹${val.toLocaleString('en-IN')}`;
}

function matchesCourseTab(college: EnrichedRankingCollege, tab: CourseTabDefinition): boolean {
  if (tab.slugKey === 'all') return true;
  if (tab.entries[college.slug]) return true;
  const key = tab.slugKey;
  const streams = college.streams;
  const degs = college.courses.map((c) => c.toLowerCase());
  const offered = college.offeredCourses.map((o) => o.course.toLowerCase());
  const hay = [...degs, ...offered].join(' | ');

  if (key === 'engineering') return streams.includes('engineering') || hay.includes('b.tech') || hay.includes('btech');
  if (key === 'btech') return streams.includes('btech') || hay.includes('b.tech') || hay.includes('btech');
  if (key === 'mtech') return hay.includes('m.tech') || hay.includes('mtech');
  if (key === 'polytechnic') return streams.includes('diploma') || hay.includes('diploma') || hay.includes('polytechnic');
  if (key === 'bca') return streams.includes('bca') || hay.includes('bca');
  if (key === 'mca') return streams.includes('mca') || hay.includes('mca');
  if (key === 'mba') return streams.includes('mba') || hay.includes('mba') || hay.includes('pgdm');
  if (key === 'bba') return streams.includes('bba') || hay.includes('bba');
  if (key === 'mha') return streams.includes('mha') || hay.includes('mha') || hay.includes('hospital administration');
  if (key === 'bsc') return streams.includes('bsc') || hay.includes('b.sc');
  if (key === 'msc') return hay.includes('m.sc') || hay.includes('msc');
  return false;
}

function matchesExamFilter(exams: string[], selectedExam: string): boolean {
  if (!selectedExam) return true;
  const joined = exams.join(' ').toUpperCase();
  if (selectedExam === 'CAT/CMAT') return /CAT|CMAT|XAT|MAT|XGMT/.test(joined);
  if (selectedExam === 'Merit/+2') return /SAMS|MERIT|\+2|NCET|RIE/.test(joined);
  if (selectedExam === 'JEE Main') return /JEE/.test(joined);
  return joined.includes(selectedExam.toUpperCase());
}

function matchesFeeBand(feeInr: number | null, band: FeeBandKey): boolean {
  if (!band) return true;
  if (feeInr === null) return false;
  if (band === 'under_50k') return feeInr < 50000;
  if (band === '50k_2l') return feeInr >= 50000 && feeInr <= 200000;
  if (band === '2l_5l') return feeInr > 200000 && feeInr <= 500000;
  if (band === '5l_10l') return feeInr > 500000 && feeInr <= 1000000;
  if (band === '10l_plus') return feeInr > 1000000;
  return true;
}

interface RankedItem {
  college: EnrichedRankingCollege;
  entry: CourseRankEntry | null;
  feeInr: number | null;
  feeLabel: string;
  courseLabel: string;
  avgPkgInr: number | null;
  avgPkgLabel: string;
  highPkgInr: number | null;
  highPkgLabel: string;
  placementPct: number | null;
  roiPercent: number | null;
  exams: string[];
  cutoffNote: string | null;
  meritOrder: number;
}

export function RankingDirectoryClient({
  colleges,
  courseTabs,
  courseNavItems,
  initialCourseKey = 'all',
  initialOwnership = 'All',
  initialSortBy = 'merit',
  lockCity,
  geographyLabel,
  currentYear,
  academicSession,
  lastUpdatedDisplay,
  defaultHeader = true,
  pageH1,
  siloBreadcrumbs,
}: RankingDirectoryClientProps) {
  const { compareSlugs, toggleCompare } = useDirectory();

  const [activeCourseKey, setActiveCourseKey] = useState(
    courseTabs.some((t) => t.slugKey === initialCourseKey) ? initialCourseKey : 'all',
  );
  const [sortBy, setSortBy] = useState<SortKey>(initialSortBy);
  const [summaryTab, setSummaryTab] = useState<SummaryTab>('top_ranked');
  const [query, setQuery] = useState('');
  const [ownership, setOwnership] = useState<'All' | 'Government' | 'Private'>(initialOwnership);
  const [city, setCity] = useState(lockCity || '');
  const [feeBand, setFeeBand] = useState<FeeBandKey>('');
  const [naacGrade, setNaacGrade] = useState('');
  const [examFilter, setExamFilter] = useState('');
  const [visibleCount, setVisibleCount] = useState(18);
  const [modalCollege, setModalCollege] = useState<EnrichedRankingCollege | null>(null);

  const activeTab = useMemo(
    () => courseTabs.find((t) => t.slugKey === activeCourseKey) || courseTabs[0],
    [courseTabs, activeCourseKey],
  );

  // Strict city scoping BEFORE computing course counts (guarantees city isolation)
  const cityScopedColleges = useMemo(() => {
    const activeCity = lockCity || city;
    if (!activeCity) return colleges;
    return colleges.filter((c) => c.cityName.toLowerCase() === activeCity.toLowerCase());
  }, [colleges, lockCity, city]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of courseTabs) {
      counts[t.slugKey] = cityScopedColleges.filter((c) => matchesCourseTab(c, t)).length;
    }
    return counts;
  }, [courseTabs, cityScopedColleges]);

  const cities = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.cityName))).sort(),
    [colleges],
  );

  // Build normalized items for the active course tab
  const courseBaseItems = useMemo<RankedItem[]>(() => {
    return cityScopedColleges
      .filter((c) => matchesCourseTab(c, activeTab))
      .map((college) => {
        const entry = activeTab.entries[college.slug] || null;
        const isGovt = college.ownership === 'Government' || college.ownership === 'Government-Aided';
        const feeInr = entry?.feeInr ?? (activeTab.slugKey === 'all' ? college.primaryFeeInr : null);
        const feeLabel =
          entry?.feeLabel ||
          (activeTab.slugKey === 'all' ? college.feeSummary : null) ||
          '—';
        const avgPkgInr = entry?.avgPkgInr ?? college.primaryAvgInr;
        const avgPkgLabel = entry?.avgPkgLabel || '—';
        const highPkgInr = entry?.highPkgInr ?? college.primaryHighInr;
        const highPkgLabel = entry?.highPkgLabel || '—';
        const exams = entry?.exams || college.exams;
        const roiPercent =
          entry?.roiPercent ??
          (avgPkgInr && feeInr ? Number(((avgPkgInr / feeInr) * 100).toFixed(2)) : null);

        const meritOrder = entry
          ? entry.meritRank
          : (college.nirfRankNum ? 50 + college.nirfRankNum : isGovt ? 200 : 400);

        return {
          college,
          entry,
          feeInr,
          feeLabel,
          courseLabel: entry?.courseLabel || activeTab.courseTitle,
          avgPkgInr,
          avgPkgLabel,
          highPkgInr,
          highPkgLabel,
          placementPct: entry?.placementPct ?? null,
          roiPercent,
          exams,
          cutoffNote: entry?.cutoffNote || college.cutoffSnapshot,
          meritOrder,
        };
      });
  }, [cityScopedColleges, activeTab]);

  // Live facet counts for Shiksha-beating sidebar transparency
  const facetCounts = useMemo(() => {
    const govt = courseBaseItems.filter(
      (i) => i.college.ownership === 'Government' || i.college.ownership === 'Government-Aided',
    ).length;
    const pvt = courseBaseItems.filter((i) => i.college.ownership === 'Private').length;
    const feeCounts: Record<FeeBandKey, number> = {
      '': courseBaseItems.length,
      under_50k: courseBaseItems.filter((i) => matchesFeeBand(i.feeInr, 'under_50k')).length,
      '50k_2l': courseBaseItems.filter((i) => matchesFeeBand(i.feeInr, '50k_2l')).length,
      '2l_5l': courseBaseItems.filter((i) => matchesFeeBand(i.feeInr, '2l_5l')).length,
      '5l_10l': courseBaseItems.filter((i) => matchesFeeBand(i.feeInr, '5l_10l')).length,
      '10l_plus': courseBaseItems.filter((i) => matchesFeeBand(i.feeInr, '10l_plus')).length,
    };
    const naacCounts: Record<string, number> = {};
    for (const g of NAAC_OPTIONS) {
      naacCounts[g] = courseBaseItems.filter(
        (i) => i.college.naacGrade === `Grade ${g}` || i.college.naacGrade === g,
      ).length;
    }
    return { total: courseBaseItems.length, govt, pvt, feeCounts, naacCounts };
  }, [courseBaseItems]);

  // Apply left sidebar faceted filters + sorting
  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = courseBaseItems.filter((item) => {
      const c = item.college;
      if (ownership === 'Government' && c.ownership !== 'Government' && c.ownership !== 'Government-Aided') {
        return false;
      }
      if (ownership === 'Private' && c.ownership !== 'Private') return false;
      if (!matchesFeeBand(item.feeInr, feeBand)) return false;
      if (naacGrade && c.naacGrade !== `Grade ${naacGrade}` && c.naacGrade !== naacGrade) return false;
      if (!matchesExamFilter(item.exams, examFilter)) return false;
      if (q) {
        const hay = `${c.name} ${c.shortName} ${c.cityName} ${c.ownershipDisplay} ${item.courseLabel} ${item.exams.join(' ')} ${c.offeredCourses.map((o) => o.course).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'lowest_fee') {
        if (a.feeInr === null && b.feeInr === null) return a.meritOrder - b.meritOrder;
        if (a.feeInr === null) return 1;
        if (b.feeInr === null) return -1;
        return a.feeInr - b.feeInr;
      }
      if (sortBy === 'highest_avg') {
        const av = a.avgPkgInr ?? -1;
        const bv = b.avgPkgInr ?? -1;
        if (bv !== av) return bv - av;
        return a.meritOrder - b.meritOrder;
      }
      if (sortBy === 'highest_pkg') {
        const ah = a.highPkgInr ?? -1;
        const bh = b.highPkgInr ?? -1;
        if (bh !== ah) return bh - ah;
        return a.meritOrder - b.meritOrder;
      }
      return a.meritOrder - b.meritOrder || a.college.name.localeCompare(b.college.name);
    });

    return sorted;
  }, [courseBaseItems, query, ownership, feeBand, naacGrade, examFilter, sortBy]);

  // Dynamic Key Highlights KPI calculations
  const kpi = useMemo(() => {
    const base = filteredAndSorted.length > 0 ? filteredAndSorted : courseBaseItems;
    const govtCount = base.filter(
      (i) => i.college.ownership === 'Government' || i.college.ownership === 'Government-Aided',
    ).length;
    const pvtCount = base.filter((i) => i.college.ownership === 'Private').length;

    const fees = base.map((i) => i.feeInr).filter((f): f is number => f !== null && f > 0);
    const minFee = fees.length ? Math.min(...fees) : null;
    const maxFee = fees.length ? Math.max(...fees) : null;

    const avgs = base.map((i) => i.avgPkgInr).filter((v): v is number => v !== null && v > 0);
    const highs = base.map((i) => i.highPkgInr).filter((v): v is number => v !== null && v > 0);
    const minAvg = avgs.length ? Math.min(...avgs) : null;
    const maxAvg = avgs.length ? Math.max(...avgs) : null;
    const maxHigh = highs.length ? Math.max(...highs) : null;

    const bestRoiItem = base
      .filter((i) => i.roiPercent !== null)
      .sort((a, b) => (b.roiPercent || 0) - (a.roiPercent || 0))[0] || null;

    const cheapestGovtItem = base
      .filter(
        (i) =>
          (i.college.ownership === 'Government' || i.college.ownership === 'Government-Aided') &&
          i.feeInr !== null,
      )
      .sort((a, b) => (a.feeInr || 0) - (b.feeInr || 0))[0] || null;

    return {
      total: base.length,
      govtCount,
      pvtCount,
      feeRange: minFee !== null && maxFee !== null ? `${formatInrShort(minFee)} – ${formatInrShort(maxFee)}` : 'Institutional portals',
      pkgRange:
        minAvg !== null && maxAvg !== null
          ? `${formatInrShort(minAvg)}–${formatInrShort(maxAvg)} avg${maxHigh ? ` · Up to ${formatInrShort(maxHigh)}` : ''}`
          : maxHigh
            ? `Up to ${formatInrShort(maxHigh)} highest`
            : 'Institutional reports',
      bestRoiLabel: bestRoiItem
        ? `${bestRoiItem.college.shortName} (${bestRoiItem.roiPercent}% ROI)`
        : cheapestGovtItem
          ? `${cheapestGovtItem.college.shortName} (${cheapestGovtItem.feeLabel})`
          : 'Govt Subsidized',
      cheapestGovtItem,
      bestRoiItem,
    };
  }, [filteredAndSorted, courseBaseItems]);

  // Quick-Scan Above-Feed Summary Table Top 10 rows
  const summaryRows = useMemo(() => {
    const base = [...filteredAndSorted];
    if (summaryTab === 'highest_placement') {
      base.sort((a, b) => (b.avgPkgInr ?? b.highPkgInr ?? -1) - (a.avgPkgInr ?? a.highPkgInr ?? -1));
    } else if (summaryTab === 'cheapest_fees') {
      base.sort((a, b) => (a.feeInr ?? Number.MAX_SAFE_INTEGER) - (b.feeInr ?? Number.MAX_SAFE_INTEGER));
    } else {
      base.sort((a, b) => a.meritOrder - b.meritOrder);
    }
    return base.slice(0, 10);
  }, [filteredAndSorted, summaryTab]);

  const activeFilters = useMemo(() => {
    const chips: Array<{ key: string; label: string; clear: () => void }> = [];
    if (ownership !== 'All') chips.push({ key: 'own', label: ownership, clear: () => setOwnership('All') });
    if (!lockCity && city) chips.push({ key: 'city', label: city, clear: () => setCity('') });
    if (feeBand) {
      const fbLabel = FEE_BANDS.find((f) => f.key === feeBand)?.label || feeBand;
      chips.push({ key: 'fee', label: fbLabel, clear: () => setFeeBand('') });
    }
    if (naacGrade) chips.push({ key: 'naac', label: `NAAC ${naacGrade}`, clear: () => setNaacGrade('') });
    if (examFilter) chips.push({ key: 'exam', label: examFilter, clear: () => setExamFilter('') });
    if (query.trim()) chips.push({ key: 'q', label: `"${query.trim()}"`, clear: () => setQuery('') });
    return chips;
  }, [ownership, lockCity, city, feeBand, naacGrade, examFilter, query]);

  const resetAll = () => {
    setQuery('');
    setOwnership('All');
    if (!lockCity) setCity('');
    setFeeBand('');
    setNaacGrade('');
    setExamFilter('');
    setSortBy('merit');
    setVisibleCount(18);
  };

  const visibleItems = useMemo(() => filteredAndSorted.slice(0, visibleCount), [filteredAndSorted, visibleCount]);
  const overflowItems = useMemo(() => filteredAndSorted.slice(visibleCount), [filteredAndSorted, visibleCount]);

  const courseDisplayLabel = activeTab.slugKey === 'all' ? geographyLabel : `${activeTab.tabLabel}`;
  const headlinePrefix =
    activeTab.slugKey === 'all'
      ? `Top Colleges in ${geographyLabel} ${currentYear}`
      : `Top ${activeTab.courseTitle} Colleges in ${geographyLabel} ${currentYear}`;

  const effectiveH1 =
    pageH1 && activeCourseKey === initialCourseKey
      ? pageH1
      : `${headlinePrefix}: Fees, Placements, Rankings & Cutoff`;

  return (
    <div className="space-y-4">
      {defaultHeader && (
        <section className="card-editorial p-4 sm:p-5">
          <nav aria-label="Dynamic Breadcrumb" className="chip-scroll mb-2 text-xs text-[#475569]">
            {siloBreadcrumbs && siloBreadcrumbs.length >= 2 && activeCourseKey === initialCourseKey ? (
              siloBreadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.href}>
                  {idx > 0 && <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />}
                  {idx === siloBreadcrumbs.length - 1 ? (
                    <span className="shrink-0 font-semibold text-[#0f172a]">{crumb.name}</span>
                  ) : (
                    <Link prefetch={false} href={crumb.href} className="shrink-0 font-medium text-[#c2410c] hover:underline">
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              ))
            ) : (
              <>
                <Link prefetch={false} href="/" className="shrink-0 font-medium text-[#c2410c] hover:underline">
                  Home
                </Link>
                <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                <span className="shrink-0">{geographyLabel}</span>
                <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" />
                <span className="shrink-0 font-semibold text-[#0f172a]">{courseDisplayLabel}</span>
              </>
            )}
          </nav>

          <div className="chip-scroll mb-2.5 text-xs font-semibold">
            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              <span>Verified Data · Updated <span className="num-mono">{lastUpdatedDisplay}</span></span>
            </span>
            <span className="shrink-0 rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
              Session <span className="num-mono">{academicSession}</span>
            </span>
          </div>

          <h1 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a] sm:text-[28px] sm:leading-[1.2]">
            {effectiveH1}
          </h1>
          <p className="mt-1.5 max-w-4xl text-xs leading-relaxed text-[#475569] sm:text-sm">
            Compare verified {activeTab.slugKey === 'all' ? 'colleges' : activeTab.courseTitle} in {geographyLabel} ranked transparently
            by NIRF, entrance cutoffs, and ROI.
          </p>
        </section>
      )}

      {/* Universal Dynamic Course & Stream URL Navigation */}
      {courseNavItems && courseNavItems.length > 0 ? (
        <CourseNavChips items={courseNavItems} ariaLabel="Browse by stream or course" />
      ) : (
        <section aria-label="Course Switcher Tabs" className="card-editorial px-3 py-2.5">
          <div className="chip-scroll">
            {courseTabs.map((tab) => {
              const isActive = tab.slugKey === activeTab.slugKey;
              const count = tabCounts[tab.slugKey] ?? 0;
              const labelText = tab.slugKey === 'all' ? `All ${geographyLabel}` : tab.tabLabel;
              return (
                <button
                  key={tab.slugKey}
                  type="button"
                  onClick={() => setActiveCourseKey(tab.slugKey)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#c2410c] text-white shadow-xs'
                      : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:bg-[#fff9f7] hover:text-[#c2410c]'
                  }`}
                >
                  <span>{labelText}</span>
                  <span
                    className={`num-mono rounded-full px-1.5 py-0.2 text-[10px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#f1f5f9] text-[#475569]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Key Highlights KPI Strip */}
      <section aria-label="Key Highlights KPI Strip" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        <div className="card-editorial p-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2px] text-[#64748b]">Total Colleges Found</div>
          <div className="num-mono mt-1 text-lg font-semibold text-[#0f172a]">{kpi.total} Verified</div>
          <div className="mt-0.5 text-xs text-[#475569]">
            Govt: <span className="num-mono font-semibold text-[#0f172a]">{kpi.govtCount}</span> · Private:{' '}
            <span className="num-mono font-semibold text-[#0f172a]">{kpi.pvtCount}</span>
          </div>
        </div>

        <div className="card-editorial p-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2px] text-[#64748b]">Course Fee Range</div>
          <div className="num-mono mt-1 text-sm font-semibold text-[#0f172a]">{kpi.feeRange}</div>
          <div className="mt-0.5 text-xs text-[#475569]">Cheapest Govt to Private</div>
        </div>

        <div className="card-editorial p-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2px] text-[#64748b]">Avg &amp; Highest Package</div>
          <div className="num-mono mt-1 text-xs font-semibold text-[#0f172a]">{kpi.pkgRange}</div>
          <div className="mt-0.5 text-xs text-[#475569]">Reported campus outcomes</div>
        </div>

        <div className="card-editorial p-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2px] text-[#64748b]">Top Entrance Exams</div>
          <div className="mt-1 text-xs font-semibold leading-snug text-[#0f172a]">
            {activeTab.topExams.slice(0, 4).join(', ')}
          </div>
          <div className="mt-0.5 text-xs text-[#475569]">Counseling &amp; merit routes</div>
        </div>

        <div className="card-editorial col-span-2 bg-[#f8fafc] p-3 sm:col-span-1">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2px] text-[#64748b]">Best ROI / Govt Value</div>
          <div className="num-mono mt-1 text-sm font-semibold text-[#15803d]">{kpi.bestRoiLabel}</div>
          <div className="mt-0.5 text-xs text-[#475569]">Avg Package ÷ Total Fee</div>
        </div>
      </section>

      {/* Jump-Link TOC Bar (Horizontal Scroll) */}
      <nav aria-label="Quick section jump links" className="card-editorial chip-scroll px-3 py-2 text-xs font-semibold">
        <span className="shrink-0 text-[#64748b]">Jump to:</span>
        <a href="#ranked-list" className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 text-[#1e293b] transition hover:bg-[#fff3ee] hover:text-[#c2410c]">
          Ranked List
        </a>
        <a href="#comparison-summary" className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 text-[#1e293b] transition hover:bg-[#fff3ee] hover:text-[#c2410c]">
          Top 10 Comparison Table
        </a>
        <a href="#cheapest-roi" className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 text-[#1e293b] transition hover:bg-[#fff3ee] hover:text-[#c2410c]">
          Cheapest &amp; Best ROI
        </a>
        <a href="#entrance-cutoffs" className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 text-[#1e293b] transition hover:bg-[#fff3ee] hover:text-[#c2410c]">
          Entrance Cutoffs
        </a>
        <a href="#faqs" className="shrink-0 rounded-full bg-[#f1f5f9] px-3 py-1 text-[#1e293b] transition hover:bg-[#fff3ee] hover:text-[#c2410c]">
          FAQs
        </a>
      </nav>

      {/* Above-Feed Toggleable Summary Comparison Table */}
      <section id="comparison-summary" aria-label="Top 10 Quick Summary Table" className="card-editorial overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#e2e8f0] px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-base">
              Quick Comparison: Top <span className="num-mono">{Math.min(10, summaryRows.length)}</span>{' '}
              {activeTab.slugKey === 'all' ? 'Colleges' : `${activeTab.courseTitle} Colleges`} in {geographyLabel}
            </h2>
            <p className="text-xs text-[#64748b]">
              Toggle summary ranking modes before exploring the full filterable directory below.
            </p>
          </div>
          <div className="chip-scroll">
            {(
              [
                ['top_ranked', 'Top Ranked'],
                ['highest_placement', 'Highest Placement'],
                ['cheapest_fees', 'Cheapest Fees'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSummaryTab(key)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  summaryTab === key
                    ? 'bg-[#c2410c] text-white'
                    : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Quick Comparison Cards (< md) */}
        <div className="space-y-2 p-3 md:hidden">
          {summaryRows.map((item, idx) => {
            const isGovt =
              item.college.ownership === 'Government' ||
              item.college.ownership === 'Government-Aided';
            return (
              <Link
                key={`ms-${item.college.slug}`}
                prefetch={false}
                href={`/colleges/${item.college.slug}/`}
                className="block rounded-xl border border-[#efeae3] bg-[#fffefb] p-3 transition active:bg-[#f8f4f0]"
              >
                <div className="flex items-start gap-2.5">
                  <CollegeLogo
                    name={item.college.name}
                    shortName={item.college.shortName}
                    logoUrl={item.college.logoUrl}
                    ownership={item.college.ownership}
                    size="xs"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-semibold">
                      <span className="num-mono rounded-full bg-[#201515] px-2 py-0.5 text-white">#{idx + 1}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 ${
                          isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f8f4f0] text-[#2f2a26]'
                        }`}
                      >
                        {item.college.ownershipDisplay}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-[13px] font-semibold text-[#201515]">
                      {item.college.shortName}
                      {!lockCity && <span className="ml-1 font-normal text-[#605d52]">({item.college.cityName})</span>}
                    </div>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg bg-[#f8f4f0]/70 px-2.5 py-1.5 text-[11px]">
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#605d52]">Fee</div>
                    <div className="num-mono truncate font-semibold text-[#201515]">{item.feeLabel}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#605d52]">Package</div>
                    <div className="num-mono truncate font-semibold text-[#15803d]">
                      {item.avgPkgLabel !== '—' ? item.avgPkgLabel : '—'}
                    </div>
                  </div>
                  <div className="min-w-0 text-right">
                    <div className="text-[10px] text-[#605d52]">Rank</div>
                    <div className="num-mono truncate font-medium text-[#2f2a26]">
                      {item.college.nirfSummary || (item.college.naacGrade ? `NAAC ${item.college.naacGrade}` : '—')}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Desktop Quick Comparison Table (>= md) */}
        <div className="table-shell hidden border-0 rounded-none md:block">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-12 text-center">#</th>
                <th className="w-[30%]">College</th>
                <th className="w-[16%]">Ownership</th>
                <th className="w-[18%]">Course / Fee</th>
                <th className="w-[18%]">Avg / High Package</th>
                <th className="w-[18%] text-right">NIRF / NAAC</th>
              </tr>
            </thead>
            <tbody>
              {summaryRows.map((item, idx) => {
                const isGovt =
                  item.college.ownership === 'Government' ||
                  item.college.ownership === 'Government-Aided';
                return (
                  <tr key={item.college.slug}>
                    <td className="num-mono text-center font-semibold text-[#c2410c]">#{idx + 1}</td>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <CollegeLogo
                          name={item.college.name}
                          shortName={item.college.shortName}
                          logoUrl={item.college.logoUrl}
                          ownership={item.college.ownership}
                          size="xs"
                        />
                        <div className="min-w-0">
                          <Link prefetch={false} href={`/colleges/${item.college.slug}/`} className="font-semibold text-[#201515] hover:text-[#c2410c] hover:underline">
                            {item.college.shortName}
                          </Link>
                          {!lockCity && <span className="ml-1.5 text-xs text-[#605d52]">({item.college.cityName})</span>}
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f8f4f0] text-[#2f2a26]'
                        }`}
                      >
                        {item.college.ownershipDisplay}
                      </span>
                    </td>
                    <td className="num-mono whitespace-nowrap font-semibold text-[#201515]">
                      {item.feeLabel} <span className="text-xs font-normal text-[#605d52]">({item.courseLabel})</span>
                    </td>
                    <td className="num-mono whitespace-nowrap text-[#201515]">
                      {item.avgPkgLabel !== '—' ? item.avgPkgLabel : '—'}
                      {item.highPkgLabel !== '—' ? <span className="font-semibold text-[#15803d]"> · {item.highPkgLabel}</span> : ''}
                    </td>
                    <td className="num-mono whitespace-nowrap text-right text-xs text-[#605d52]">
                      {[item.college.nirfSummary, item.college.naacGrade ? `NAAC ${item.college.naacGrade}` : null]
                        .filter(Boolean)
                        .join(' · ') || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Main 2-Column Layout: Sticky Left Sidebar + Ranked College Directory */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sticky Faceted Sidebar with Live Counts */}
        <aside aria-label="Faceted College Filters" className="lg:col-span-3">
          <div className="card-editorial sticky top-28 space-y-4 p-5">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h2 className="num-mono inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3px] text-[#0f172a]">
                <FilterIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                <span>FILTERS ({facetCounts.total})</span>
              </h2>
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-semibold text-[#c2410c] hover:underline"
              >
                Reset All
              </button>
            </div>

            <div>
              <label htmlFor="rank-search" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Search within ranking
              </label>
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94a3b8]" />
                <input
                  id="rank-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. OUTR, KIIT, XIMB..."
                  className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-8 pr-3 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#ff5522] focus:outline-none"
                />
              </div>
            </div>

            {lockCity ? (
              <div className="rounded-lg border border-[#e2e8f0] bg-[#f0fdf4] p-3 text-xs text-[#0f172a]">
                <strong className="font-semibold text-[#15803d]">City Verified:</strong> {lockCity} only (other districts excluded).
              </div>
            ) : (
              <div>
                <label htmlFor="rank-city" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                  Location / City
                </label>
                <select
                  id="rank-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
                >
                  <option value="">All Odisha Cities</option>
                  {cities.map((ct) => (
                    <option key={ct} value={ct}>
                      {ct}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <div className="mb-2 text-xs font-semibold text-[#475569]">Ownership</div>
              <div className="space-y-2 text-xs">
                {(
                  [
                    ['All', `All (${facetCounts.total})`],
                    ['Government', `Govt / INI / Auton. (${facetCounts.govt})`],
                    ['Private', `Private / Deemed (${facetCounts.pvt})`],
                  ] as const
                ).map(([val, label]) => (
                  <label key={val} className="flex cursor-pointer items-center gap-2 text-[#0f172a]">
                    <input
                      type="radio"
                      name="ownership-filter"
                      checked={ownership === val}
                      onChange={() => setOwnership(val)}
                      className="accent-[#ff5522]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="rank-feeband" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Total Fees
              </label>
              <select
                id="rank-feeband"
                value={feeBand}
                onChange={(e) => setFeeBand(e.target.value as FeeBandKey)}
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
              >
                {FEE_BANDS.map((fb) => (
                  <option key={fb.key} value={fb.key}>
                    {fb.label} ({facetCounts.feeCounts[fb.key] ?? 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rank-naac" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                NAAC Grade
              </label>
              <select
                id="rank-naac"
                value={naacGrade}
                onChange={(e) => setNaacGrade(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
              >
                <option value="">All NAAC Grades</option>
                {NAAC_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    NAAC {g} ({facetCounts.naacCounts[g] ?? 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rank-exam" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Entrance Exam
              </label>
              <select
                id="rank-exam"
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a] focus:border-[#ff5522] focus:outline-none sm:h-9"
              >
                <option value="">All Entrance Exams</option>
                {EXAM_OPTIONS.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Main Ranked Feed */}
        <div id="ranked-list" className="space-y-4 lg:col-span-9">
          {/* Quick Pill Strip & Active Filter Chips */}
          <div className="card-editorial space-y-3 p-3.5 sm:p-4">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="text-sm font-medium text-[#201515]">
                Found <span className="num-mono font-semibold text-[#c2410c]">{filteredAndSorted.length}</span> verified{' '}
                {activeTab.slugKey === 'all' ? '' : activeTab.tabLabel} colleges in {geographyLabel}
              </div>

              <div className="flex items-center">
                <label htmlFor="rank-sort" className="sr-only">
                  Sort by
                </label>
                <select
                  id="rank-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="h-10 w-full rounded-lg border border-[#e5dfd5] bg-white px-3 text-xs font-semibold text-[#201515] focus:border-[#ff4f00] focus:outline-none sm:h-9 sm:w-auto"
                >
                  <option value="merit">Merit &amp; NIRF Rank (Recommended)</option>
                  <option value="lowest_fee">Lowest Fees (High ROI)</option>
                  <option value="highest_avg">Highest Average Package</option>
                  <option value="highest_pkg">Highest Package</option>
                </select>
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="chip-scroll border-t border-[#f1f5f9] pt-2 text-xs">
                <span className="shrink-0 text-[#64748b]">Active:</span>
                {activeFilters.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-0.5 font-semibold text-[#c2410c] hover:bg-[#ffe4d9]"
                  >
                    <span>{chip.label}</span>
                    <XIcon className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAll}
                  className="ml-1 shrink-0 font-semibold text-[#c2410c] hover:underline"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {filteredAndSorted.length === 0 ? (
            <div className="card-editorial p-8 text-center text-sm text-[#605d52]">
              No colleges match your selected filters for {activeTab.tabLabel}. Try resetting your filters.
            </div>
          ) : (
            <div className="space-y-3">
              {visibleItems.map((item, idx) => {
                const c = item.college;
                const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
                const isCompared = compareSlugs.includes(c.slug);

                return (
                  <article
                    key={c.slug}
                    className="card-editorial-hover p-3.5 sm:p-4 lg:grid lg:grid-cols-12 lg:items-center lg:gap-4"
                  >
                    {/* Institution Identity */}
                    <div className="flex items-start gap-3 lg:col-span-5">
                      <CollegeLogo
                        name={c.name}
                        shortName={c.shortName}
                        logoUrl={c.logoUrl}
                        ownership={c.ownership}
                        size="md"
                        priority={idx === 0}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10.5px] font-semibold">
                          <span
                            className={`num-mono rounded-full px-2 py-0.5 text-white ${
                              idx < 3 ? 'bg-[#ff4f00]' : 'bg-[#201515]'
                            }`}
                          >
                            #{idx + 1}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 ${
                              isGovt ? 'border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]' : 'bg-[#f8f4f0] text-[#2f2a26]'
                            }`}
                          >
                            {c.ownershipDisplay}
                          </span>
                          {c.naacGrade && (
                            <span className="num-mono inline-flex items-center gap-1 rounded-full bg-[#f0fdf4] px-2 py-0.5 text-[#15803d]">
                              <AwardIcon className="h-3 w-3" />
                              <span>NAAC {c.naacGrade}</span>
                            </span>
                          )}
                          {c.nirfSummary && (
                            <span className="num-mono rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2 py-0.5 text-[#c2410c]">
                              {c.nirfSummary}
                            </span>
                          )}
                        </div>

                        <h3 className="text-[14.5px] font-semibold leading-snug tracking-[-0.1px] text-[#201515] sm:text-[15.5px]">
                          <Link prefetch={false} href={`/colleges/${c.slug}/`} className="hover:text-[#c2410c] hover:underline">
                            {c.name}
                          </Link>
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-[#605d52]">
                          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#939084]" />
                          <span className="truncate">{c.cityName}, Odisha · {c.institutionType}</span>
                        </p>

                        {c.isFlagship && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#c2410c]">
                            <Link prefetch={false} href={`/colleges/${c.slug}/courses/`} className="hover:underline">Courses</Link>
                            <span className="text-[#c5c0b1]">·</span>
                            <Link prefetch={false} href={`/colleges/${c.slug}/fees/`} className="hover:underline">Fees</Link>
                            <span className="text-[#c5c0b1]">·</span>
                            <Link prefetch={false} href={`/colleges/${c.slug}/placements/`} className="hover:underline">Placements</Link>
                            <span className="text-[#c5c0b1]">·</span>
                            <Link prefetch={false} href={`/colleges/${c.slug}/cutoff/`} className="hover:underline">Cutoff</Link>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Metrics Comparison Grid */}
                    <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-[#efeae3] bg-[#f8f4f0]/65 p-2.5 text-xs sm:grid-cols-3 lg:col-span-5 lg:mt-0 lg:border-0 lg:bg-transparent lg:p-0">
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#605d52]">Course Fee</div>
                        <div className="num-mono mt-0.5 truncate text-[13px] font-semibold text-[#201515]">{item.feeLabel}</div>
                        <div className="truncate text-[11px] text-[#605d52]">{item.courseLabel}</div>
                        {item.feeInr !== null && item.feeInr > 0 && (
                          <Link
                            prefetch={false}
                            href="/ossp-odisha-scholarship-portal/"
                            className="mt-0.5 hidden truncate text-[10.5px] font-semibold text-[#c2410c] hover:underline sm:inline-block"
                          >
                            OSSP / TFW Net Fee
                          </Link>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#605d52]">Placements</div>
                        <div className="num-mono mt-0.5 truncate text-[13px] font-semibold text-[#15803d]">
                          {item.avgPkgLabel !== '—'
                            ? /stipend/i.test(item.avgPkgLabel)
                              ? item.avgPkgLabel
                              : `${item.avgPkgLabel} Avg`
                            : '—'}
                        </div>
                        <div className="num-mono truncate text-[11px] text-[#605d52]">
                          {item.highPkgLabel !== '—'
                            ? (/bond|stipend/i.test(item.highPkgLabel) ? item.highPkgLabel : `High ${item.highPkgLabel}`)
                            : 'Verified profile'}
                        </div>
                        {item.roiPercent !== null && item.roiPercent >= 70 && (
                          <span className="num-mono mt-0.5 inline-block rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803d]">
                            {item.roiPercent}% ROI
                          </span>
                        )}
                      </div>

                      <div className="col-span-2 min-w-0 border-t border-[#efeae3] pt-2 sm:col-span-1 sm:border-t-0 sm:pt-0">
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#605d52]">Admissions</div>
                        <div className="mt-0.5 truncate text-xs font-semibold text-[#201515]">
                          {item.exams.slice(0, 2).join(', ') || 'Merit'}
                        </div>
                        <div className="truncate text-[11px] text-[#605d52]">
                          {item.cutoffNote || (activeTab.slugKey === 'all' ? c.seatSummary : null) || 'Counseling / Merit'}
                        </div>
                      </div>
                    </div>

                    {/* Action Cluster */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#efeae3] pt-3 lg:col-span-2 lg:mt-0 lg:flex-col lg:items-stretch lg:border-t-0 lg:pt-0">
                      <Link
                        prefetch={false}
                        href={`/colleges/${c.slug}/`}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[#ff4f00] px-3.5 text-xs font-semibold text-white transition hover:bg-[#d94300] sm:flex-initial lg:h-9 lg:w-full"
                      >
                        <span>View College</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>

                      <div className="flex items-center gap-1.5 lg:justify-between">
                        <button
                          type="button"
                          onClick={() => toggleCompare(c.slug)}
                          aria-pressed={isCompared}
                          className={`inline-flex h-10 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2.5 text-xs font-semibold transition lg:h-8 lg:flex-1 lg:text-[11px] ${
                            isCompared
                              ? 'bg-[#201515] text-white'
                              : 'border border-[#e5dfd5] bg-white text-[#201515] hover:border-[#201515] hover:bg-[#f8f4f0]'
                          }`}
                        >
                          <ScaleIcon className="h-3.5 w-3.5" />
                          <span>{isCompared ? 'Added' : 'Compare'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setModalCollege(c)}
                          className="inline-flex h-10 items-center justify-center rounded-xl border border-[#e5dfd5] bg-white px-2.5 text-xs font-semibold text-[#605d52] transition hover:border-[#201515] hover:text-[#201515] lg:h-8 lg:px-2 lg:text-[11px]"
                        >
                          Info
                        </button>

                        {c.officialWebsite && (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit official website of ${c.shortName}`}
                            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-xl border border-[#e5dfd5] bg-white px-2.5 text-xs font-semibold text-[#c2410c] transition hover:border-[#ff4f00] lg:h-8 lg:px-2 lg:text-[11px]"
                          >
                            {'Site ↗'}
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}

              {overflowItems.length > 0 && (
                <div className="space-y-3 pt-1">
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 18)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-5 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#c2410c]"
                    >
                      <span>Show More Colleges ({Math.min(18, overflowItems.length)} of {overflowItems.length} remaining)</span>
                    </button>
                  </div>

                  <nav aria-label="Additional ranked colleges" className="card-editorial bg-[#f8fafc] p-4">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                      More Ranked Institutions ({overflowItems.length})
                    </div>
                    <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-xs sm:grid-cols-2 lg:grid-cols-3">
                      {overflowItems.map((item) => (
                        <li key={item.college.slug} className="truncate">
                          <Link prefetch={false}
                            href={`/colleges/${item.college.slug}/`}
                            className="font-medium text-[#1e293b] hover:text-[#c2410c] hover:underline"
                          >
                            {item.college.name} ({item.college.cityName})
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cheapest & Best ROI + Entrance Cutoffs Sections */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div id="cheapest-roi" className="card-editorial bg-[#f8fafc] p-6">
          <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a]">
            Cheapest Govt Options &amp; Best ROI ({activeTab.tabLabel})
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#475569]">
            {kpi.cheapestGovtItem && (
              <li>
                <strong className="font-semibold text-[#0f172a]">Most Affordable Government Option:</strong>{' '}
                <Link prefetch={false} href={`/colleges/${kpi.cheapestGovtItem.college.slug}/`} className="font-semibold text-[#c2410c] hover:underline">
                  {kpi.cheapestGovtItem.college.name}
                </Link>{' '}
                (<span className="num-mono">{kpi.cheapestGovtItem.feeLabel}</span> · Strictly verified{' '}
                <strong className="text-[#15803d]">Government</strong>)
              </li>
            )}
            {kpi.bestRoiItem && (
              <li>
                <strong className="font-semibold text-[#0f172a]">Top Verified ROI Pick:</strong>{' '}
                <Link prefetch={false} href={`/colleges/${kpi.bestRoiItem.college.slug}/`} className="font-semibold text-[#c2410c] hover:underline">
                  {kpi.bestRoiItem.college.name}
                </Link>{' '}
                — <strong className="num-mono text-[#15803d]">{kpi.bestRoiItem.roiPercent}% ROI</strong> (
                <span className="num-mono">{kpi.bestRoiItem.avgPkgLabel}</span> Avg vs{' '}
                <span className="num-mono">{kpi.bestRoiItem.feeLabel}</span> Fee)
              </li>
            )}
            <li className="text-xs text-[#64748b]">
              Note: State Govt Autonomous colleges (BJB Autonomous, Rajdhani College, RDWU, OUTR, Govt Polytechnic Bhubaneswar)
              are tagged strictly as Government institutions with subsidized state fees.
            </li>
          </ul>
        </div>

        <div id="entrance-cutoffs" className="card-editorial p-6">
          <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a]">
            Entrance Cutoff Pathways ({activeTab.tabLabel} · <span className="num-mono">{currentYear}</span>)
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{activeTab.cutoffSummary}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Link prefetch={false} href="/tools/ojee-rank-college-predictor/" className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-[#c2410c] transition hover:bg-[#fff3ee]">
              OJEE Rank Predictor &rarr;
            </Link>
            <Link prefetch={false} href="/tools/sams-odisha-plus-3-cutoff-checker/" className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-[#c2410c] transition hover:bg-[#fff3ee]">
              SAMS +3 Cutoff Checker &rarr;
            </Link>
            <Link prefetch={false} href="/tools/odisha-college-fee-scholarship-roi-calculator/" className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-[#c2410c] transition hover:bg-[#fff3ee]">
              Fee &amp; e-Medhabruti Calculator &rarr;
            </Link>
          </div>
        </div>
      </section>

      <CollegeDetailsModal
        college={modalCollege}
        activeCourseTitle={activeTab.tabLabel}
        onClose={() => setModalCollege(null)}
        onToggleCompare={toggleCompare}
        isCompared={modalCollege ? compareSlugs.includes(modalCollege.slug) : false}
      />
    </div>
  );
}
