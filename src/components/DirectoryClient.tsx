'use client';

import React, { useMemo, useState } from 'react';
import { useDirectory, type CompactCollegeInfo } from './DirectoryProvider';
import { CollegeCard } from './CollegeCard';

interface Props {
  colleges: CompactCollegeInfo[];
  heading?: string;
  lockCity?: string;
}

const EXAM_OPTIONS = ['JEE', 'OJEE', 'NEET', 'CAT', 'SAMS'];
const STREAM_OPTIONS = ['engineering', 'btech', 'medical', 'mba', 'mca', 'bca', 'bsc', 'autonomous'];

export function DirectoryClient({ colleges, heading = 'Search & Filter Colleges', lockCity }: Props) {
  const { shortlistedSlugs } = useDirectory();
  const [query, setQuery] = useState('');
  const [ownership, setOwnership] = useState<'All' | 'Government' | 'Private'>('All');
  const [city, setCity] = useState(lockCity || '');
  const [stream, setStream] = useState('');
  const [exam, setExam] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const cities = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.cityName))).sort(),
    [colleges],
  );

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
  };

  return (
    <section aria-label={heading} className="space-y-5">
      <div className="card-editorial p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-normal tracking-[-0.01em] text-[#0a0b0d] sm:text-xl">{heading}</h2>
          <span className="num-mono rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-medium text-[#0a0b0d]">
            {filtered.length} / {colleges.length} verified
          </span>
        </div>

        {/* Quick Ownership Pills */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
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
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                ownership === val
                  ? 'bg-[#0052ff] text-white'
                  : 'bg-[#eef0f3] text-[#0a0b0d] hover:bg-[#dee1e6]'
              }`}
            >
              {label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              savedOnly
                ? 'bg-[#0a0b0d] text-white'
                : 'border border-[#dee1e6] bg-white text-[#0a0b0d] hover:bg-[#f7f7f7]'
            }`}
          >
            {savedOnly ? `Saved Only (${shortlistedSlugs.length})` : `Saved (${shortlistedSlugs.length})`}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label htmlFor="dir-search" className="mb-1 block text-xs font-semibold text-[#5b616e]">
              Search college, course, or exam
            </label>
            <input
              id="dir-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. NIT Rourkela, BTech, MBBS, OJEE..."
              className="w-full rounded-full border border-[#dee1e6] bg-[#f7f7f7] px-4 py-2 text-sm text-[#0a0b0d] placeholder:text-[#7c828a] focus:border-[#0052ff] focus:bg-white focus:outline-none"
            />
          </div>

          {!lockCity && (
            <div>
              <label htmlFor="dir-city" className="mb-1 block text-xs font-semibold text-[#5b616e]">
                City
              </label>
              <select
                id="dir-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-full border border-[#dee1e6] bg-white px-4 py-2 text-sm text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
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

          <div>
            <label htmlFor="dir-stream" className="mb-1 block text-xs font-semibold text-[#5b616e]">
              Stream
            </label>
            <select
              id="dir-stream"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full rounded-full border border-[#dee1e6] bg-white px-4 py-2 text-sm text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
            >
              <option value="">All streams</option>
              {STREAM_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dir-exam" className="mb-1 block text-xs font-semibold text-[#5b616e]">
              Entrance Exam
            </label>
            <select
              id="dir-exam"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="w-full rounded-full border border-[#dee1e6] bg-white px-4 py-2 text-sm text-[#0a0b0d] focus:border-[#0052ff] focus:outline-none"
            >
              <option value="">All exams</option>
              {EXAM_OPTIONS.map((ex) => (
                <option key={ex} value={ex}>
                  {ex}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#eef0f3] pt-3 text-xs">
            <span className="font-medium text-[#7c828a]">Active filters:</span>
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0f3] px-3 py-1 font-semibold text-[#0a0b0d] transition hover:bg-[#dee1e6]"
              >
                <span>{chip.label}</span>
                <span aria-hidden="true" className="text-[#5b616e]">&times;</span>
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="ml-1 font-semibold text-[#0052ff] hover:underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card-editorial p-8 text-center text-sm text-[#5b616e]">
          No colleges match your selected filters. Try resetting one or more filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((college) => (
            <CollegeCard key={college.slug} college={college} />
          ))}
        </div>
      )}
    </section>
  );
}
