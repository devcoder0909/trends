'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  groupSearchResults,
  runSmartSearch,
  type SearchIndexItem,
} from '@/lib/search/smart-search';
import { ArrowRightIcon, SearchIcon, XIcon } from './Icons';
import { SearchResultLogo } from './SearchResultLogo';

const QUICK_SUGGESTIONS: Array<{
  label: string;
  meta: string;
  href: string;
  k: 'exam' | 'board' | 'tool' | 'college';
  lg?: string;
}> = [
  { label: 'JEE Main 2027', meta: 'Exam · NTA', href: '/exams/jee-main-2027/', k: 'exam' },
  { label: 'NEET UG 2027', meta: 'Exam · NTA', href: '/exams/neet-ug-2027/', k: 'exam' },
  { label: 'CBSE Board Hub', meta: 'Board · Class 10 & 12', href: '/cbse-board/', k: 'board' },
  { label: 'Board % Calculator', meta: 'Tool · No OTP', href: '/tools/board-percentage-calculator/', k: 'tool' },
  { label: 'NIT Rourkela', meta: 'College · INI', href: '/colleges/nit-rourkela/', k: 'college', lg: '/images/colleges/nit-rourkela.webp' },
  { label: 'AIIMS Bhubaneswar', meta: 'College · INI', href: '/colleges/aiims-bhubaneswar/', k: 'college', lg: '/images/colleges/aiims-bhubaneswar.webp' },
];

let cachedHeroSearchIndex: SearchIndexItem[] | null = null;
let cachedHeroSearchPromise: Promise<SearchIndexItem[]> | null = null;

function loadHeroSearchIndex(): Promise<SearchIndexItem[]> {
  if (cachedHeroSearchIndex) return Promise.resolve(cachedHeroSearchIndex);
  if (!cachedHeroSearchPromise) {
    cachedHeroSearchPromise = fetch('/search-index.json', { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchIndexItem[]>;
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          cachedHeroSearchIndex = data;
          return data;
        }
        throw new Error('Empty search index');
      })
      .catch((err) => {
        cachedHeroSearchPromise = null;
        throw err;
      });
  }
  return cachedHeroSearchPromise;
}

