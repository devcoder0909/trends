'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { NewsCategory } from '@/lib/news';

export interface NewsCardData {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string;
  updatedAt: string;
  displayDate: string;
  summary: string;
  tags: string[];
  featured: boolean;
  readingMinutes: number;
  urlPath: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
}

const BADGE_CLASS: Record<NewsCategory, string> = {
  Boards: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  Exams: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  Colleges: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  Scholarships: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
};

const FILTER_TABS: Array<'All' | NewsCategory> = [
  'All',
  'Boards',
  'Exams',
  'Colleges',
  'Scholarships',
];

export function NewsIndexClient({ posts }: { posts: NewsCardData[] }) {
  const [activeCategory, setActiveCategory] = useState<'All' | NewsCategory>('All');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: posts.length };
    for (const post of posts) {
      map[post.category] = (map[post.category] ?? 0) + 1;
    }
    return map;
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory !== 'All' && post.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = `${post.title} ${post.summary} ${post.category} ${post.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, activeCategory, query]);

  return (
    <div className="space-y-5">
      {/* Category Filter Tabs + Search Box */}
      <div className="card-editorial flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter news by category"
          data-hscroll="true"
          className="chip-scroll"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#c2410c] bg-[#c2410c] text-white'
                    : 'border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`num-mono rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-[#475569]'
                  }`}
                >
                  {counts[tab] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative w-full sm:w-72">
          <span className="sr-only">Search education news</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CHSE, CBSE, admit card..."
            className="h-10 w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3.5 text-sm text-[#0f172a] placeholder:text-[#64748b] focus:border-[#c2410c] focus:bg-white focus:outline-none"
          />
        </label>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#475569]">
        <span>
          Showing <strong className="num-mono font-semibold text-[#0f172a]">{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'update' : 'updates'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </span>
        {(activeCategory !== 'All' || query.trim()) && (
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setQuery('');
            }}
            className="font-semibold text-[#c2410c] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, idx) => (
            <article key={post.slug} className="card-editorial-hover flex h-full flex-col overflow-hidden">
              {post.image && (
                <Link
                  href={post.urlPath}
                  className="block aspect-[16/9] w-full overflow-hidden border-b border-[#f1f5f9]"
                  style={post.imageBg ? { backgroundColor: post.imageBg } : undefined}
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    width={post.imageWidth || 1200}
                    height={post.imageHeight || 675}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding={idx === 0 ? 'sync' : 'async'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    className={`h-full w-full ${
                      post.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'
                    }`}
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className={`rounded-full border px-2.5 py-0.5 ${BADGE_CLASS[post.category]}`}>
                      {post.category}
                    </span>
                    {post.featured && (
                      <span className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[#0f172a]">
                        Featured
                      </span>
                    )}
                    <time dateTime={post.updatedAt} className="num-mono font-normal text-[#475569]">
                      {post.displayDate}
                    </time>
                  </div>

                  <h2 className="text-base font-semibold leading-snug text-[#0f172a]">
                    <Link href={post.urlPath} className="hover:text-[#c2410c] hover:underline">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                    {post.summary}
                  </p>

                  {post.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#f1f5f9] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#f1f5f9] pt-3 text-xs">
                  <span className="num-mono text-[#475569]">{post.readingMinutes} min read</span>
                  <Link
                    href={post.urlPath}
                    className="font-semibold text-[#c2410c] hover:underline"
                  >
                    Read Full Update &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card-editorial p-8 text-center">
          <p className="text-sm font-semibold text-[#0f172a]">No news posts match your filter yet.</p>
          <p className="mt-1 text-xs text-[#475569]">
            Try switching back to &ldquo;All&rdquo; or clearing your search term.
          </p>
        </div>
      )}
    </div>
  );
}
