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

  const resetAll = () => {
    setQuery('');
    setOwnership('All');
    if (!lockCity) setCity('');
    setStream('');
    setExam('');
    setSavedOnly(false);
  };

  return (
    <section aria-label={heading} className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">{heading}</h2>
          <span className="text-sm font-medium text-slate-600">
            Showing {filtered.length} of {colleges.length} verified colleges
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <label htmlFor="dir-search" className="mb-1 block text-xs font-semibold text-slate-600">
              Search college, course, or exam
            </label>
            <input
              id="dir-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. NIT Rourkela, BTech, MBBS, OJEE..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="dir-own" className="mb-1 block text-xs font-semibold text-slate-600">
              Ownership
            </label>
            <select
              id="dir-own"
              value={ownership}
              onChange={(e) => setOwnership(e.target.value as 'All' | 'Government' | 'Private')}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
            >
              <option value="All">All (Govt &amp; Private)</option>
              <option value="Government">Government</option>
              <option value="Private">Private / Deemed</option>
            </select>
          </div>

          {!lockCity && (
            <div>
              <label htmlFor="dir-city" className="mb-1 block text-xs font-semibold text-slate-600">
                City
              </label>
              <select
                id="dir-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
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
            <label htmlFor="dir-stream" className="mb-1 block text-xs font-semibold text-slate-600">
              Stream
            </label>
            <select
              id="dir-stream"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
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
            <label htmlFor="dir-exam" className="mb-1 block text-xs font-semibold text-slate-600">
              Entrance Exam
            </label>
            <select
              id="dir-exam"
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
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

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                savedOnly
                  ? 'border-amber-400 bg-amber-50 text-amber-900'
                  : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {savedOnly ? `Saved Only (${shortlistedSlugs.length})` : `Filter Saved (${shortlistedSlugs.length})`}
            </button>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            Reset all filters
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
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
