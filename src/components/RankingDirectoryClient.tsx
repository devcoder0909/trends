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
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <nav aria-label="Dynamic Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            {siloBreadcrumbs && siloBreadcrumbs.length >= 2 && activeCourseKey === initialCourseKey ? (
              siloBreadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.href}>
                  {idx > 0 && <span>&rsaquo;</span>}
                  {idx === siloBreadcrumbs.length - 1 ? (
                    <span className="font-semibold text-slate-800">{crumb.name}</span>
                  ) : (
                    <Link href={crumb.href} className="font-medium text-blue-700 hover:underline">
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              ))
            ) : (
              <>
                <Link href="/" className="font-medium text-blue-700 hover:underline">
                  Home
                </Link>
                <span>&rsaquo;</span>
                <span>{geographyLabel}</span>
                <span>&rsaquo;</span>
                <span className="font-semibold text-slate-800">{courseDisplayLabel}</span>
              </>
            )}
          </nav>

          <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
              Verified Data · Updated {lastUpdatedDisplay}
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
              Session {academicSession}
            </span>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
              Zero Ads · Pure Merit &amp; ROI Ranked
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {effectiveH1}
          </h1>
          <p className="mt-2 max-w-4xl text-sm text-slate-600">
            Compare verified {activeTab.slugKey === 'all' ? 'colleges' : activeTab.courseTitle} in {geographyLabel} ranked transparently
            by NIRF, entrance cutoffs, and ROI without paid listing clutter burying Government or State Autonomous institutions.
            Switch courses below or toggle between Card View and Comparison Table View.
          </p>
        </section>
      )}

      {/* Course Switcher Tabs (12 Views) */}
      <section aria-label="Course Switcher Tabs" className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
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
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-blue-700 bg-blue-700 text-white shadow-2xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-white'
                }`}
              >
                <span>{labelText}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[11px] ${
                    isActive ? 'bg-blue-600 text-white' : 'bg-white text-slate-500'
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
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Total Colleges Found</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">{kpi.total} Verified</div>
          <div className="mt-0.5 text-xs text-slate-600">
            Govt: {kpi.govtCount} · Private/Deemed: {kpi.pvtCount}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Course Fee Range</div>
          <div className="mt-1 text-base font-extrabold text-slate-900">{kpi.feeRange}</div>
          <div className="mt-0.5 text-xs text-slate-500">Cheapest Govt to Top Private</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Avg &amp; Highest Package</div>
          <div className="mt-1 text-sm font-extrabold text-slate-900">{kpi.pkgRange}</div>
          <div className="mt-0.5 text-xs text-slate-500">Reported verified campus outcomes</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Top Entrance Exams</div>
          <div className="mt-1 text-xs font-bold leading-snug text-slate-900">
            {activeTab.topExams.slice(0, 4).join(', ')}
          </div>
          <div className="mt-0.5 text-xs text-slate-500">Counseling &amp; merit routes</div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-2xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Best ROI / Govt Value</div>
          <div className="mt-1 text-sm font-extrabold text-emerald-950">{kpi.bestRoiLabel}</div>
          <div className="mt-0.5 text-xs text-emerald-800">Avg Package ÷ Total Fee</div>
        </div>
      </section>

      {/* Jump-Link TOC Bar */}
      <nav aria-label="Quick section jump links" className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold shadow-2xs">
        <span className="text-slate-500">Jump to:</span>
        <a href="#ranked-list" className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-800 hover:bg-blue-50 hover:text-blue-700">
          Ranked List
        </a>
        <a href="#comparison-summary" className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-800 hover:bg-blue-50 hover:text-blue-700">
          Top 10 Comparison Table
        </a>
        <a href="#cheapest-roi" className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-800 hover:bg-blue-50 hover:text-blue-700">
          Cheapest &amp; Best ROI
        </a>
        <a href="#entrance-cutoffs" className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-800 hover:bg-blue-50 hover:text-blue-700">
          Entrance Cutoffs
        </a>
        <a href="#faqs" className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-800 hover:bg-blue-50 hover:text-blue-700">
          FAQs
        </a>
      </nav>

      {/* Above-Feed Toggleable Summary Comparison Table */}
      <section id="comparison-summary" aria-label="Top 10 Quick Summary Table" className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Quick Comparison: Top {Math.min(10, summaryRows.length)}{' '}
              {activeTab.slugKey === 'all' ? 'Colleges' : `${activeTab.courseTitle} Colleges`} in {geographyLabel}
            </h2>
            <p className="text-xs text-slate-500">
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
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  summaryTab === key
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="p-3">#</th>
                <th className="p-3">College</th>
                <th className="p-3">Ownership</th>
                <th className="p-3">Course / Fee</th>
                <th className="p-3">Avg / High Package</th>
                <th className="p-3">NIRF / NAAC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {summaryRows.map((item, idx) => {
                const isGovt =
                  item.college.ownership === 'Government' ||
                  item.college.ownership === 'Government-Aided';
                return (
                  <tr key={item.college.slug} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-700">#{idx + 1}</td>
                    <td className="p-3 font-semibold text-slate-900">
                      <Link href={`/colleges/${item.college.slug}/`} className="text-blue-700 hover:underline">
                        {item.college.shortName}
                      </Link>
                      {!lockCity && <span className="ml-1.5 text-xs font-normal text-slate-500">({item.college.cityName})</span>}
                    </td>
                    <td className="p-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                          isGovt
                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border border-slate-200 bg-slate-100 text-slate-700'
                        }`}
                      >
                        {item.college.ownershipDisplay}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-slate-900">
                      {item.feeLabel} <span className="text-xs font-normal text-slate-500">({item.courseLabel})</span>
                    </td>
                    <td className="p-3 text-slate-700">
                      {item.avgPkgLabel !== 'Verify Report' ? item.avgPkgLabel : '—'}
                      {item.highPkgLabel !== '—' ? ` · ${item.highPkgLabel}` : ''}
                    </td>
                    <td className="p-3 text-xs text-slate-600">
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
          <div className="sticky top-24 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h2 className="text-sm font-bold text-slate-900">FILTERS ({facetCounts.total})</h2>
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Reset All
              </button>
            </div>

            <div>
              <label htmlFor="rank-search" className="mb-1 block text-xs font-semibold text-slate-600">
                Search within ranking
              </label>
              <input
                id="rank-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. OUTR, KIIT, XIMB..."
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            {lockCity ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-xs text-emerald-900">
                <strong>City Verified:</strong> {lockCity} only (other districts strictly excluded).
              </div>
            ) : (
              <div>
                <label htmlFor="rank-city" className="mb-1 block text-xs font-semibold text-slate-600">
                  Location / City
                </label>
                <select
                  id="rank-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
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
              <div className="mb-1.5 text-xs font-semibold text-slate-600">Ownership</div>
              <div className="space-y-1.5 text-xs">
                {(
                  [
                    ['All', `All (${facetCounts.total})`],
                    ['Government', `Govt / INI / Auton. (${facetCounts.govt})`],
                    ['Private', `Private / Deemed (${facetCounts.pvt})`],
                  ] as const
                ).map(([val, label]) => (
                  <label key={val} className="flex cursor-pointer items-center gap-2 text-slate-700">
                    <input
                      type="radio"
                      name="ownership-filter"
                      checked={ownership === val}
                      onChange={() => setOwnership(val)}
                      className="accent-blue-700"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="rank-feeband" className="mb-1 block text-xs font-semibold text-slate-600">
                Total Fees
              </label>
              <select
                id="rank-feeband"
                value={feeBand}
                onChange={(e) => setFeeBand(e.target.value as FeeBandKey)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
              >
                {FEE_BANDS.map((fb) => (
                  <option key={fb.key} value={fb.key}>
                    {fb.label} ({facetCounts.feeCounts[fb.key] ?? 0})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rank-naac" className="mb-1 block text-xs font-semibold text-slate-600">
                NAAC Grade
              </label>
              <select
                id="rank-naac"
                value={naacGrade}
                onChange={(e) => setNaacGrade(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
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
              <label htmlFor="rank-exam" className="mb-1 block text-xs font-semibold text-slate-600">
                Entrance Exam
              </label>
              <select
                id="rank-exam"
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
              >
                <option value="">All Entrance Exams</option>
                {EXAM_OPTIONS.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`w-full rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  savedOnly
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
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
        <div id="ranked-list" className="space-y-3.5 lg:col-span-9">
          {/* Quick Pill Strip & Active Filter Chips (Collegedunia + Shiksha Hybrid Bar) */}
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-slate-800">
                Found <span className="text-blue-700">{filteredAndSorted.length}</span> verified{' '}
                {activeTab.slugKey === 'all' ? '' : activeTab.tabLabel} colleges in {geographyLabel}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`rounded-md px-2.5 py-1 transition ${
                      viewMode === 'cards' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
                    }`}
                  >
                    Card View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`rounded-md px-2.5 py-1 transition ${
                      viewMode === 'table' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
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
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value="merit">Merit &amp; NIRF Rank (Recommended)</option>
                  <option value="lowest_fee">Lowest Fees (High ROI)</option>
                  <option value="highest_avg">Highest Average Package</option>
                  <option value="highest_pkg">Highest Package</option>
                </select>
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2 text-xs">
                <span className="text-slate-500">Active:</span>
                {activeFilters.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1 rounded-full border border-orange-300 bg-orange-50 px-2.5 py-0.5 font-semibold text-orange-900 hover:bg-orange-100"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&times;</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAll}
                  className="ml-1 font-semibold text-blue-700 hover:underline"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {filteredAndSorted.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              No colleges match your selected filters for {activeTab.tabLabel}. Try resetting your filters.
            </div>
          ) : viewMode === 'table' ? (
            /* Collegedunia-Inspired Ad-Free 5-Column Vertical Comparison Table */
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#0b4f56] text-xs font-bold uppercase text-white">
                  <tr>
                    <th className="p-3">Rank</th>
                    <th className="p-3">Colleges &amp; Quick Links</th>
                    <th className="p-3">Course Fees &amp; OSSP</th>
                    <th className="p-3">Placements</th>
                    <th className="p-3">NIRF / NAAC &amp; Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredAndSorted.map((item, idx) => {
                    const c = item.college;
                    const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
                    const isCompared = compareSlugs.includes(c.slug);
                    return (
                      <tr key={c.slug} className="align-top hover:bg-slate-50">
                        <td className="p-3 font-extrabold text-slate-800">#{idx + 1}</td>
                        <td className="p-3">
                          <Link href={`/colleges/${c.slug}/`} className="font-bold text-blue-700 hover:underline">
                            {c.name}
                          </Link>
                          <div className="mt-0.5 text-xs text-slate-500">
                            {c.cityName}, {c.district} ·{' '}
                            <span className={isGovt ? 'font-semibold text-emerald-700' : 'text-slate-600'}>
                              {c.ownershipDisplay}
                            </span>
                          </div>
                          {c.isFlagship && (
                            <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] font-semibold text-blue-700">
                              <Link href={`/colleges/${c.slug}/courses/`} className="hover:underline">Courses</Link>
                              <span>·</span>
                              <Link href={`/colleges/${c.slug}/fees/`} className="hover:underline">Fees</Link>
                              <span>·</span>
                              <Link href={`/colleges/${c.slug}/placements/`} className="hover:underline">Placements</Link>
                              <span>·</span>
                              <Link href={`/colleges/${c.slug}/cutoff/`} className="hover:underline">Cutoff</Link>
                            </div>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="font-extrabold text-emerald-800">{item.feeLabel}</div>
                          <div className="text-[11px] text-slate-500">{item.courseLabel} Total Fee</div>
                          {item.feeInr !== null && item.feeInr > 0 && (
                            <Link
                              href="/ossp-odisha-scholarship-portal/"
                              className="mt-1 inline-block text-[11px] font-semibold text-indigo-700 hover:underline"
                            >
                              e-Medhabruti / TFW Net ROI &rarr;
                            </Link>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-slate-900">
                            {item.avgPkgLabel !== 'Verify Report' ? `${item.avgPkgLabel} Avg` : 'Check Report'}
                          </div>
                          {item.highPkgLabel !== '—' && (
                            <div className="text-xs font-semibold text-emerald-700">{item.highPkgLabel} Highest</div>
                          )}
                          {item.roiPercent !== null && item.roiPercent >= 70 && (
                            <span className="mt-1 inline-block rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                              {item.roiPercent}% ROI
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="text-xs font-semibold text-slate-700">
                            {[c.nirfSummary, c.naacGrade ? `NAAC ${c.naacGrade}` : null].filter(Boolean).join(' · ') || 'Official Verified'}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleCompare(c.slug)}
                              className={`rounded border px-2 py-1 text-[11px] font-semibold ${
                                isCompared ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-300 bg-white text-slate-700'
                              }`}
                            >
                              {isCompared ? 'Compared' : '+ Compare'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setModalCollege(c)}
                              className="rounded bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white"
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
            /* Shiksha + Collegedunia Hybrid Ranked Card Feed */
            <div className="space-y-3.5">
              {filteredAndSorted.map((item, idx) => {
                const c = item.college;
                const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
                const isCompared = compareSlugs.includes(c.slug);
                const isSaved = shortlistedSlugs.includes(c.slug);

                return (
                  <article
                    key={c.slug}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-blue-300 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-extrabold ${
                            idx < 3
                              ? 'bg-indigo-700 text-white'
                              : 'border border-slate-200 bg-slate-100 text-slate-800'
                          }`}
                        >
                          #{idx + 1}
                        </div>

                        <div>
                          <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                            <span
                              className={`rounded-full px-2.5 py-0.5 ${
                                isGovt
                                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                                  : 'border border-slate-200 bg-slate-100 text-slate-700'
                              }`}
                            >
                              {c.ownershipDisplay}
                            </span>
                            {c.naacGrade && (
                              <span className="rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-green-800">
                                NAAC {c.naacGrade}
                              </span>
                            )}
                            {c.nirfSummary && (
                              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-indigo-800">
                                {c.nirfSummary}
                              </span>
                            )}
                          </div>

                          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                            <Link href={`/colleges/${c.slug}/`} className="hover:text-blue-700 hover:underline">
                              {c.name}
                            </Link>
                          </h3>
                          <p className="text-xs text-slate-500">
                            {c.cityName}, {c.district} · {c.institutionType}
                          </p>
                        </div>
                      </div>

                      {item.roiPercent !== null && item.roiPercent >= 70 && (
                        <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">
                          {item.roiPercent}% ROI
                        </span>
                      )}
                    </div>

                    {/* 3-Column Metrics Strip */}
                    <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 sm:grid-cols-3">
                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-500">Course Fees</div>
                        <div className="mt-0.5 text-sm font-extrabold text-slate-900">{item.feeLabel}</div>
                        <div className="text-xs text-slate-600">{item.courseLabel} Total Fee</div>
                        {item.feeInr !== null && item.feeInr > 0 && (
                          <Link
                            href="/ossp-odisha-scholarship-portal/"
                            className="mt-1 inline-block text-[11px] font-semibold text-indigo-700 hover:underline"
                          >
                            OSSP e-Medhabruti / TFW &rarr;
                          </Link>
                        )}
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-500">Placements</div>
                        <div className="mt-0.5 text-sm font-extrabold text-slate-900">
                          {item.avgPkgLabel !== 'Verify Report' ? `${item.avgPkgLabel} Avg` : 'Check Placement Report'}
                        </div>
                        <div className="text-xs text-slate-600">
                          {item.highPkgLabel !== '—' ? `Highest: ${item.highPkgLabel}` : 'NIRF / Institutional report'}
                          {item.placementPct !== null ? ` · ${item.placementPct}% Placed` : ''}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-500">Admissions &amp; Cutoffs</div>
                        <div className="mt-0.5 text-xs font-bold text-slate-900">
                          {item.exams.slice(0, 3).join(', ') || 'Merit / Counseling'}
                        </div>
                        <div className="text-xs text-slate-600">
                          {item.cutoffNote || c.seatSummary || 'State & Central Counseling'}
                        </div>
                      </div>
                    </div>

                    {/* Direct Flagship Deep-Links (Shiksha pattern cleanly integrated) */}
                    {c.isFlagship && (
                      <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-slate-100 pb-2.5 text-xs font-semibold text-blue-700">
                        <Link href={`/colleges/${c.slug}/`} className="hover:underline">Admissions</Link>
                        <span className="text-slate-300">&bull;</span>
                        <Link href={`/colleges/${c.slug}/courses/`} className="hover:underline">Courses</Link>
                        <span className="text-slate-300">&bull;</span>
                        <Link href={`/colleges/${c.slug}/fees/`} className="hover:underline">Fees</Link>
                        <span className="text-slate-300">&bull;</span>
                        <Link href={`/colleges/${c.slug}/placements/`} className="hover:underline">Placements</Link>
                        <span className="text-slate-300">&bull;</span>
                        <Link href={`/colleges/${c.slug}/cutoff/`} className="hover:underline">Cutoff</Link>
                      </div>
                    )}

                    {/* Card Action Row */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCompare(c.slug)}
                          aria-pressed={isCompared}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                            isCompared
                              ? 'border-blue-600 bg-blue-50 text-blue-800'
                              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          {isCompared ? 'Added to Compare' : '+ Compare'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setModalCollege(c)}
                          className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          View Details
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleShortlist(c.slug)}
                          aria-pressed={isSaved}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                            isSaved
                              ? 'border-amber-400 bg-amber-50 text-amber-900'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {isSaved ? 'Saved' : 'Save'}
                        </button>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <Link href={`/colleges/${c.slug}/`} className="font-semibold text-blue-700 hover:underline">
                          Full Page &rarr;
                        </Link>
                        {c.officialWebsite && (
                          <a
                            href={c.officialWebsite}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-600 hover:text-blue-700 hover:underline"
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
        <div id="cheapest-roi" className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">
            Cheapest Govt Options &amp; Best ROI ({activeTab.tabLabel})
          </h2>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
            {kpi.cheapestGovtItem && (
              <li>
                <strong>Most Affordable Government Option:</strong>{' '}
                <Link href={`/colleges/${kpi.cheapestGovtItem.college.slug}/`} className="font-semibold text-blue-700 hover:underline">
                  {kpi.cheapestGovtItem.college.name}
                </Link>{' '}
                ({kpi.cheapestGovtItem.feeLabel} · Strictly verified <strong>Government</strong>)
              </li>
            )}
            {kpi.bestRoiItem && (
              <li>
                <strong>Top Verified ROI Pick:</strong>{' '}
                <Link href={`/colleges/${kpi.bestRoiItem.college.slug}/`} className="font-semibold text-blue-700 hover:underline">
                  {kpi.bestRoiItem.college.name}
                </Link>{' '}
                — <strong>{kpi.bestRoiItem.roiPercent}% ROI</strong> ({kpi.bestRoiItem.avgPkgLabel} Avg vs {kpi.bestRoiItem.feeLabel} Fee)
              </li>
            )}
            <li className="text-xs text-slate-600">
              Note: State Govt Autonomous colleges (BJB Autonomous, Rajdhani College, RDWU, OUTR, Govt Polytechnic Bhubaneswar)
              are tagged strictly as Government institutions with subsidized state fees.
            </li>
          </ul>
        </div>

        <div id="entrance-cutoffs" className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">
            Entrance Cutoff Pathways ({activeTab.tabLabel} · {currentYear})
          </h2>
          <p className="mt-2 text-sm text-slate-700">{activeTab.cutoffSummary}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <Link href="/tools/ojee-rank-college-predictor/" className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-blue-700 hover:border-blue-400">
              OJEE Rank Predictor &rarr;
            </Link>
            <Link href="/tools/sams-odisha-plus-3-cutoff-checker/" className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-blue-700 hover:border-blue-400">
              SAMS +3 Cutoff Checker &rarr;
            </Link>
            <Link href="/tools/odisha-college-fee-scholarship-roi-calculator/" className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-blue-700 hover:border-blue-400">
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
