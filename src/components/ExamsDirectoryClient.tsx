'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { ExamCategory, ExamStatus } from '@/lib/exams';
import { ExamLogo } from './ExamLogo';
import { ChevronDownIcon, SearchIcon } from './Icons';

export interface ExamDirectoryCard {
  slug: string;
  name: string;
  shortName: string;
  category: ExamCategory;
  conductingBody: string;
  level: 'National' | 'State';
  status: ExamStatus;
  nextKeyDate: string;
  quickAnswer: string;
  hasCollegesSpoke: boolean;
}

const CATEGORIES: Array<'All' | ExamCategory> = [
  'All',
  'Engineering',
  'Medical',
  'Law',
  'Management',
  'Boards',
  'CUET & UG',
  'Govt',
];

const STATUSES: Array<'All' | ExamStatus> = [
  'All',
  'Registration Open',
  'Admit Card Out',
  'Exam Ongoing',
  'Result Awaited',
  'Upcoming',
];

export const EXAM_STATUS_BADGE: Record<ExamStatus, string> = {
  'Registration Open': 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  'Admit Card Out': 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  'Exam Ongoing': 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  'Result Awaited': 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
  Upcoming: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
};

export function ExamsDirectoryClient({ exams }: { exams: ExamDirectoryCard[] }) {
  const [category, setCategory] = useState<'All' | ExamCategory>('All');
  const [status, setStatus] = useState<'All' | ExamStatus>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exams.filter((exam) => {
      if (category !== 'All' && exam.category !== category) return false;
      if (status !== 'All' && exam.status !== status) return false;
      if (!q) return true;
      return `${exam.name} ${exam.shortName} ${exam.conductingBody} ${exam.category} ${exam.nextKeyDate}`
        .toLowerCase()
        .includes(q);
    });
  }, [exams, category, status, query]);

  return (
    <div className="space-y-5">
      {/* Filter Controls */}
      <div className="card-editorial space-y-3 p-4">
        <div
          role="tablist"
          aria-label="Filter exams by category"
          className="flex flex-wrap gap-1.5 sm:gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#c2410c] bg-[#c2410c] text-white'
                    : 'border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="exam-status-filter" className="shrink-0 text-xs font-semibold text-[#475569]">
              Status:
            </label>
            <div className="relative">
              <select
                id="exam-status-filter"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'All' | ExamStatus)}
                className="h-10 appearance-none rounded-lg border border-[#e2e8f0] bg-white py-0 pl-3 pr-8 text-xs font-semibold leading-normal text-[#0f172a] focus:border-[#f35514] focus:outline-none"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All Statuses' : st}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#475569]" />
            </div>
          </div>

          <label className="relative block w-full sm:max-w-md sm:flex-1">
            <span className="sr-only">Search national and state exams</span>
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search JEE, NEET, CUET, GATE, CLAT, OJEE..."
              className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] pl-9 pr-3.5 text-sm text-[#0f172a] placeholder:text-[#64748b] focus:border-[#f35514] focus:bg-white focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* Count & Clear */}
      <div className="flex items-center justify-between text-xs text-[#475569]">
        <span>
          Showing <strong className="num-mono font-semibold text-[#0f172a]">{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'exam' : 'exams'}
        </span>
        {(category !== 'All' || status !== 'All' || query.trim()) && (
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setStatus('All');
              setQuery('');
            }}
            className="font-semibold text-[#c2410c] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Cards */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exam) => (
            <article key={exam.slug} className="card-editorial-hover flex h-full flex-col justify-between p-5">
              <div>
                <div className="mb-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                  <span className={`rounded-full border px-2.5 py-0.5 ${EXAM_STATUS_BADGE[exam.status]}`}>
                    {exam.status}
                  </span>
                  <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[#0f172a]">
                    {exam.category}
                  </span>
                  <span className="rounded-full bg-[#f8fafc] px-2 py-0.5 text-[#475569]">
                    {exam.level}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <ExamLogo slug={exam.slug} name={exam.shortName} size="md" />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold leading-snug text-[#0f172a]">
                      <Link href={`/exams/${exam.slug}/`} className="hover:text-[#c2410c] hover:underline">
                        {exam.shortName}
                      </Link>
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-[#475569]">{exam.conductingBody}</p>
                  </div>
                </div>

                <div className="mt-3 rounded-lg border border-[#f1f5f9] bg-[#f8fafc] px-3 py-2 text-xs">
                  <div className="text-[11px] font-medium text-[#475569]">Next Key Date</div>
                  <div className="num-mono mt-0.5 font-semibold text-[#0f172a]">{exam.nextKeyDate}</div>
                </div>

                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                  {exam.quickAnswer}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1f5f9] pt-3 text-xs font-semibold">
                <div className="flex flex-wrap gap-2.5">
                  <Link href={`/exams/${exam.slug}/dates/`} className="text-[#475569] hover:text-[#c2410c]">
                    Dates
                  </Link>
                  <Link href={`/exams/${exam.slug}/syllabus/`} className="text-[#475569] hover:text-[#c2410c]">
                    Syllabus
                  </Link>
                  <Link
                    href={exam.hasCollegesSpoke ? `/exams/${exam.slug}/accepting-colleges/` : `/exams/${exam.slug}/cutoff/`}
                    className="text-[#475569] hover:text-[#c2410c]"
                  >
                    {exam.hasCollegesSpoke ? 'Colleges' : 'Cutoffs'}
                  </Link>
                </div>
                <Link href={`/exams/${exam.slug}/`} className="text-[#c2410c] hover:underline">
                  Full Hub &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card-editorial p-8 text-center">
          <p className="text-sm font-semibold text-[#0f172a]">No exams match those filters yet.</p>
          <p className="mt-1 text-xs text-[#475569]">
            Switch category or status back to &ldquo;All&rdquo; to browse every live exam hub.
          </p>
        </div>
      )}
    </div>
  );
}
