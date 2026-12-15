'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';
import { CollegeCard } from './CollegeCard';
import { BookmarkIcon, FilterIcon, SearchIcon, XIcon } from './Icons';

interface Props {
  colleges: CompactCollegeInfo[];
  heading?: string;
  lockCity?: string;
  pageSize?: number;
  priorityCourses?: string[];
  priorityExams?: string[];
}

export function DirectoryClient({
  colleges,
  heading = 'Search & Filter Colleges',
  lockCity,
  pageSize = 18,
  priorityCourses,
  priorityExams,
}: Props) {
  const { shortlistedSlugs } = useDirectory();
  const [query, setQuery] = useState('');
  const [ownership, setOwnership] = useState<'All' | 'Government' | 'Private'>('All');
  const [city, setCity] = useState(lockCity || '');
  const [stream, setStream] = useState('');
  const [exam, setExam] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const cities = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.cityName))).sort(),
    [colleges],
  );

  const streamOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of colleges) {
      for (const s of c.streams) {
        if (s === 'government' || s === 'private' || s === 'autonomous') continue;
        counts.set(s, (counts.get(s) || 0) + 1);
      }
    }
    return Array.from(counts.keys()).sort();
  }, [colleges]);

  const examOptions = useMemo(() => {
    const allowed = ['JEE', 'OJEE', 'NEET', 'CAT', 'XAT', 'GATE', 'CUET', 'CLAT', 'SAMS', 'CPET', 'KIITEE', 'SAAT'];
    const present = new Set<string>();
    for (const c of colleges) {
      const joined = c.exams.join(' ').toUpperCase();
      for (const ex of allowed) {
        if (joined.includes(ex)) present.add(ex);
      }
    }
    return Array.from(present);
  }, [colleges]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return colleges.filter((c) => {
      if (savedOnly && !shortlistedSlugs.includes(c.slug)) return false;
      if (ownership === 'Government' && c.ownership !== 'Government' && c.ownership !== 'Government-Aided') {
        return false;
      }
      if (ownership === 'Private' && c.ownership !== 'Private') return false;
      if (city && c.cityName !== city) return false;
      if (stream && !c.streams.includes(stream)) return false;
      if (exam && !c.exams.some((ex) => ex.toUpperCase().includes(exam))) return false;
      if (q) {
        const hay = `${c.name} ${c.shortName} ${c.cityName} ${c.district} ${c.courses.join(' ')} ${c.exams.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [colleges, query, ownership, city, stream, exam, savedOnly, shortlistedSlugs]);

  const visibleColleges = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );
  const overflowColleges = useMemo(
    () => filtered.slice(visibleCount),
    [filtered, visibleCount],
  );

  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; clear: () => void }> = [];
    if (ownership !== 'All') chips.push({ key: 'own', label: ownership, clear: () => setOwnership('All') });
    if (!lockCity && city) chips.push({ key: 'city', label: city, clear: () => setCity('') });
    if (stream) chips.push({ key: 'stream', label: stream.toUpperCase(), clear: () => setStream('') });
    if (exam) chips.push({ key: 'exam', label: exam, clear: () => setExam('') });
    if (query.trim()) chips.push({ key: 'q', label: `"${query.trim()}"`, clear: () => setQuery('') });
    if (savedOnly) chips.push({ key: 'saved', label: 'Saved', clear: () => setSavedOnly(false) });
    return chips;
  }, [ownership, lockCity, city, stream, exam, query, savedOnly]);

  const resetAll = () => {
    setQuery('');
    setOwnership('All');
    if (!lockCity) setCity('');
    setStream('');
    setExam('');
    setSavedOnly(false);
    setVisibleCount(pageSize);
  };

  return (
    <section aria-label={heading} className="space-y-4">
      <div className="card-editorial p-4 sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            <FilterIcon className="h-4 w-4 text-[#ff5522]" />
            <span>{heading}</span>
          </h2>
          <span className="num-mono rounded bg-[#fff3ee] px-2.5 py-1 text-xs font-medium text-[#ff5522]">
            {filtered.length} / {colleges.length} verified
          </span>
        </div>

        <div className="chip-scroll mb-3">
          {(
            [
              ['All', 'All Colleges'],
              ['Government', 'Government & INI'],
              ['Private', 'Private & Deemed'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setOwnership(val)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                ownership === val
                  ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#ff5522]'
                  : 'border border-transparent bg-[#f1f5f9] text-[#1e293b] hover:bg-[#e2e8f0]'
              }`}
            >
              {label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              savedOnly
                ? 'border border-[#ffcab8] bg-[#fff3ee] text-[#ff5522]'
                : 'border border-[#e2e8f0] bg-white text-[#1e293b] hover:bg-[#f1f5f9]'
            }`}
          >
            <BookmarkIcon className="h-3.5 w-3.5" filled={savedOnly} />
            <span>{savedOnly ? `Saved Only (${shortlistedSlugs.length})` : `Saved (${shortlistedSlugs.length})`}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label htmlFor="dir-search" className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Search college, course, or exam
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
              <input
                id="dir-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. NIT Rourkela, BTech, MBBS, OJEE..."
                className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-white pl-9 pr-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#ff5522] focus:outline-none"
              />
            </div>
          </div>

          {!lockCity && (
            <div>
              <label htmlFor="dir-city" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                City
              </label>
              <select
                id="dir-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
              >
                <option value="">All cities</option>
                {cities.map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
            </div>
          )}

          {streamOptions.length > 1 && (
            <div>
              <label htmlFor="dir-stream" className="mb-1.5 block text-xs font-semibold text-[#475569]">
                Stream
              </label>
              <select
                id="dir-stream"
                value={stream}
                onChange={(e) => setStream(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
              >
                <option value="">All streams</option>
                {streamOptions.map((st) => (
                  <option key={st} value={st}>
                    {st.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="dir-exam" className="mb-1.5 block text-xs font-semibold text-[#475569]">
              Entrance Exam
            </label>
            <select
              id="dir-exam"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 text-sm text-[#0f172a] focus:border-[#ff5522] focus:outline-none"
            >
              <option value="">All exams</option>
              {examOptions.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="chip-scroll mt-3 border-t border-[#f1f5f9] pt-2.5 text-xs">
            <span className="shrink-0 font-medium text-[#64748b]">Active filters:</span>
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-1 font-semibold text-[#ff5522] transition hover:bg-[#ffe4d9]"
              >
                <span>{chip.label}</span>
                <XIcon className="h-3 w-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="ml-1 shrink-0 font-semibold text-[#ff5522] hover:underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card-editorial p-6 text-center text-sm text-[#475569]">
          No colleges match your selected filters. Try resetting one or more filters.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleColleges.map((college) => (
              <CollegeCard
                key={college.slug}
                college={college}
                priorityCourses={priorityCourses}
                priorityExams={priorityExams}
              />
            ))}
          </div>

          {overflowColleges.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + pageSize)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-5 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
                >
                  <span>
                    Show More Colleges ({Math.min(pageSize, overflowColleges.length)} of {overflowColleges.length} remaining)
                  </span>
                </button>
              </div>

              {/* Compact crawlable directory index ensures 100% SSR link discovery for paginated results */}
              <nav
                aria-label="Additional matching colleges"
                className="card-editorial bg-[#f8fafc] p-4"
              >
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#64748b]">
                  More Verified Institutions ({overflowColleges.length})
                </div>
                <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-xs sm:grid-cols-2 lg:grid-cols-3">
                  {overflowColleges.map((c) => (
                    <li key={c.slug} className="truncate">
                      <Link
                        href={`/colleges/${c.slug}/`}
                        className="font-medium text-[#1e293b] hover:text-[#ff5522] hover:underline"
                      >
                        {c.name} ({c.cityName})
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}
        </>
      )}
    </section>
  );
}
