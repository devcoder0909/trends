'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useDirectory } from './DirectoryProvider';
import { CollegeDetailsModal } from './CollegeDetailsModal';
import { CollegeLogo } from './CollegeLogo';
import { CollapsibleSeoIntro } from './CollapsibleSeoIntro';
import type { CourseRankEntry, CourseTabDefinition, EnrichedRankingCollege } from '@/lib/data/course-rankings';
import {
  compactCourseTag,
  formatConciseFee,
  formatConcisePlacement,
  formatCoursesSummaryList,
  pickPrimaryFeeForTokens,
} from '@/lib/data/formatters';
import {
  buildDynamicDirectoryHeading,
  DEFAULT_FILTER_STATE,
  filterCollegesByState,
  handleDegreeChange,
  handleStreamChange,
  sortExamsForFilter,
  STREAM_LIST,
  STREAM_TAXONOMY,
  type DirectorySortKey,
  type FilterState,
} from '@/lib/data/stream-taxonomy';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterIcon,
  MapPinIcon,
  ScaleIcon,
  SearchIcon,
  ShieldCheckIcon,
  XIcon,
} from './Icons';

export interface CollegeDirectoryProps {
  colleges: EnrichedRankingCollege[];
  courseRankings?: Record<string, CourseTabDefinition>;
  totalDirectoryCount?: number;
  initialFilters?: Partial<FilterState>;
  initialH1?: string;
  initialSubtitle?: string;
  initialExtendedSeoText?: string;
  articleSlot?: React.ReactNode;
  quickFactsSlot?: React.ReactNode;
  breadcrumbs?: Array<{ name: string; href: string }>;
  lockCity?: string;
  currentYear: number;
  academicSession: string;
  lastUpdatedDisplay: string;
  syncUrl?: boolean;
  hideHero?: boolean;
  pageSize?: number;
}

type PopoverKey = 'stream' | 'degree' | 'spec' | 'state' | 'city' | 'ownership' | 'exam' | null;

function resolveActiveRankingKey(f: FilterState): string {
  const d = f.degree?.toLowerCase() || '';
  if (d === 'b.tech' || d === 'btech') return 'btech';
  if (d === 'm.tech' || d === 'mtech') return 'mtech';
  if (d.includes('polytechnic') || d.includes('diploma')) return 'polytechnic';
  if (d === 'bca') return 'bca';
  if (d === 'mca') return 'mca';
  if (d === 'mba' || d === 'pgdm') return 'mba';
  if (d === 'bba') return 'bba';
  if (d === 'mha') return 'mha';
  if (d === 'b.sc') return 'bsc';
  if (d === 'm.sc') return 'msc';
  if (f.stream === 'Engineering') return 'engineering';
  if (f.stream === 'Management') return 'mba';
  if (f.stream === 'Computer Applications') return 'mca';
  if (f.stream === 'Science') return 'bsc';
  return 'all';
}

const STREAM_COURSE_TOKENS: Record<string, string[]> = {
  Engineering: ['btech', 'b.tech', 'mtech', 'm.tech', 'diploma', 'polytechnic', 'b.arch'],
  Management: ['mba', 'pgdm', 'bba', 'mha', 'ipm'],
  Medical: ['mbbs', 'md', 'ms', 'dm', 'nursing', 'bds'],
  'Computer Applications': ['bca', 'mca'],
  Science: ['bsc', 'b.sc', 'msc', 'm.sc', 'bs-ms'],
  Law: ['llb', 'llm', 'law'],
  Pharmacy: ['pharm'],
  'Arts, Commerce & Agriculture': ['agricult', 'b.com', 'b.a', 'b.ed'],
};

function getOrderedCourses(c: EnrichedRankingCollege, f: FilterState): string[] {
  const list = [...c.courses];
  const degreeTokens = f.degree ? f.degree.toLowerCase().split(/[\s/+]+/).filter((t) => t.length >= 2) : [];
  const streamTokens = f.stream ? STREAM_COURSE_TOKENS[f.stream] || [f.stream.toLowerCase()] : [];
  const tokens = degreeTokens.length > 0 ? degreeTokens : streamTokens;
  if (tokens.length > 0) {
    list.sort((a, b) => {
      const am = tokens.some((t) => a.toLowerCase().includes(t)) ? 0 : 1;
      const bm = tokens.some((t) => b.toLowerCase().includes(t)) ? 0 : 1;
      return am - bm;
    });
  }
  return list;
}

function getCourseMatchTokens(f: FilterState): string[] {
  if (f.degree) return f.degree.toLowerCase().split(/[\s/+]+/).filter((t) => t.length >= 2);
  if (f.stream) return STREAM_COURSE_TOKENS[f.stream] || [f.stream.toLowerCase()];
  return [];
}

