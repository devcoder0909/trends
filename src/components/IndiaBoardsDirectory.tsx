'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ALL_INDIA_BOARDS,
  BOARD_REGIONS,
  NATIONAL_AND_INTL_BOARDS,
  STATE_BOARDS_DIRECTORY,
  UT_BOARDS_DIRECTORY,
  type IndiaBoardJurisdiction,
  type IndiaRegion,
} from '@/lib/seo/india-boards';
import { ArrowRightIcon, ExternalLinkIcon, SearchIcon, XIcon } from './Icons';
import { BoardLogo } from './BoardLogo';

type BoardFilterKey = 'all' | 'national' | 'state' | 'ut' | 'class10' | 'class12';

const FILTER_CHIPS: Array<{ key: BoardFilterKey; label: string }> = [
  { key: 'all', label: 'All Boards' },
  { key: 'national', label: 'National Boards' },
  { key: 'state', label: 'State Boards' },
  { key: 'ut', label: 'Union Territories' },
  { key: 'class10', label: 'Class 10' },
  { key: 'class12', label: 'Class 12' },
];

function norm(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreBoardMatch(entry: IndiaBoardJurisdiction, rawQuery: string): number {
  const q = norm(rawQuery);
  if (!q) return 0;

  // Map Class 10 / 12 queries cleanly
  if (/^(class\s*)?10(th)?$/.test(q) || q === 'sslc' || q === 'ssc' || q === 'hsc odisha' || q === 'matric') {
    if (q === 'class 10' || q === '10' || q === '10th') {
      return entry.classes.includes('10') ? (entry.category === 'national' ? 120 : 100) : 0;
    }
  }
  if (/^(class\s*)?12(th)?$/.test(q)) {
    return entry.classes.includes('12') ? (entry.category === 'national' ? 120 : 100) : 0;
  }

  const nameNorm = norm(entry.name);
  const aliasNorms = entry.aliases.map(norm);
  const boardNames = entry.boards.map((b) => norm(`${b.name} ${b.shortName} ${b.level}`)).join(' ');
  const hay = `${nameNorm} ${aliasNorms.join(' ')} ${boardNames} ${norm(entry.summary)}`;
  const tokens = q.split(' ').filter(Boolean);

  if (!tokens.every((t) => hay.includes(t))) return 0;

  let score = 0;
  if (nameNorm === q || aliasNorms.includes(q)) score += 300;
  else if (nameNorm.startsWith(q) || aliasNorms.some((a) => a.startsWith(q))) score += 200;
  else if (tokens.every((t) => nameNorm.includes(t) || aliasNorms.some((a) => a.includes(t)))) score += 140;
  else if (tokens.every((t) => boardNames.includes(t))) score += 100;
  else score += 50;

  if (entry.category === 'national') score += 20;
  if (entry.detailHref) score += 10;
  return score;
}

function getBoardHref(entry: IndiaBoardJurisdiction): string {
  return entry.detailHref || `#board-${entry.id}`;
}

function matchesBoardFilter(entry: IndiaBoardJurisdiction, filter: BoardFilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'national') return entry.category === 'national' || entry.category === 'international';
  if (filter === 'state') return entry.category === 'state';
  if (filter === 'ut') return entry.category === 'ut';
  if (filter === 'class10') return entry.classes.includes('10');
  if (filter === 'class12') return entry.classes.includes('12');
  return true;
}

