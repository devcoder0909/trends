'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDirectory } from './DirectoryProvider';
import { CollegeDetailsModal } from './CollegeDetailsModal';
import type {
  CourseRankEntry,
  CourseTabDefinition,
  EnrichedRankingCollege,
} from '@/lib/data/course-rankings';

interface RankingDirectoryClientProps {
  colleges: EnrichedRankingCollege[];
  courseTabs: CourseTabDefinition[];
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
type ViewMode = 'cards' | 'table';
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
  const { compareSlugs, shortlistedSlugs, toggleCompare, toggleShortlist } = useDirectory();

  const [activeCourseKey, setActiveCourseKey] = useState(
    courseTabs.some((t) => t.slugKey === initialCourseKey) ? initialCourseKey : 'all',
  );
  const [sortBy, setSortBy] = useState<SortKey>(initialSortBy);
  const [summaryTab, setSummaryTab] = useState<SummaryTab>('top_ranked');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [query, setQuery] = useState('');
  const [ownership, setOwnership] = useState<'All' | 'Government' | 'Private'>(initialOwnership);
  const [city, setCity] = useState(lockCity || '');
  const [feeBand, setFeeBand] = useState<FeeBandKey>('');
  const [naacGrade, setNaacGrade] = useState('');
  const [examFilter, setExamFilter] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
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
          'Check Official Portal';
        const avgPkgInr = entry?.avgPkgInr ?? college.primaryAvgInr;
        const avgPkgLabel = entry?.avgPkgLabel || 'Verify Report';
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
      if (savedOnly && !shortlistedSlugs.includes(c.slug)) return false;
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
  }, [courseBaseItems, query, ownership, feeBand, naacGrade, examFilter, savedOnly, shortlistedSlugs, sortBy]);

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
      feeRange: minFee !== null && maxFee !== null ? `${formatInrShort(minFee)} – ${formatInrShort(maxFee)}` : 'Check Official Portals',
      pkgRange:
        minAvg !== null && maxAvg !== null
          ? `${formatInrShort(minAvg)}–${formatInrShort(maxAvg)} avg${maxHigh ? ` · Up to ${formatInrShort(maxHigh)}` : ''}`
          : maxHigh
            ? `Up to ${formatInrShort(maxHigh)} highest`
            : 'Verify NIRF / Report',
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
    if (savedOnly) chips.push({ key: 'saved', label: 'Saved Only', clear: () => setSavedOnly(false) });
    return chips;
  }, [ownership, lockCity, city, feeBand, naacGrade, examFilter, query, savedOnly]);

  const resetAll = () => {
    setQuery('');
    setOwnership('All');
    if (!lockCity) setCity('');
    setFeeBand('');
    setNaacGrade('');
    setExamFilter('');
    setSavedOnly(false);
    setSortBy('merit');
  };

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
    <div className="space-y-6">
      {defaultHeader && (
        <section className="card-editorial p-6 sm:p-8">
          <nav aria-label="Dynamic Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#5b616e]">
            {siloBreadcrumbs && siloBreadcrumbs.length >= 2 && activeCourseKey === initialCourseKey ? (
              siloBreadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.href}>
                  {idx > 0 && <span>&rsaquo;</span>}
                  {idx === siloBreadcrumbs.length - 1 ? (
                    <span className="font-semibold text-[#0a0b0d]">{crumb.name}</span>
                  ) : (
                    <Link href={crumb.href} className="font-medium text-[#0052ff] hover:underline">
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              ))
            ) : (
              <>
                <Link href="/" className="font-medium text-[#0052ff] hover:underline">
                  Home
                </Link>
                <span>&rsaquo;</span>
                <span>{geographyLabel}</span>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#0a0b0d]">{courseDisplayLabel}</span>
              </>
            )}
          </nav>

          <div className="mb-3.5 flex flex-wrap gap-2 text-xs font-medium">
            <span className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#05b169]">
              Verified Data · Updated <span className="num-mono">{lastUpdatedDisplay}</span>
            </span>
            <span className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#0a0b0d]">
              Session <span className="num-mono">{academicSession}</span>
            </span>
            <span className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#5b616e]">
              Zero Ads · Pure Merit &amp; ROI Ranked
            </span>
          </div>

          <h1 className="text-2xl font-normal tracking-[-0.02em] text-[#0a0b0d] sm:text-[36px] sm:leading-[1.15]">
            {effectiveH1}
          </h1>
          <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[#5b616e]">
            Compare verified {activeTab.slugKey === 'all' ? 'colleges' : activeTab.courseTitle} in {geographyLabel} ranked transparently
            by NIRF, entrance cutoffs, and ROI without paid listing clutter burying Government or State Autonomous institutions.
            Switch courses below or toggle between Card View and Comparison Table View.
          </p>
        </section>
      )}

      {/* Course Switcher Tabs (12 Views) */}
      <section aria-label="Course Switcher Tabs" className="card-editorial p-3.5 sm:p-4">
        <div className="flex flex-wrap gap-2">
          {courseTabs.map((tab) => {
            const isActive = tab.slugKey === activeTab.slugKey;
            const count = tabCounts[tab.slugKey] ?? 0;
            const labelText = tab.slugKey === 'all' ? `All ${geographyLabel}` : tab.tabLabel;
            return (
              <button
                key={tab.slugKey}
                type="button"
                onClick={() => setActiveCourseKey(tab.slugKey)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'bg-[#0052ff] text-white'
                    : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                }`}
              >
                <span>{labelText}</span>
                <span
                  className={`num-mono rounded-full px-1.5 py-0.2 text-[11px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-[#5b616e]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Key Highlights KPI Strip */}
      <section aria-label="Key Highlights KPI Strip" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Total Colleges Found</div>
          <div className="num-mono mt-1.5 text-xl font-medium text-[#0a0b0d]">{kpi.total} Verified</div>
          <div className="mt-1 text-xs text-[#5b616e]">
            Govt: <span className="num-mono font-medium text-[#0a0b0d]">{kpi.govtCount}</span> · Private:{' '}
            <span className="num-mono font-medium text-[#0a0b0d]">{kpi.pvtCount}</span>
          </div>
        </div>

        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Course Fee Range</div>
          <div className="num-mono mt-1.5 text-base font-medium text-[#0a0b0d]">{kpi.feeRange}</div>
          <div className="mt-1 text-xs text-[#5b616e]">Cheapest Govt to Top Private</div>
        </div>

        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Avg &amp; Highest Package</div>
          <div className="num-mono mt-1.5 text-sm font-medium text-[#0a0b0d]">{kpi.pkgRange}</div>
          <div className="mt-1 text-xs text-[#5b616e]">Reported verified campus outcomes</div>
        </div>

        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Top Entrance Exams</div>
          <div className="mt-1.5 text-xs font-semibold leading-snug text-[#0a0b0d]">
            {activeTab.topExams.slice(0, 4).join(', ')}
          </div>
          <div className="mt-1 text-xs text-[#5b616e]">Counseling &amp; merit routes</div>
        </div>

        <div className="card-editorial bg-[#f7f7f7] p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Best ROI / Govt Value</div>
          <div className="num-mono mt-1.5 text-sm font-semibold text-[#05b169]">{kpi.bestRoiLabel}</div>
          <div className="mt-1 text-xs text-[#5b616e]">Avg Package ÷ Total Fee</div>
        </div>
      </section>

      {/* Jump-Link TOC Bar */}
      <nav aria-label="Quick section jump links" className="card-editorial flex flex-wrap items-center gap-2 px-4 py-3 text-xs font-medium">
        <span className="text-[#5b616e]">Jump to:</span>
        <a href="#ranked-list" className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
          Ranked List
        </a>
        <a href="#comparison-summary" className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
          Top 10 Comparison Table
        </a>
        <a href="#cheapest-roi" className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
          Cheapest &amp; Best ROI
        </a>
        <a href="#entrance-cutoffs" className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
          Entrance Cutoffs
        </a>
        <a href="#faqs" className="rounded-full bg-[#eef0f3] px-3 py-1 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
          FAQs
        </a>
      </nav>

      {/* Above-Feed Toggleable Summary Comparison Table */}
      <section id="comparison-summary" aria-label="Top 10 Quick Summary Table" className="card-editorial overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dee1e6] px-5 py-4">
          <div>
            <h2 className="text-base font-medium tracking-[-0.01em] text-[#0a0b0d] sm:text-lg">
              Quick Comparison: Top <span className="num-mono">{Math.min(10, summaryRows.length)}</span>{' '}
              {activeTab.slugKey === 'all' ? 'Colleges' : `${activeTab.courseTitle} Colleges`} in {geographyLabel}
            </h2>
            <p className="text-xs text-[#5b616e]">
              Toggle summary ranking modes before exploring the full filterable directory below.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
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
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  summaryTab === key
                    ? 'bg-[#0a0b0d] text-white'
                    : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-[#f7f7f7] text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">
              <tr className="border-b border-[#dee1e6]">
                <th className="p-3.5">#</th>
                <th className="p-3.5">College</th>
                <th className="p-3.5">Ownership</th>
                <th className="p-3.5">Course / Fee</th>
                <th className="p-3.5">Avg / High Package</th>
                <th className="p-3.5">NIRF / NAAC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dee1e6]">
              {summaryRows.map((item, idx) => {
                const isGovt =
                  item.college.ownership === 'Government' ||
                  item.college.ownership === 'Government-Aided';
                return (
                  <tr key={item.college.slug} className="transition hover:bg-[#f7f7f7]">
                    <td className="num-mono p-3.5 font-medium text-[#0a0b0d]">#{idx + 1}</td>
                    <td className="p-3.5 font-semibold text-[#0a0b0d]">
                      <Link href={`/colleges/${item.college.slug}/`} className="text-[#0052ff] hover:underline">
                        {item.college.shortName}
                      </Link>
                      {!lockCity && <span className="ml-1.5 text-xs font-normal text-[#5b616e]">({item.college.cityName})</span>}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-block rounded-full bg-[#eef0f3] px-2.5 py-0.5 text-xs font-medium ${
                          isGovt ? 'text-[#05b169]' : 'text-[#5b616e]'
                        }`}
                      >
                        {item.college.ownershipDisplay}
                      </span>
                    </td>
                    <td className="num-mono p-3.5 font-medium text-[#0a0b0d]">
                      {item.feeLabel} <span className="font-sans text-xs font-normal text-[#5b616e]">({item.courseLabel})</span>
                    </td>
                    <td className="num-mono p-3.5 text-[#0a0b0d]">
                      {item.avgPkgLabel !== 'Verify Report' ? item.avgPkgLabel : '—'}
                      {item.highPkgLabel !== '—' ? <span className="text-[#05b169]"> · {item.highPkgLabel}</span> : ''}
                    </td>
                    <td className="num-mono p-3.5 text-xs text-[#5b616e]">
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
            <div className="flex items-center justify-between border-b border-[#dee1e6] pb-3">
              <h2 className="num-mono text-xs font-semibold uppercase tracking-wide text-[#0a0b0d]">
                FILTERS ({facetCounts.total})
              </h2>
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-medium text-[#0052ff] hover:underline"
              >
                Reset All
              </button>
            </div>

            <div>
              <label htmlFor="rank-search" className="mb-1.5 block text-xs font-medium text-[#5b616e]">
                Search within ranking
              </label>
              <input
                id="rank-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. OUTR, KIIT, XIMB..."
                className="w-full rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-3.5 py-2 text-xs text-[#0a0b0d] placeholder:text-[#7c828a] focus:border-[#0052ff] focus:bg-white focus:outline-none"
              />
            </div>

            {lockCity ? (
              <div className="rounded-2xl border border-[#dee1e6] bg-[#f7f7f7] p-3 text-xs text-[#0a0b0d]">
                <strong className="font-semibold text-[#05b169]">City Verified:</strong> {lockCity} only (other districts excluded).
              </div>
            ) : (
              <div>
                <label htmlFor="rank-city" className="mb-1.5 block text-xs font-medium text-[#5b616e]">
                  Location / City
                </label>
                <select
                  id="rank-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-3.5 py-2 text-xs text-[#0a0b0d] focus:border-[#0052ff] focus:bg-white focus:outline-none"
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
              <div className="mb-2 text-xs font-medium text-[#5b616e]">Ownership</div>
              <div className="space-y-2 text-xs">
                {(
                  [
                    ['All', `All (${facetCounts.total})`],
                    ['Government', `Govt / INI / Auton. (${facetCounts.govt})`],
                    ['Private', `Private / Deemed (${facetCounts.pvt})`],
                  ] as const
                ).map(([val, label]) => (
                  <label key={val} className="flex cursor-pointer items-center gap-2 text-[#0a0b0d]">
                    <input
                      type="radio"
                      name="ownership-filter"
                      checked={ownership === val}
                      onChange={() => setOwnership(val)}
                      className="accent-[#0052ff]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="rank-feeband" className="mb-1.5 block text-xs font-medium text-[#5b616e]">
                Total Fees
              </label>
              <select
                id="rank-feeband"
                value={feeBand}
                onChange={(e) => setFeeBand(e.target.value as FeeBandKey)}
                className="w-full rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-3.5 py-2 text-xs text-[#0a0b0d] focus:border-[#0052ff] focus:bg-white focus:outline-none"
              >
                {FEE_BANDS.map((fb) => (
                  <option key={fb.key} value={fb.key}>
                    {fb.label} ({facetCounts.feeCounts[fb.key] ?? 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rank-naac" className="mb-1.5 block text-xs font-medium text-[#5b616e]">
                NAAC Grade
              </label>
              <select
                id="rank-naac"
                value={naacGrade}
                onChange={(e) => setNaacGrade(e.target.value)}
                className="w-full rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-3.5 py-2 text-xs text-[#0a0b0d] focus:border-[#0052ff] focus:bg-white focus:outline-none"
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
              <label htmlFor="rank-exam" className="mb-1.5 block text-xs font-medium text-[#5b616e]">
                Entrance Exam
              </label>
              <select
                id="rank-exam"
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value)}
                className="w-full rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-3.5 py-2 text-xs text-[#0a0b0d] focus:border-[#0052ff] focus:bg-white focus:outline-none"
              >
                <option value="">All Entrance Exams</option>
                {EXAM_OPTIONS.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-[#dee1e6] pt-3">
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`w-full rounded-full px-3.5 py-2 text-xs font-medium transition ${
                  savedOnly
                    ? 'bg-[#0a0b0d] text-white'
                    : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                }`}
              >
                {savedOnly
                  ? `Showing Saved (${shortlistedSlugs.length})`
                  : `Saved Shortlist (${shortlistedSlugs.length})`}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Ranked Feed */}
        <div id="ranked-list" className="space-y-4 lg:col-span-9">
          {/* Quick Pill Strip & Active Filter Chips */}
          <div className="card-editorial space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="text-sm font-medium text-[#0a0b0d]">
                Found <span className="num-mono font-semibold text-[#0052ff]">{filteredAndSorted.length}</span> verified{' '}
                {activeTab.slugKey === 'all' ? '' : activeTab.tabLabel} colleges in {geographyLabel}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-full bg-[#eef0f3] p-1 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`rounded-full px-3 py-1 transition ${
                      viewMode === 'cards' ? 'bg-white text-[#0052ff]' : 'text-[#5b616e] hover:text-[#0a0b0d]'
                    }`}
                  >
                    Card View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`rounded-full px-3 py-1 transition ${
                      viewMode === 'table' ? 'bg-white text-[#0052ff]' : 'text-[#5b616e] hover:text-[#0a0b0d]'
                    }`}
                  >
                    Table View
                  </button>
                </div>

                <label htmlFor="rank-sort" className="sr-only">
                  Sort by
                </label>
                <select
                  id="rank-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-3.5 py-1.5 text-xs font-medium text-[#0a0b0d] focus:border-[#0052ff] focus:bg-white focus:outline-none"
                >
                  <option value="merit">Merit &amp; NIRF Rank (Recommended)</option>
                  <option value="lowest_fee">Lowest Fees (High ROI)</option>
                  <option value="highest_avg">Highest Average Package</option>
                  <option value="highest_pkg">Highest Package</option>
                </select>
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 border-t border-[#dee1e6] pt-2.5 text-xs">
                <span className="text-[#5b616e]">Active:</span>
                {activeFilters.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dee1e6] bg-[#eef0f3] px-3 py-1 font-medium text-[#0a0b0d] hover:bg-[#dee1e6]"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&times;</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAll}
                  className="ml-1 font-medium text-[#0052ff] hover:underline"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {filteredAndSorted.length === 0 ? (
            <div className="card-editorial p-8 text-center text-sm text-[#5b616e]">
              No colleges match your selected filters for {activeTab.tabLabel}. Try resetting your filters.
            </div>
          ) : viewMode === 'table' ? (
            /* Ad-Free 5-Column Vertical Comparison Table */
            <div className="card-editorial overflow-x-auto overflow-hidden">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#0a0b0d] text-[11px] font-medium uppercase tracking-wide text-white">
                  <tr>
                    <th className="p-3.5">Rank</th>
                    <th className="p-3.5">Colleges &amp; Quick Links</th>
                    <th className="p-3.5">Course Fees &amp; OSSP</th>
                    <th className="p-3.5">Placements</th>
                    <th className="p-3.5">NIRF / NAAC &amp; Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dee1e6]">
                  {filteredAndSorted.map((item, idx) => {
                    const c = item.college;
                    const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
                    const isCompared = compareSlugs.includes(c.slug);
                    return (
                      <tr key={c.slug} className="align-top transition hover:bg-[#f7f7f7]">
                        <td className="num-mono p-3.5 font-medium text-[#0a0b0d]">#{idx + 1}</td>
                        <td className="p-3.5">
                          <Link href={`/colleges/${c.slug}/`} className="font-semibold text-[#0052ff] hover:underline">
                            {c.name}
                          </Link>
                          <div className="mt-0.5 text-xs text-[#5b616e]">
                            {c.cityName}, {c.district} ·{' '}
                            <span className={isGovt ? 'font-medium text-[#05b169]' : 'text-[#5b616e]'}>
                              {c.ownershipDisplay}
                            </span>
                          </div>
                          {c.isFlagship && (
                            <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] font-medium text-[#0052ff]">
                              <Link href={`/colleges/${c.slug}/courses/`} className="hover:underline">Courses</Link>
                              <span className="text-[#dee1e6]">·</span>
                              <Link href={`/colleges/${c.slug}/fees/`} className="hover:underline">Fees</Link>
                              <span className="text-[#dee1e6]">·</span>
                              <Link href={`/colleges/${c.slug}/placements/`} className="hover:underline">Placements</Link>
                              <span className="text-[#dee1e6]">·</span>
                              <Link href={`/colleges/${c.slug}/cutoff/`} className="hover:underline">Cutoff</Link>
                            </div>
                          )}
                        </td>
                        <td className="p-3.5">
                          <div className="num-mono font-medium text-[#0a0b0d]">{item.feeLabel}</div>
                          <div className="text-[11px] text-[#5b616e]">{item.courseLabel} Total Fee</div>
                          {item.feeInr !== null && item.feeInr > 0 && (
                            <Link
                              href="/ossp-odisha-scholarship-portal/"
                              className="mt-1 inline-block text-[11px] font-medium text-[#0052ff] hover:underline"
                            >
                              e-Medhabruti / TFW Net ROI &rarr;
                            </Link>
                          )}
                        </td>
                        <td className="p-3.5">
                          <div className="num-mono font-medium text-[#0a0b0d]">
                            {item.avgPkgLabel !== 'Verify Report' ? `${item.avgPkgLabel} Avg` : 'Check Report'}
                          </div>
                          {item.highPkgLabel !== '—' && (
                            <div className="num-mono text-xs font-medium text-[#05b169]">{item.highPkgLabel} Highest</div>
                          )}
                          {item.roiPercent !== null && item.roiPercent >= 70 && (
                            <span className="num-mono mt-1 inline-block rounded-full bg-[#eef0f3] px-2 py-0.5 text-[10px] font-semibold text-[#05b169]">
                              {item.roiPercent}% ROI
                            </span>
                          )}
                        </td>
                        <td className="p-3.5">
                          <div className="num-mono text-xs font-medium text-[#5b616e]">
                            {[c.nirfSummary, c.naacGrade ? `NAAC ${c.naacGrade}` : null].filter(Boolean).join(' · ') || 'Official Verified'}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleCompare(c.slug)}
                              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                                isCompared
                                  ? 'bg-[#0a0b0d] text-white'
                                  : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                              }`}
                            >
                              {isCompared ? 'Compared' : '+ Compare'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setModalCollege(c)}
                              className="rounded-full bg-[#0052ff] px-3 py-1 text-[11px] font-medium text-white hover:bg-[#003ecc]"
                            >
                              Details
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* Editorial Fintech Ranked Card Feed */
            <div className="space-y-4">
              {filteredAndSorted.map((item, idx) => {
                const c = item.college;
                const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
                const isCompared = compareSlugs.includes(c.slug);
                const isSaved = shortlistedSlugs.includes(c.slug);

                return (
                  <article key={c.slug} className="card-editorial-hover p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`num-mono grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-semibold ${
                            idx < 3
                              ? 'bg-[#0a0b0d] text-white'
                              : 'bg-[#eef0f3] text-[#0a0b0d]'
                          }`}
                        >
                          #{idx + 1}
                        </div>

                        <div>
                          <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                            <span
                              className={`rounded-full bg-[#eef0f3] px-2.5 py-0.5 ${
                                isGovt ? 'text-[#05b169]' : 'text-[#5b616e]'
                              }`}
                            >
                              {c.ownershipDisplay}
                            </span>
                            {c.naacGrade && (
                              <span className="num-mono rounded-full bg-[#eef0f3] px-2.5 py-0.5 text-[#05b169]">
                                NAAC {c.naacGrade}
                              </span>
                            )}
                            {c.nirfSummary && (
                              <span className="num-mono rounded-full bg-[#eef0f3] px-2.5 py-0.5 text-[#0a0b0d]">
                                {c.nirfSummary}
                              </span>
                            )}
                          </div>

                          <h3 className="text-base font-semibold tracking-[-0.01em] text-[#0a0b0d] sm:text-lg">
                            <Link href={`/colleges/${c.slug}/`} className="hover:text-[#0052ff] hover:underline">
                              {c.name}
                            </Link>
                          </h3>
                          <p className="text-xs text-[#5b616e]">
                            {c.cityName}, {c.district} · {c.institutionType}
                          </p>
                        </div>
                      </div>

                      {item.roiPercent !== null && item.roiPercent >= 70 && (
                        <span className="num-mono rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-semibold text-[#05b169]">
                          {item.roiPercent}% ROI
                        </span>
                      )}
                    </div>

                    {/* 3-Column Metrics Strip */}
                    <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-[#eef0f3] bg-[#f7f7f7] p-4 sm:grid-cols-3">
                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Course Fees</div>
                        <div className="num-mono mt-1 text-sm font-medium text-[#0a0b0d]">{item.feeLabel}</div>
                        <div className="text-xs text-[#5b616e]">{item.courseLabel} Total Fee</div>
                        {item.feeInr !== null && item.feeInr > 0 && (
                          <Link
                            href="/ossp-odisha-scholarship-portal/"
                            className="mt-1 inline-block text-[11px] font-medium text-[#0052ff] hover:underline"
                          >
                            OSSP e-Medhabruti / TFW &rarr;
                          </Link>
                        )}
                      </div>

                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Placements</div>
                        <div className="num-mono mt-1 text-sm font-medium text-[#0a0b0d]">
                          {item.avgPkgLabel !== 'Verify Report' ? `${item.avgPkgLabel} Avg` : 'Check Placement Report'}
                        </div>
                        <div className="num-mono text-xs text-[#5b616e]">
                          {item.highPkgLabel !== '—' ? (
                            <span className="text-[#05b169]">Highest: {item.highPkgLabel}</span>
                          ) : (
                            'NIRF / Institutional report'
                          )}
                          {item.placementPct !== null ? ` · ${item.placementPct}% Placed` : ''}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-wide text-[#5b616e]">Admissions &amp; Cutoffs</div>
                        <div className="mt-1 text-xs font-semibold text-[#0a0b0d]">
                          {item.exams.slice(0, 3).join(', ') || 'Merit / Counseling'}
                        </div>
                        <div className="text-xs text-[#5b616e]">
                          {item.cutoffNote || c.seatSummary || 'State & Central Counseling'}
                        </div>
                      </div>
                    </div>

                    {/* Direct Flagship Deep-Links */}
                    {c.isFlagship && (
                      <div className="mt-3.5 flex flex-wrap items-center gap-2 border-b border-[#dee1e6] pb-3 text-xs font-medium text-[#0052ff]">
                        <Link href={`/colleges/${c.slug}/`} className="hover:underline">Admissions</Link>
                        <span className="text-[#dee1e6]">&bull;</span>
                        <Link href={`/colleges/${c.slug}/courses/`} className="hover:underline">Courses</Link>
                        <span className="text-[#dee1e6]">&bull;</span>
                        <Link href={`/colleges/${c.slug}/fees/`} className="hover:underline">Fees</Link>
                        <span className="text-[#dee1e6]">&bull;</span>
                        <Link href={`/colleges/${c.slug}/placements/`} className="hover:underline">Placements</Link>
                        <span className="text-[#dee1e6]">&bull;</span>
                        <Link href={`/colleges/${c.slug}/cutoff/`} className="hover:underline">Cutoff</Link>
                      </div>
                    )}

                    {/* Card Action Row */}
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCompare(c.slug)}
                          aria-pressed={isCompared}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                            isCompared
                              ? 'bg-[#0a0b0d] text-white'
                              : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
                          }`}
                        >
                          {isCompared ? 'Added to Compare' : '+ Compare'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setModalCollege(c)}
                          className="rounded-full bg-[#0052ff] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#003ecc]"
                        >
                          View Details
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleShortlist(c.slug)}
                          aria-pressed={isSaved}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                            isSaved
                              ? 'bg-[#0a0b0d] text-white'
                              : 'bg-[#f7f7f7] text-[#5b616e] hover:bg-[#eef0f3] hover:text-[#0a0b0d]'
                          }`}
                        >
                          {isSaved ? 'Saved' : 'Save'}
                        </button>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <Link href={`/colleges/${c.slug}/`} className="font-medium text-[#0052ff] hover:underline">
                          Full Page &rarr;
                        </Link>
                        {c.officialWebsite && (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#5b616e] hover:text-[#0a0b0d] hover:underline"
                          >
                            {new URL(c.officialWebsite).hostname} &nearr;
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Cheapest & Best ROI + Entrance Cutoffs Sections */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div id="cheapest-roi" className="card-editorial bg-[#f7f7f7] p-6">
          <h2 className="text-base font-medium tracking-[-0.01em] text-[#0a0b0d]">
            Cheapest Govt Options &amp; Best ROI ({activeTab.tabLabel})
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#5b616e]">
            {kpi.cheapestGovtItem && (
              <li>
                <strong className="font-semibold text-[#0a0b0d]">Most Affordable Government Option:</strong>{' '}
                <Link href={`/colleges/${kpi.cheapestGovtItem.college.slug}/`} className="font-medium text-[#0052ff] hover:underline">
                  {kpi.cheapestGovtItem.college.name}
                </Link>{' '}
                (<span className="num-mono">{kpi.cheapestGovtItem.feeLabel}</span> · Strictly verified{' '}
                <strong className="text-[#05b169]">Government</strong>)
              </li>
            )}
            {kpi.bestRoiItem && (
              <li>
                <strong className="font-semibold text-[#0a0b0d]">Top Verified ROI Pick:</strong>{' '}
                <Link href={`/colleges/${kpi.bestRoiItem.college.slug}/`} className="font-medium text-[#0052ff] hover:underline">
                  {kpi.bestRoiItem.college.name}
                </Link>{' '}
                — <strong className="num-mono text-[#05b169]">{kpi.bestRoiItem.roiPercent}% ROI</strong> (
                <span className="num-mono">{kpi.bestRoiItem.avgPkgLabel}</span> Avg vs{' '}
                <span className="num-mono">{kpi.bestRoiItem.feeLabel}</span> Fee)
              </li>
            )}
            <li className="text-xs text-[#5b616e]">
              Note: State Govt Autonomous colleges (BJB Autonomous, Rajdhani College, RDWU, OUTR, Govt Polytechnic Bhubaneswar)
              are tagged strictly as Government institutions with subsidized state fees.
            </li>
          </ul>
        </div>

        <div id="entrance-cutoffs" className="card-editorial p-6">
          <h2 className="text-base font-medium tracking-[-0.01em] text-[#0a0b0d]">
            Entrance Cutoff Pathways ({activeTab.tabLabel} · <span className="num-mono">{currentYear}</span>)
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5b616e]">{activeTab.cutoffSummary}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            <Link href="/tools/ojee-rank-college-predictor/" className="rounded-full bg-[#eef0f3] px-3.5 py-1.5 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
              OJEE Rank Predictor &rarr;
            </Link>
            <Link href="/tools/sams-odisha-plus-3-cutoff-checker/" className="rounded-full bg-[#eef0f3] px-3.5 py-1.5 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
              SAMS +3 Cutoff Checker &rarr;
            </Link>
            <Link href="/tools/odisha-college-fee-scholarship-roi-calculator/" className="rounded-full bg-[#eef0f3] px-3.5 py-1.5 text-[#0a0b0d] transition hover:bg-[#dee1e6]">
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