export function CollegeDirectory({
  colleges: initialColleges,
  courseRankings: initialCourseRankings = {},
  totalDirectoryCount,
  initialFilters,
  initialH1,
  initialSubtitle,
  initialExtendedSeoText,
  articleSlot,
  quickFactsSlot,
  breadcrumbs,
  lockCity,
  currentYear,
  academicSession,
  lastUpdatedDisplay,
  syncUrl = true,
  hideHero = false,
  pageSize = 18,
}: CollegeDirectoryProps) {
  const { compareSlugs, toggleCompare } = useDirectory();

  const [colleges, setColleges] = useState<EnrichedRankingCollege[]>(initialColleges);
  const [courseRankings, setCourseRankings] =
    useState<Record<string, CourseTabDefinition>>(initialCourseRankings);
  const fullPayloadFetchedRef = useRef(
    initialColleges.length >= 70 && Object.keys(initialCourseRankings).length >= 10,
  );

  useEffect(() => {
    setColleges(initialColleges);
    setCourseRankings(initialCourseRankings);
    fullPayloadFetchedRef.current =
      initialColleges.length >= 70 && Object.keys(initialCourseRankings).length >= 10;
  }, [initialColleges, initialCourseRankings]);

  const initialPreset: FilterState = useMemo(
    () => ({
      ...DEFAULT_FILTER_STATE,
      ...initialFilters,
      ...(lockCity ? { city: lockCity } : {}),
    }),
    [initialFilters, lockCity],
  );

  const [filters, setFilters] = useState<FilterState>(initialPreset);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [openPopover, setOpenPopover] = useState<PopoverKey>(null);
  const [popoverSearch, setPopoverSearch] = useState('');
  const [allFiltersOpen, setAllFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [modalCollege, setModalCollege] = useState<EnrichedRankingCollege | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const popoverWrapperRef = useRef<HTMLDivElement>(null);
  const triggerScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (fullPayloadFetchedRef.current) return;
    if (!hasInteracted && openPopover === null && !allFiltersOpen && modalCollege === null) return;

    let cancelled = false;
    fullPayloadFetchedRef.current = true;
    fetch('/directory-payload.json')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          payload: {
            colleges?: EnrichedRankingCollege[];
            courseRankings?: Record<string, CourseTabDefinition>;
          } | null,
        ) => {
          if (cancelled || !payload) return;
          if (Array.isArray(payload.colleges) && payload.colleges.length > 0) {
            setColleges(payload.colleges);
            setModalCollege((prev) =>
              prev ? payload.colleges?.find((c) => c.slug === prev.slug) ?? prev : null,
            );
          }
          if (payload.courseRankings) {
            setCourseRankings(payload.courseRankings);
          }
        },
      )
      .catch(() => {
        fullPayloadFetchedRef.current = false;
      });
    return () => {
      cancelled = true;
    };
  }, [hasInteracted, openPopover, allFiltersOpen, modalCollege]);

  const updateScrollArrows = () => {
    const el = triggerScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollArrows();
    window.addEventListener('resize', updateScrollArrows);
    return () => window.removeEventListener('resize', updateScrollArrows);
  }, [filters]);

  // Hydrate URL query parameters on mount so shared URLs open in the exact state
  useEffect(() => {
    if (!syncUrl || typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    if (!sp.toString()) return;
    setFilters((prev) => {
      let next: FilterState = { ...prev };
      if (sp.has('state')) next.state = sp.get('state') || null;
      if (sp.has('stream')) next = handleStreamChange(sp.get('stream') || null, next);
      if (sp.has('degree')) next = handleDegreeChange(sp.get('degree') || null, next);
      if (sp.has('spec')) next.specialization = sp.get('spec') || null;
      if (sp.has('city')) next.city = sp.get('city') || null;
      if (sp.has('type')) {
        const t = sp.get('type');
        next.ownership = t === 'Government' || t === 'Private' ? t : null;
      }
      if (sp.has('exam')) next.exam = sp.get('exam') || null;
      if (sp.has('q')) next.search = sp.get('q') || '';
      if (sp.has('sort')) {
        const s = sp.get('sort') as DirectorySortKey;
        if (['merit', 'nirf', 'lowest_fee', 'highest_avg', 'highest_pkg'].includes(s)) next.sortBy = s;
      }
      return next;
    });
    setHasInteracted(true);
  }, [syncUrl, lockCity]);

  // Bidirectional URL sync + query-parameter noindex/canonical guardrail
  useEffect(() => {
    if (!syncUrl || typeof window === 'undefined') return;
    if (hasInteracted) {
      const sp = new URLSearchParams();
      if (filters.state) sp.set('state', filters.state);
      if (filters.stream) sp.set('stream', filters.stream);
      if (filters.degree) sp.set('degree', filters.degree);
      if (filters.specialization) sp.set('spec', filters.specialization);
      if (filters.city && filters.city !== lockCity) sp.set('city', filters.city);
      if (filters.ownership) sp.set('type', filters.ownership);
      if (filters.exam) sp.set('exam', filters.exam);
      if (filters.search.trim()) sp.set('q', filters.search.trim());
      if (filters.sortBy !== 'merit') sp.set('sort', filters.sortBy);
      const qs = sp.toString();
      const targetUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, '', targetUrl);
    }

    const activeSearch = new URLSearchParams(window.location.search);
    const hasFilterQuery = ['stream', 'degree', 'spec', 'state', 'city', 'type', 'exam', 'sort', 'q'].some((k) =>
      activeSearch.has(k),
    );
    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = hasFilterQuery ? 'noindex, follow' : 'index, follow';

    const cleanCanonicalHref = `${window.location.origin}${window.location.pathname}`;
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.href = cleanCanonicalHref;
    }
  }, [filters, hasInteracted, syncUrl, lockCity]);

  // Close popovers on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (popoverWrapperRef.current && !popoverWrapperRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
        setPopoverSearch('');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenPopover(null);
        setAllFiltersOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const updateFilters = (updater: (prev: FilterState) => FilterState) => {
    setHasInteracted(true);
    setVisibleCount(pageSize);
    setFilters(updater);
  };

  // Strict city isolation when lockCity is set, otherwise filter across dataset
  const filteredColleges = useMemo(
    () => filterCollegesByState(colleges, filters) as EnrichedRankingCollege[],
    [colleges, filters],
  );

  const activeRankingKey = useMemo(() => resolveActiveRankingKey(filters), [filters]);
  const activeRankTab = courseRankings[activeRankingKey] || courseRankings.all;

  const rankedAndSorted = useMemo(() => {
    const tokens = getCourseMatchTokens(filters);
    const mapped = filteredColleges.map((c) => {
      const entry: CourseRankEntry | null = activeRankTab?.entries?.[c.slug] || null;
      const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
      const feeInr = entry?.feeInr ?? (activeRankingKey === 'all' ? c.primaryFeeInr : null);
      const entryFeeFormatted = entry?.feeLabel
        ? formatConciseFee(entry.feeLabel, entry.courseLabel) || entry.feeLabel
        : null;
      const matchedPrimaryFee = pickPrimaryFeeForTokens(c.courseFees || [], c.feeSummary, tokens);
      const cardFee = matchedPrimaryFee || entryFeeFormatted || (c.feeSummary ? formatConciseFee(c.feeSummary) : null);
      const feeLabel = entryFeeFormatted || matchedPrimaryFee || '—';

      const avgPkgInr = entry?.avgPkgInr ?? c.primaryAvgInr;
      const avgPkgLabel = entry?.avgPkgLabel || '—';
      const highPkgInr = entry?.highPkgInr ?? c.primaryHighInr;
      const highPkgLabel = entry?.highPkgLabel || '—';
      const orderedCourses = getOrderedCourses(c, filters);
      const cardCourses = formatCoursesSummaryList(orderedCourses, 3);
      const cardPlacement =
        formatConcisePlacement(c.placementSummary) ||
        ([
          avgPkgLabel !== '—'
            ? /stipend/i.test(avgPkgLabel)
              ? avgPkgLabel
              : `Avg ${avgPkgLabel}`
            : null,
          highPkgLabel !== '—'
            ? /bond|stipend/i.test(highPkgLabel)
              ? highPkgLabel
              : `High ${highPkgLabel}`
            : null,
        ]
          .filter(Boolean)
          .join(' · ') ||
          null);

      const roiPercent =
        entry?.roiPercent ?? (avgPkgInr && feeInr ? Number(((avgPkgInr / feeInr) * 100).toFixed(2)) : null);
      const meritOrder = entry ? entry.meritRank : c.nirfRankNum ? 50 + c.nirfRankNum : isGovt ? 200 : 400;

      return {
        college: c,
        feeInr,
        feeLabel,
        cardFee,
        cardCourses,
        cardPlacement,
        courseLabel: entry?.courseLabel ? compactCourseTag(entry.courseLabel) : cardCourses,
        prioritizedExams: sortExamsForFilter(c.exams, filters.stream, filters.degree),
        avgPkgInr,
        avgPkgLabel,
        highPkgInr,
        highPkgLabel,
        placementPct: entry?.placementPct ?? null,
        roiPercent,
        cutoffNote: entry?.cutoffNote || c.cutoffSnapshot,
        meritOrder,
      };
    });

    mapped.sort((a, b) => {
      if (filters.sortBy === 'nirf') {
        const ar = a.college.nirfRankNum ?? 9999;
        const br = b.college.nirfRankNum ?? 9999;
        if (ar !== br) return ar - br;
        return a.meritOrder - b.meritOrder;
      }
      if (filters.sortBy === 'lowest_fee') {
        if (a.feeInr === null && b.feeInr === null) return a.meritOrder - b.meritOrder;
        if (a.feeInr === null) return 1;
        if (b.feeInr === null) return -1;
        return a.feeInr - b.feeInr;
      }
      if (filters.sortBy === 'highest_avg') {
        const av = a.avgPkgInr ?? -1;
        const bv = b.avgPkgInr ?? -1;
        if (bv !== av) return bv - av;
        return a.meritOrder - b.meritOrder;
      }
      if (filters.sortBy === 'highest_pkg') {
        const ah = a.highPkgInr ?? -1;
        const bh = b.highPkgInr ?? -1;
        if (bh !== ah) return bh - ah;
        return a.meritOrder - b.meritOrder;
      }
      return a.meritOrder - b.meritOrder || a.college.name.localeCompare(b.college.name);
    });

    return mapped;
  }, [filteredColleges, activeRankTab, activeRankingKey, filters]);

  // Dynamic Option Counts per Popover (filtering by all OTHER active filters!)
  const popoverOptions = useMemo(() => {
    const byStreamBase = filterCollegesByState(colleges, filters, 'stream');
    const streamOpts = STREAM_LIST.map((s) => ({
      value: s.key,
      label: s.label,
      count: byStreamBase.filter((c) => filterCollegesByState([c], { ...DEFAULT_FILTER_STATE, stream: s.key }).length > 0).length,
    })).filter((o) => o.count > 0 || filters.stream === o.value);

    const byDegreeBase = filterCollegesByState(colleges, filters, 'degree');
    const allowedDegrees = filters.stream
      ? STREAM_TAXONOMY[filters.stream]?.degrees ?? []
      : STREAM_LIST.flatMap((s) => s.degrees);
    const degreeOpts = Array.from(new Set(allowedDegrees))
      .map((deg) => ({
        value: deg,
        label: deg,
        count: byDegreeBase.filter((c) => filterCollegesByState([c], { ...DEFAULT_FILTER_STATE, degree: deg }).length > 0).length,
      }))
      .filter((o) => o.count > 0 || filters.degree === o.value);

    const bySpecBase = filterCollegesByState(colleges, filters, 'specialization');
    const allowedSpecs = filters.stream
      ? STREAM_TAXONOMY[filters.stream]?.specializations ?? []
      : STREAM_LIST.flatMap((s) => s.specializations);
    const specOpts = Array.from(new Set(allowedSpecs))
      .map((sp) => ({
        value: sp,
        label: sp,
        count: bySpecBase.filter((c) => filterCollegesByState([c], { ...DEFAULT_FILTER_STATE, specialization: sp }).length > 0).length,
      }))
      .filter((o) => o.count > 0 || filters.specialization === o.value);

    const byStateBase = filterCollegesByState(colleges, filters, 'state');
    const stateSet = new Set(byStateBase.map((c) => (c as EnrichedRankingCollege & { stateName?: string }).stateName || 'Odisha'));
    const stateOpts = Array.from(stateSet)
      .sort()
      .map((st) => ({
        value: st,
        label: st,
        count: byStateBase.filter((c) => ((c as EnrichedRankingCollege & { stateName?: string }).stateName || 'Odisha') === st).length,
      }));

    const byCityBase = filterCollegesByState(colleges, filters, 'city');
    const citySet = new Set(byCityBase.map((c) => c.cityName));
    const cityOpts = Array.from(citySet)
      .sort()
      .map((ct) => ({
        value: ct,
        label: ct,
        count: byCityBase.filter((c) => c.cityName === ct).length,
      }));

    const byOwnBase = filterCollegesByState(colleges, filters, 'ownership');
    const ownershipOpts = [
      {
        value: 'Government',
        label: 'Government / INI / Autonomous',
        count: byOwnBase.filter((c) => c.ownership === 'Government' || c.ownership === 'Government-Aided').length,
      },
      {
        value: 'Private',
        label: 'Private / Deemed',
        count: byOwnBase.filter((c) => c.ownership === 'Private').length,
      },
    ];

    const byExamBase = filterCollegesByState(colleges, filters, 'exam');
    const allowedExams = filters.stream
      ? STREAM_TAXONOMY[filters.stream]?.exams ?? []
      : ['JEE Main', 'JEE Advanced', 'OJEE', 'GATE', 'CAT', 'XAT', 'CMAT', 'NEET UG', 'KIITEE', 'SAAT', 'SAMS', 'CLAT', 'CPET', 'NEST', 'IAT', 'OUAT Entrance'];
    const examOpts = Array.from(new Set(allowedExams))
      .map((ex) => ({
        value: ex,
        label: ex,
        count: byExamBase.filter((c) => filterCollegesByState([c], { ...DEFAULT_FILTER_STATE, exam: ex }).length > 0).length,
      }))
      .filter((o) => o.count > 0 || filters.exam === o.value);

    return {
      stream: streamOpts,
      degree: degreeOpts,
      spec: specOpts,
      state: stateOpts,
      city: cityOpts,
      ownership: ownershipOpts,
      exam: examOpts,
    };
  }, [colleges, filters]);

  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; clear: () => void }> = [];
    if (filters.state) {
      chips.push({
        key: 'state',
        label: filters.state,
        clear: () => updateFilters((p) => ({ ...p, state: null, city: null })),
      });
    }
    if (filters.stream) {
      chips.push({
        key: 'stream',
        label: filters.stream,
        clear: () => updateFilters((p) => handleStreamChange(null, p)),
      });
    }
    if (filters.degree) {
      chips.push({
        key: 'degree',
        label: filters.degree,
        clear: () => updateFilters((p) => handleDegreeChange(null, p)),
      });
    }
    if (filters.specialization) {
      chips.push({
        key: 'spec',
        label: filters.specialization,
        clear: () => updateFilters((p) => ({ ...p, specialization: null })),
      });
    }
    if (filters.city) {
      chips.push({
        key: 'city',
        label: filters.city,
        clear: () => updateFilters((p) => ({ ...p, city: null })),
      });
    }
    if (filters.ownership) {
      chips.push({
        key: 'ownership',
        label: filters.ownership,
        clear: () => updateFilters((p) => ({ ...p, ownership: null })),
      });
    }
    if (filters.exam) {
      chips.push({
        key: 'exam',
        label: filters.exam,
        clear: () => updateFilters((p) => ({ ...p, exam: null })),
      });
    }
    if (filters.search.trim()) {
      chips.push({
        key: 'search',
        label: `"${filters.search.trim()}"`,
        clear: () => updateFilters((p) => ({ ...p, search: '' })),
      });
    }
    return chips;
  }, [filters]);

  const clearAllFilters = () => {
    setHasInteracted(true);
    setVisibleCount(pageSize);
    setFilters({ ...DEFAULT_FILTER_STATE });
  };

  const dynamicHeading = buildDynamicDirectoryHeading(filters, currentYear);
  const shownH1 = !hasInteracted && initialH1 ? initialH1 : dynamicHeading.h1;
  const shownSubtitle = !hasInteracted && initialSubtitle ? initialSubtitle : dynamicHeading.subtitle;

  const visibleItems = rankedAndSorted.slice(0, visibleCount);
  const overflowItems = rankedAndSorted.slice(visibleCount);

  const togglePopover = (key: PopoverKey) => {
    setPopoverSearch('');
    setOpenPopover((prev) => (prev === key ? null : key));
  };

  const renderPopoverContent = () => {
    if (!openPopover) return null;
    const rawOptions = popoverOptions[openPopover] || [];
    const sq = popoverSearch.trim().toLowerCase();
    const filteredOpts = sq
      ? rawOptions.filter((o) => o.label.toLowerCase().includes(sq))
      : rawOptions;

    const titles: Record<Exclude<PopoverKey, null>, string> = {
      stream: 'Stream',
      degree: 'Degree',
      spec: 'Branch / Specialization',
      state: 'State',
      city: 'City',
      ownership: 'Ownership',
      exam: 'Entrance Exam',
    };

    const currentValue =
      openPopover === 'stream'
        ? filters.stream
        : openPopover === 'degree'
          ? filters.degree
          : openPopover === 'spec'
            ? filters.specialization
            : openPopover === 'state'
              ? filters.state
              : openPopover === 'city'
                ? filters.city
                : openPopover === 'ownership'
                  ? filters.ownership
                  : filters.exam;

    const handleSelect = (val: string) => {
      const nextVal = currentValue === val ? null : val;
      updateFilters((prev) => {
        if (openPopover === 'stream') return handleStreamChange(nextVal, prev);
        if (openPopover === 'degree') return handleDegreeChange(nextVal, prev);
        if (openPopover === 'spec') return { ...prev, specialization: nextVal };
        if (openPopover === 'state') return { ...prev, state: nextVal, city: nextVal === prev.state ? prev.city : null };
        if (openPopover === 'city') return { ...prev, city: nextVal };
        if (openPopover === 'ownership') {
          return { ...prev, ownership: (nextVal as 'Government' | 'Private' | null) };
        }
        return { ...prev, exam: nextVal };
      });
      setOpenPopover(null);
      setPopoverSearch('');
    };

    const handleClearCurrent = () => {
      updateFilters((prev) => {
        if (openPopover === 'stream') return handleStreamChange(null, prev);
        if (openPopover === 'degree') return handleDegreeChange(null, prev);
        if (openPopover === 'spec') return { ...prev, specialization: null };
        if (openPopover === 'state') return { ...prev, state: null, city: null };
        if (openPopover === 'city') return { ...prev, city: null };
        if (openPopover === 'ownership') return { ...prev, ownership: null };
        return { ...prev, exam: null };
      });
      setOpenPopover(null);
      setPopoverSearch('');
    };

    return (
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 sm:static sm:inset-auto sm:block sm:bg-transparent"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setOpenPopover(null);
            setPopoverSearch('');
          }
        }}
      >
        <div
          role="dialog"
          aria-label={`Filter by ${titles[openPopover]}`}
          className="w-full max-h-[80vh] overflow-y-auto rounded-t-2xl border-t border-[#e2e8f0] bg-white p-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-[0_8px_24px_rgba(15,23,42,0.14)] sm:absolute sm:left-0 sm:top-full sm:mt-2 sm:max-h-none sm:max-w-md sm:rounded-xl sm:border sm:p-4"
        >
          <div className="mb-2.5 flex items-center justify-between sm:hidden">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              Filter by {titles[openPopover]}
            </span>
            <button
              type="button"
              onClick={() => {
                setOpenPopover(null);
                setPopoverSearch('');
              }}
              aria-label="Close filter sheet"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2e8f0] text-[#475569]"
            >
              <XIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8] sm:h-3.5 sm:w-3.5" />
              <input
                type="search"
                value={popoverSearch}
                onChange={(e) => setPopoverSearch(e.target.value)}
                placeholder={`FIND ${titles[openPopover].toUpperCase()}`}
                autoFocus
                className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] pl-9 pr-3 text-base font-medium text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#ff5522] focus:bg-white focus:outline-none sm:h-9 sm:pl-8 sm:text-xs"
              />
            </div>
            {currentValue && (
              <button
                type="button"
                onClick={handleClearCurrent}
                className="shrink-0 text-xs font-semibold text-[#c2410c] hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          {filteredOpts.length === 0 ? (
            <p className="py-2 text-xs text-[#475569]">No matching {titles[openPopover].toLowerCase()} options.</p>
          ) : (
            <div className="flex max-h-56 flex-wrap gap-2 overflow-y-auto">
              {filteredOpts.map((opt) => {
                const selected = currentValue === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(opt.value)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'bg-[#c2410c] text-white'
                        : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className={`num-mono text-[10px] ${selected ? 'text-white/85' : 'text-[#475569]'}`}>
                      ({opt.count})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const triggerPills: Array<{
    key: Exclude<PopoverKey, null>;
    label: string;
    activeValue: string | null;
    hidden?: boolean;
  }> = [
    { key: 'stream', label: 'Stream', activeValue: filters.stream },
    { key: 'degree', label: 'Degree', activeValue: filters.degree },
    {
      key: 'spec',
      label: 'Branch / Spec',
      activeValue: filters.specialization,
      hidden: popoverOptions.spec.length === 0,
    },
    { key: 'state', label: 'State', activeValue: filters.state, hidden: popoverOptions.state.length <= 1 && !filters.state },
    { key: 'city', label: 'City', activeValue: filters.city, hidden: popoverOptions.city.length === 0 && !filters.city },
    { key: 'ownership', label: 'Type Of College', activeValue: filters.ownership },
    { key: 'exam', label: 'Entrance Exam', activeValue: filters.exam },
  ];

  return (
    <div className="space-y-4">
      {!hideHero && (
        <section className="card-editorial p-4 sm:p-6">
          {breadcrumbs && breadcrumbs.length >= 2 && (
            <nav aria-label="Breadcrumb" className="mb-2.5 flex flex-wrap items-center gap-1.5 text-xs text-[#475569]">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.href}>
                  {idx > 0 && <ChevronRightIcon className="h-3.5 w-3.5 text-[#94a3b8]" />}
                  {idx === breadcrumbs.length - 1 ? (
                    <span className="font-semibold text-[#0f172a]">{crumb.name}</span>
                  ) : (
                    <Link prefetch={false} href={crumb.href} className="font-medium text-[#c2410c] hover:underline">
                      {crumb.name}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              <span>Verified Data · Updated <span className="num-mono">{lastUpdatedDisplay}</span></span>
            </span>
            <span className="num-mono rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
              Session {academicSession}
            </span>
          </div>

          <h1 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a] sm:text-[28px] sm:leading-[1.2]">
            {shownH1}
          </h1>
          <CollapsibleSeoIntro
            leadText={shownSubtitle}
            extendedText={!hasInteracted && !articleSlot ? initialExtendedSeoText : null}
          >
            {!hasInteracted ? articleSlot : null}
          </CollapsibleSeoIntro>
        </section>
      )}

      {!hasInteracted && quickFactsSlot}

      {/* Responsive 2-Row Cascading Filter Bar with Drag/Swipe + Mobile Bottom Sheet */}
      <section aria-label="College Filters" ref={popoverWrapperRef} className="card-editorial relative p-3 sm:p-4">
        {/* Row 1: Filter Triggers + Dynamic Left/Right Scroll Arrows & Fade Masks */}
        <div className="relative flex items-center gap-1.5">
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => triggerScrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' })}
              aria-label="Scroll filters left"
              className="z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#475569] shadow-xs transition hover:border-[#ffcab8] hover:text-[#c2410c]"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
          )}

          <div className="relative min-w-0 flex-1">
            {canScrollLeft && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-6 bg-gradient-to-r from-white to-transparent"
              />
            )}

            <div
              ref={triggerScrollRef}
              data-hscroll="true"
              onScroll={updateScrollArrows}
              className="chip-scroll py-0.5 select-none"
            >
              <button
                type="button"
                onClick={() => {
                  setOpenPopover(null);
                  setAllFiltersOpen((v) => !v);
                }}
                aria-expanded={allFiltersOpen}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition sm:h-8 sm:px-3 ${
                  allFiltersOpen || activeChips.length > 0
                    ? 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]'
                    : 'border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#ffcab8]'
                }`}
              >
                <FilterIcon className="h-3.5 w-3.5" />
                <span>All Filters ({filteredColleges.length})</span>
              </button>

              {triggerPills
                .filter((p) => !p.hidden)
                .map((pill) => {
                  const isOpen = openPopover === pill.key;
                  const hasVal = Boolean(pill.activeValue);
                  return (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => togglePopover(pill.key)}
                      aria-expanded={isOpen}
                      className={`inline-flex h-10 shrink-0 items-center gap-1 rounded-full border px-3.5 text-xs font-semibold transition sm:h-8 sm:px-3 ${
                        isOpen || hasVal
                          ? 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]'
                          : 'border-[#e2e8f0] bg-white text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]'
                      }`}
                    >
                      <span>{pill.activeValue ? `${pill.label}: ${pill.activeValue}` : pill.label}</span>
                      <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  );
                })}
            </div>

            {canScrollRight && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-6 bg-gradient-to-l from-white to-transparent"
              />
            )}
          </div>

          {canScrollRight && (
            <button
              type="button"
              onClick={() => triggerScrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' })}
              aria-label="Scroll filters right"
              className="z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#475569] shadow-xs transition hover:border-[#ffcab8] hover:text-[#c2410c]"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Searchable Popover Panel */}
        {renderPopoverContent()}

        {/* Optional All Filters Expanded Drawer */}
        {allFiltersOpen && (
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#f1f5f9] pt-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Stream</label>
              <select
                value={filters.stream || ''}
                onChange={(e) => updateFilters((p) => handleStreamChange(e.target.value || null, p))}
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a]"
              >
                <option value="">All Streams</option>
                {popoverOptions.stream.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label} ({o.count})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Degree</label>
              <select
                value={filters.degree || ''}
                onChange={(e) => updateFilters((p) => handleDegreeChange(e.target.value || null, p))}
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a]"
              >
                <option value="">All Degrees</option>
                {popoverOptions.degree.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label} ({o.count})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">City</label>
              <select
                value={filters.city || ''}
                onChange={(e) => updateFilters((p) => ({ ...p, city: e.target.value || null }))}
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a]"
              >
                <option value="">All Cities</option>
                {popoverOptions.city.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label} ({o.count})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Entrance Exam</label>
              <select
                value={filters.exam || ''}
                onChange={(e) => updateFilters((p) => ({ ...p, exam: e.target.value || null }))}
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-xs text-[#0f172a]"
              >
                <option value="">All Entrance Exams</option>
                {popoverOptions.exam.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label} ({o.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Row 2: Active Dismissible Chips + Clear All */}
        {activeChips.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[#f1f5f9] pt-2.5 text-xs">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                aria-label={`Remove ${chip.label} filter`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-1 font-semibold text-[#c2410c] transition hover:bg-[#ffe4d9]"
              >
                <span>{chip.label}</span>
                <XIcon className="h-3 w-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="px-1.5 text-xs font-semibold text-[#475569] underline hover:text-[#c2410c]"
            >
              Clear All
            </button>
          </div>
        )}
      </section>

      {/* Results Header Bar (Directly Above List) */}
      <div className="card-editorial flex flex-col gap-2.5 px-3.5 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <div className="text-sm font-semibold text-[#0f172a]">
            Found <span className="num-mono text-[#c2410c]">{rankedAndSorted.length}</span> Colleges
          </div>
          <div className="relative w-full sm:w-64">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8] sm:left-2.5 sm:h-3.5 sm:w-3.5" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => updateFilters((p) => ({ ...p, search: e.target.value }))}
              placeholder="Search name, city, exam..."
              aria-label="Search matching colleges"
              className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] pl-9 pr-3 text-base text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#ff5522] focus:bg-white focus:outline-none sm:h-8 sm:pl-8 sm:pr-2.5 sm:text-xs"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <label htmlFor="directory-sort" className="sr-only">
            Sort colleges
          </label>
          <div className="relative w-full sm:w-auto">
            <select
              id="directory-sort"
              value={filters.sortBy}
              onChange={(e) => updateFilters((p) => ({ ...p, sortBy: e.target.value as DirectorySortKey }))}
              className="h-10 w-full appearance-none rounded-lg border border-[#e5dfd5] bg-white py-0 pl-3 pr-8 text-xs font-semibold leading-normal text-[#201515] focus:border-[#ff4f00] focus:outline-none sm:h-9 sm:min-w-[195px]"
            >
              <option value="merit">Popularity &amp; Merit Rank</option>
              <option value="nirf">NIRF Rank</option>
              <option value="lowest_fee">Lowest Fees (High ROI)</option>
              <option value="highest_avg">Highest Average Package</option>
              <option value="highest_pkg">Highest Package</option>
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#605d52]" />
          </div>
        </div>
      </div>

      {/* Unified Single Responsive Directory Feed */}
      {rankedAndSorted.length === 0 ? (
        <div className="card-editorial p-8 text-center text-sm text-[#605d52]">
          <p>No verified colleges match all active filters.</p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-3 rounded-xl bg-[#ff4f00] px-4 py-2 text-xs font-semibold text-white hover:bg-[#d94300]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2.5">
            {visibleItems.map((item, idx) => {
              const c = item.college;
              const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
              const isCompared = compareSlugs.includes(c.slug);
              const examChannel =
                item.prioritizedExams.slice(0, 2).join(' · ') ||
                c.admissionChannel ||
                'Merit / Counselling';
              const nirfMatch = c.nirfSummary?.match(/^NIRF\s+(\d{4})\s+(.+?)\s+(#\d+|\([^)]+\))$/i);
              const compactNirf = nirfMatch ? `NIRF ${nirfMatch[3]}` : c.nirfSummary;
              const cleanNaac = c.naacGrade
                ? `NAAC ${c.naacGrade.replace(/^Grade\s+/i, '')}`
                : null;

              return (
                <article
                  key={c.slug}
                  className="card-editorial-hover p-3.5 sm:p-4 lg:grid lg:grid-cols-12 lg:items-center lg:gap-4"
                >
                  {/* Column 1: Rank + Circular Logo + Institution + Location & Badges */}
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
                        {compactNirf && (
                          <span className="num-mono rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2 py-0.5 text-[#c2410c]">
                            {compactNirf}
                          </span>
                        )}
                        {cleanNaac && (
                          <span className="num-mono rounded-full bg-[#f0fdf4] px-2 py-0.5 text-[#15803d]">
                            {cleanNaac}
                          </span>
                        )}
                      </div>

                      <h3 className="line-clamp-2 min-h-[2.75rem] text-[14.5px] font-semibold leading-snug tracking-[-0.1px] text-[#201515] sm:text-[15.5px]">
                        <Link prefetch={false} href={`/colleges/${c.slug}/`} className="hover:text-[#c2410c] hover:underline">
                          {c.name}
                        </Link>
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-[#605d52]">
                        <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#939084]" />
                        <span className="truncate">{c.cityName}, {c.stateName || 'India'} · {c.institutionType}</span>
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

                  {/* Column 2: Key Metrics Strip (2 cols on mobile, inline columns on desktop) */}
                  <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-[#efeae3] bg-[#f8f4f0]/65 p-2.5 text-xs sm:grid-cols-3 lg:col-span-5 lg:mt-0 lg:border-0 lg:bg-transparent lg:p-0">
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#605d52]">Total Fees</div>
                      <div className="num-mono mt-0.5 truncate text-[13px] font-semibold text-[#201515]">
                        {item.cardFee || item.feeLabel}
                      </div>
                      {item.feeInr !== null && item.feeInr > 0 && (
                        <Link
                          prefetch={false}
                          href="/ossp-odisha-scholarship-portal/"
                          className="mt-0.5 hidden truncate text-[10.5px] font-medium text-[#15803d] hover:underline sm:inline-block"
                        >
                          OSSP / TFW Net ROI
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
                          : item.cardPlacement || '—'}
                      </div>
                      {item.roiPercent !== null && item.roiPercent >= 70 && (
                        <span className="num-mono mt-0.5 inline-block rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803d]">
                          {item.roiPercent}% ROI
                        </span>
                      )}
                    </div>

                    <div className="col-span-2 min-w-0 border-t border-[#efeae3] pt-2 sm:col-span-1 sm:border-t-0 sm:pt-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#605d52]">Courses &amp; Exam</div>
                      <div className="mt-0.5 truncate text-xs font-medium text-[#201515]">
                        {item.cardCourses || '—'}
                      </div>
                      <div className="truncate text-[11px] text-[#605d52]">{examChannel}</div>
                    </div>
                  </div>

                  {/* Column 3: Clean Actions Row */}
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
                        aria-label={isCompared ? `Remove ${c.shortName} from compare` : `Compare ${c.shortName}`}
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
          </div>

          {overflowItems.length > 0 && (
            <div className="space-y-3 pt-1">
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + pageSize)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-5 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#c2410c]"
                >
                  <span>Show More Colleges ({Math.min(pageSize, overflowItems.length)} of {overflowItems.length} remaining)</span>
                </button>
              </div>

              <nav aria-label="More verified colleges" className="card-editorial bg-[#f8fafc] p-4">
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                  More Verified Institutions ({overflowItems.length})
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

      <CollegeDetailsModal
        college={modalCollege}
        activeCourseTitle={filters.degree || filters.stream || 'Overview'}
        onClose={() => setModalCollege(null)}
        onToggleCompare={toggleCompare}
        isCompared={modalCollege ? compareSlugs.includes(modalCollege.slug) : false}
      />
    </div>
  );
}