export function HomeHeroSearch() {
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [items, setItems] = useState<SearchIndexItem[]>(() => cachedHeroSearchIndex ?? []);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setDebouncedQuery('');
      setActiveIdx(-1);
      return;
    }
    const timer = setTimeout(() => {
      setDebouncedQuery(trimmed);
      setActiveIdx(-1);
    }, 100);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setActiveIdx(-1);
        inputRef.current?.blur();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const ensureIndexLoaded = () => {
    if (cachedHeroSearchIndex) {
      if (items.length === 0) setItems(cachedHeroSearchIndex);
      setLoadFailed(false);
      return;
    }
    setLoading(true);
    setLoadFailed(false);
    void loadHeroSearchIndex()
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch(() => {
        setLoadFailed(true);
        setLoading(false);
      });
  };

  const results = useMemo(() => {
    const q = debouncedQuery.trim();
    if (!q || items.length === 0) return { flat: [] as SearchIndexItem[], groups: [] as Array<{ label: string; entries: SearchIndexItem[] }> };
    const ranked = runSmartSearch(items, q, { limit: 8 });
    const grouped = groupSearchResults(ranked);
    return {
      flat: grouped.flatMap((g) => g.entries.map((e) => e.item)),
      groups: grouped.map((g) => ({ label: g.label, entries: g.entries.map((e) => e.item) })),
    };
  }, [debouncedQuery, items]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = activeIdx >= 0 ? results.flat[activeIdx] : results.flat[0];
    if (target) {
      setOpen(false);
      router.push(target.u);
      return;
    }
    const trimmed = query.trim();
    setOpen(false);
    router.push(trimmed ? `/colleges/?q=${encodeURIComponent(trimmed)}` : '/colleges/');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setActiveIdx(-1);
      return;
    }
    if (!results.flat.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIdx((prev) => (prev + 1) % results.flat.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => (prev <= 0 ? results.flat.length - 1 : prev - 1));
    }
  };

  const hasListboxResults = Boolean(
    debouncedQuery &&
      !(loading && items.length === 0) &&
      !(loadFailed && items.length === 0) &&
      results.flat.length > 0,
  );
  const activeOptionId =
    open && hasListboxResults && activeIdx >= 0 && results.flat[activeIdx]
      ? `hero-search-option-${activeIdx}`
      : undefined;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        role="search"
        onSubmit={handleSubmit}
        toolname="search_education_hub_navigation"
        tooldescription="Search TrendingRightNow for colleges, entrance exams, CBSE and state school boards, scholarships, and interactive calculators."
        className="flex w-full items-center gap-2 rounded-2xl border border-[#e5dfd5] bg-[#fffefb] p-1.5 shadow-[0_4px_18px_rgba(32,21,21,0.06)] transition focus-within:border-[#ff4f00] focus-within:ring-2 focus-within:ring-[#ffcab8]/70"
      >
        <span className="pl-2.5 text-[#939084]" aria-hidden="true">
          <SearchIcon className="h-4 w-4 shrink-0" />
        </span>
        <input
          ref={inputRef}
          name="query"
          type="text"
          inputMode="search"
          toolparamdescription="Keywords for a college (e.g. KIIT, AIIMS, OUTR), entrance exam (JEE Main, NEET UG, OJEE), board (CBSE, CHSE), or calculator."
          value={query}
          onFocus={() => {
            setOpen(true);
            ensureIndexLoaded();
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            ensureIndexLoaded();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search colleges, JEE, NEET, CUET, CBSE, state boards, calculators..."
          aria-label="Quick search colleges, entrance exams, boards and calculators"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? (hasListboxResults ? 'hero-search-results' : 'hero-search-popup') : undefined}
          aria-activedescendant={activeOptionId}
          className="h-10 min-w-0 flex-1 bg-transparent text-base text-[#201515] placeholder:text-[#939084] focus:outline-none sm:text-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setDebouncedQuery('');
              setActiveIdx(-1);
              inputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#605d52] transition hover:bg-[#f8f4f0] hover:text-[#201515]"
          >
            <XIcon className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="submit"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-xl bg-[#ff4f00] px-4 text-xs font-semibold text-white transition hover:bg-[#d94300] sm:px-5"
        >
          <span>Search</span>
        </button>
      </form>

      {open &&
        (hasListboxResults ? (
          <div
            id="hero-search-results"
            role="listbox"
            aria-label="Search results"
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-[340px] space-y-2 overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
          >
            {results.groups.map((group, groupIdx) => {
              const groupLabelId = `hero-search-group-${groupIdx}`;
              return (
                <div key={group.label} role="group" aria-labelledby={groupLabelId} className="space-y-0.5">
                  <div
                    id={groupLabelId}
                    role="presentation"
                    className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]"
                  >
                    {group.label}
                  </div>
                  {group.entries.map((entry) => {
                    const idx = results.flat.indexOf(entry);
                    const isActive = idx === activeIdx;
                    return (
                      <Link
                        key={entry.u}
                        id={`hero-search-option-${idx}`}
                        prefetch={false}
                        href={entry.u}
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition ${
                          isActive ? 'bg-[#fff3ee] text-[#9a3412]' : 'text-[#0f172a] hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <SearchResultLogo item={entry} size="sm" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-semibold">{entry.t}</div>
                            {entry.s && <div className="truncate text-[11px] text-[#64748b]">{entry.s}</div>}
                          </div>
                        </div>
                        <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : (
          <div
            id="hero-search-popup"
            role="region"
            aria-label="Quick search suggestions"
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-[340px] overflow-y-auto rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
          >
            {!debouncedQuery ? (
              <div>
                <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.3px] text-[#475569]">
                  Popular Searches (Instant · No Login)
                </div>
                <div className="mt-1 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {QUICK_SUGGESTIONS.map((s) => (
                    <Link
                      key={s.href}
                      prefetch={false}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition hover:bg-[#fff3ee]"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <SearchResultLogo item={{ k: s.k, u: s.href, t: s.label, lg: s.lg }} size="xs" />
                        <span className="min-w-0 truncate font-semibold text-[#0f172a]">{s.label}</span>
                      </span>
                      <span className="shrink-0 text-[11px] text-[#64748b]">{s.meta}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : loading && items.length === 0 ? (
              <div role="status" aria-live="polite" className="px-3 py-4 text-center text-xs text-[#475569]">
                Loading search index...
              </div>
            ) : loadFailed && items.length === 0 ? (
              <div role="status" aria-live="polite" className="flex items-center justify-between gap-2 px-3 py-3 text-xs text-[#475569]">
                <span>Search index unavailable offline. Browse the full directory instead.</span>
                <Link
                  prefetch={false}
                  href={`/colleges/?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => setOpen(false)}
                  className="shrink-0 font-semibold text-[#c2410c] hover:underline"
                >
                  Open Directory
                </Link>
              </div>
            ) : (
              <div role="status" aria-live="polite" className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-xs text-[#475569]">
                <span>No exact match for &ldquo;{debouncedQuery}&rdquo;.</span>
                <Link
                  prefetch={false}
                  href={`/colleges/?q=${encodeURIComponent(debouncedQuery)}`}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 font-semibold text-[#c2410c] hover:underline"
                >
                  <span>Filter in Colleges</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </Link>
              </div>
            )}
          </div>
        ))}
    </div>
  );
}