export function IndiaBoardsDirectory() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<BoardFilterKey>('all');
  const [activeRegion, setActiveRegion] = useState<'all' | IndiaRegion>('all');
  const [sortAZ, setSortAZ] = useState(true);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setDebouncedQuery('');
      return;
    }
    const id = setTimeout(() => setDebouncedQuery(trimmed), 100);
    return () => clearTimeout(id);
  }, [query]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const searchSuggestions = useMemo(() => {
    const q = debouncedQuery.trim();
    if (!q) return [];
    const results: Array<{ entry: IndiaBoardJurisdiction; label: string; sub: string; href: string; score: number }> = [];
    for (const entry of ALL_INDIA_BOARDS) {
      const score = scoreBoardMatch(entry, q);
      if (score <= 0) continue;

      const ql = norm(q);
      // Special precision: "icse" opens ICSE guide; "isc" opens ISC guide
      if (entry.id === 'cisce' && ql === 'isc') {
        results.push({
          entry,
          label: 'CISCE ISC (Class 12)',
          sub: 'All India · Class 12',
          href: '/boards/isc/',
          score: score + 50,
        });
        continue;
      }
      if (entry.id === 'cisce' && ql === 'icse') {
        results.push({
          entry,
          label: 'CISCE ICSE (Class 10)',
          sub: 'All India · Class 10',
          href: '/boards/icse/',
          score: score + 50,
        });
        continue;
      }

      const shortBoards = entry.boards.map((b) => b.shortName).join(' + ');
      results.push({
        entry,
        label: entry.category === 'national' || entry.category === 'international'
          ? entry.name
          : `${entry.name} — ${shortBoards}`,
        sub: `${entry.category === 'national' ? 'National Board' : entry.category === 'international' ? 'International Curriculum' : entry.category === 'ut' ? 'Union Territory' : entry.region} · Class ${entry.classes.join(' & ')}`,
        href: getBoardHref(entry),
        score,
      });
    }
    results.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
    return results.slice(0, 8);
  }, [debouncedQuery]);

  const visibleBoards = useMemo(() => {
    let list = ALL_INDIA_BOARDS.filter((b) => matchesBoardFilter(b, activeFilter));
    if (activeRegion !== 'all') {
      list = list.filter((b) => b.region === activeRegion);
    }
    if (sortAZ) {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [activeFilter, activeRegion, sortAZ]);

  const nationalCards = NATIONAL_AND_INTL_BOARDS.filter((b) => b.category === 'national');
  const intlCards = NATIONAL_AND_INTL_BOARDS.filter((b) => b.category === 'international');

  return (
    <div className="space-y-8">
      {/* Smart Board Search + Quick Filter Controls */}
      <div className="space-y-3">
        <div ref={wrapperRef} className="relative max-w-2xl">
          <div className="flex h-11 items-center overflow-hidden rounded-xl border border-[#cbd5e1] bg-white px-3 shadow-xs focus-within:border-[#f35514]">
            <SearchIcon className="h-4 w-4 shrink-0 text-[#64748b]" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              aria-label="Search your board, state or examination"
              placeholder="Search your board, state or examination..."
              className="w-full bg-transparent px-2.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear board search"
                onClick={() => {
                  setQuery('');
                  setDebouncedQuery('');
                  inputRef.current?.focus();
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0f172a]"
              >
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {dropdownOpen && debouncedQuery.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Board search suggestions"
              className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-[380px] overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
            >
              {searchSuggestions.length > 0 ? (
                searchSuggestions.map((res) => (
                  <Link
                    prefetch={false}
                    key={`${res.entry.id}-${res.href}-${res.label}`}
                    href={res.href}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 transition hover:bg-[#fff3ee]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <BoardLogo id={res.entry.id} name={res.entry.name} size="xs" />
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-semibold text-[#0f172a]">{res.label}</div>
                        <div className="truncate text-[11px] text-[#64748b]">{res.sub}</div>
                      </div>
                    </div>
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#c2410c]" />
                  </Link>
                ))
              ) : (
                <div className="p-3.5 text-center text-xs text-[#475569]">
                  No boards matched &ldquo;{debouncedQuery}&rdquo;. Try CBSE, ICSE, ISC, NIOS, Odisha, Maharashtra, Bihar, UP Board, Karnataka, or Class 10.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-1.5 pb-0.5">
          {FILTER_CHIPS.map((chip) => {
            const active = activeFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setActiveFilter(chip.key)}
                className={`inline-flex h-8 shrink-0 items-center rounded-full border px-3 text-xs font-semibold transition ${
                  active
                    ? 'border-[#f35514] bg-[#c2410c] text-white'
                    : 'border-[#e2e8f0] bg-white text-[#334155] hover:border-[#ffcab8] hover:text-[#c2410c]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 2: Popular National Boards (+ clearly distinguished International Curricula) */}
      <section id="national-boards" aria-label="Popular National Education Boards" className="space-y-4 scroll-mt-24">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            Popular National Boards in India
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Recognized nationwide across Indian states, Union Territories, central universities, and national entrance exams.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {nationalCards.map((board) => (
            <div key={board.id} id={`board-${board.id}`} className="card-editorial-hover flex flex-col justify-between p-4 sm:p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="rounded border border-[#ffcab8] bg-[#fff3ee] px-2 py-0.5 text-[#c2410c]">
                    National Board
                  </span>
                  <span className="num-mono rounded bg-[#f1f5f9] px-2 py-0.5 text-[#475569]">
                    Class {board.classes.join(' & ')}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <BoardLogo id={board.id} name={board.name} size="md" priority />
                  <h3 className="text-base font-semibold text-[#0f172a]">{board.name}</h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">{board.summary}</p>
                <div className="mt-2.5 space-y-1 text-xs text-[#334155]">
                  {board.boards.map((auth) => (
                    <div key={auth.shortName} className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium">{auth.shortName} ({auth.level})</span>
                      <a
                        href={auth.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-0.5 text-[#c2410c] hover:underline"
                      >
                        <span>{auth.officialDomain}</span>
                        <ExternalLinkIcon className="h-3 w-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#f1f5f9] pt-3">
                {board.detailHref && (
                  <Link
                    prefetch={false}
                    href={board.detailHref}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#c2410c] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
                  >
                    <span>Open Guide</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>
                )}
                {board.id === 'cisce' && (
                  <Link
                    prefetch={false}
                    href="/boards/isc/"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]"
                  >
                    <span>ISC Class 12</span>
                  </Link>
                )}
                {board.id === 'cbse' && (
                  <Link
                    prefetch={false}
                    href="/cbse-board/"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]"
                  >
                    <span>Full 2027 Hub</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* International Curricula (clearly separated — NOT classified as Indian state boards) */}
        <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#e0f2fe] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0369a1]">
              International Curricula
            </span>
            <span className="text-xs text-[#475569]">
              Global curriculum providers operating in India (not Indian state boards; AIU equivalence applies for Indian UG admissions).
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {intlCards.map((intl) => (
              <div key={intl.id} id={`board-${intl.id}`} className="flex items-start justify-between gap-3 rounded-lg border border-[#e2e8f0] bg-white p-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <BoardLogo id={intl.id} name={intl.name} size="sm" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0f172a]">{intl.name}</div>
                    <div className="mt-0.5 text-xs text-[#475569]">
                      {intl.boards[0].name} · {intl.boards[0].level}
                    </div>
                  </div>
                </div>
                <a
                  href={intl.boards[0].officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0369a1] hover:underline"
                >
                  <span>{intl.boards[0].officialDomain}</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Filterable Regional / Directory View (does not replace complete 28-state & 8-UT grid below) */}
      <section id="all-boards" aria-label="Filter Indian Boards by Region" className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              Browse Boards by Region &amp; Level ({visibleBoards.length})
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Filter across North, South, East, West, Central, and Northeast India or view alphabetically.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setSortAZ((v) => !v)}
              className="rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5 font-semibold text-[#0f172a] hover:border-[#ffcab8]"
            >
              Sort: {sortAZ ? 'A–Z' : 'Default'}
            </button>
          </div>
        </div>

        <div className="chip-scroll pb-0.5">
          <button
            type="button"
            onClick={() => setActiveRegion('all')}
            className={`inline-flex h-8 shrink-0 items-center rounded-full border px-3 text-xs font-medium transition ${
              activeRegion === 'all'
                ? 'border-[#0f172a] bg-[#0f172a] text-white'
                : 'border-[#e2e8f0] bg-white text-[#334155] hover:border-[#cbd5e1]'
            }`}
          >
            All Regions
          </button>
          {BOARD_REGIONS.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setActiveRegion(region)}
              className={`inline-flex h-8 shrink-0 items-center rounded-full border px-3 text-xs font-medium transition ${
                activeRegion === region
                  ? 'border-[#0f172a] bg-[#0f172a] text-white'
                  : 'border-[#e2e8f0] bg-white text-[#334155] hover:border-[#cbd5e1]'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBoards.map((entry) => (
            <div key={entry.id} className="card-editorial flex flex-col justify-between p-3.5">
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-semibold">
                  <span className="uppercase tracking-wide text-[#64748b]">
                    {entry.category === 'national'
                      ? 'National'
                      : entry.category === 'international'
                        ? 'International'
                        : entry.category === 'ut'
                          ? 'Union Territory'
                          : entry.region}
                  </span>
                  <span className="num-mono rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[#334155]">
                    Class {entry.classes.join(' & ')}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <BoardLogo id={entry.id} name={entry.name} size="sm" />
                  <div className="min-w-0 text-sm font-semibold text-[#0f172a]">{entry.name}</div>
                </div>
                <div className="mt-1 space-y-0.5 text-xs text-[#475569]">
                  {entry.boards.map((b) => (
                    <div key={b.shortName} className="flex items-center justify-between gap-2">
                      <span className="truncate">{b.shortName}</span>
                      <a
                        href={b.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-[11px] font-medium text-[#c2410c] hover:underline"
                      >
                        {b.officialDomain}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              {entry.detailHref && (
                <Link
                  prefetch={false}
                  href={entry.detailHref}
                  className="mt-2.5 inline-flex items-center gap-1 border-t border-[#f1f5f9] pt-2 text-xs font-semibold text-[#c2410c] hover:underline"
                >
                  <span>View Board Guide</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Complete 28 Indian States Directory (always SSR-visible) */}
      <section id="states-directory" aria-label="All 28 Indian States Education Boards" className="space-y-3 scroll-mt-24">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            All 28 State Education Boards in India
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Verified current authorities including recent reorganizations (Assam ASSEB merger, Telangana TGBIE, Karnataka KSEAB) and official domains.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {STATE_BOARDS_DIRECTORY.map((st) => (
            <article key={st.id} id={`board-${st.id}`} className="card-editorial flex flex-col justify-between p-3.5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <BoardLogo id={st.id} name={st.name} size="sm" />
                    <h3 className="truncate text-[13px] font-semibold text-[#0f172a]">{st.name}</h3>
                  </div>
                  <span className="num-mono shrink-0 rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[10px] font-semibold text-[#334155]">
                    {st.classes.join(' & ')}
                  </span>
                </div>
                <div className="mt-1.5 space-y-1 text-xs text-[#475569]">
                  {st.boards.map((b) => (
                    <div key={b.shortName}>
                      <div className="font-medium text-[#1e293b]">{b.shortName}</div>
                      <a
                        href={b.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[11px] text-[#c2410c] hover:underline"
                      >
                        <span>{b.officialDomain}</span>
                        <ExternalLinkIcon className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              {st.detailHref && (
                <Link
                  prefetch={false}
                  href={st.detailHref}
                  className="mt-2 inline-flex items-center gap-1 border-t border-[#f1f5f9] pt-1.5 text-[11px] font-semibold text-[#c2410c] hover:underline"
                >
                  <span>Full Board Guide</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Complete 8 Union Territories Directory (always SSR-visible) */}
      <section id="ut-directory" aria-label="All 8 Union Territories Education Boards" className="space-y-3 scroll-mt-24">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            All 8 Union Territories (UTs) &amp; Applicable Boards
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            UTs without a separate local examination board are mapped to their verified CBSE, JKBOSE, or neighbouring state board affiliation pathway.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {UT_BOARDS_DIRECTORY.map((ut) => (
            <article key={ut.id} id={`board-${ut.id}`} className="card-editorial p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <BoardLogo id={ut.id} name={ut.name} size="sm" />
                  <h3 className="text-[13px] font-semibold leading-snug text-[#0f172a]">{ut.name}</h3>
                </div>
                <span className="num-mono shrink-0 rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[10px] font-semibold text-[#334155]">
                  {ut.classes.join(' & ')}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">{ut.summary}</p>
              <div className="mt-1.5 space-y-0.5 text-[11px]">
                {ut.boards.map((b) => (
                  <a
                    key={b.shortName}
                    href={b.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 pr-2 font-medium text-[#c2410c] hover:underline"
                  >
                    <span>{b.shortName}</span>
                    <ExternalLinkIcon className="h-2.5 w-2.5" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
