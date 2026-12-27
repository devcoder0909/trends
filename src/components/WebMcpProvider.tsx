'use client';

import { useEffect } from 'react';
import { runSmartSearch, type SearchIndexItem } from '@/lib/search/smart-search';
import type { WebMcpModelContext } from '@/types/webmcp';

interface CompactIndexCollege {
  slug: string;
  name: string;
  shortName?: string;
  cityName?: string;
  district?: string;
  ownership?: string;
  institutionType?: string;
  nirfSummary?: string | null;
  naacGrade?: string | null;
  feeSummary?: string | null;
  placementSummary?: string | null;
  exams?: string[];
  courses?: string[];
  officialWebsite?: string | null;
}

const STREAM_SYNONYMS: Record<string, string[]> = {
  engineering: ['b.tech', 'm.tech', 'b.e', 'engineering', 'polytechnic', 'diploma'],
  medical: ['mbbs', 'md', 'ms', 'bds', 'bams', 'bhms', 'medical', 'aiims', 'nursing'],
  management: ['mba', 'pgdm', 'bba', 'management'],
  law: ['llb', 'llm', 'law', 'clat'],
  pharmacy: ['pharm', 'pharmacy', 'b.pharm', 'd.pharm', 'm.pharm'],
  diploma: ['diploma', 'polytechnic'],
  science: ['b.sc', 'm.sc', 'science', 'research'],
  commerce: ['b.com', 'm.com', 'commerce'],
  arts: ['b.a', 'm.a', 'arts', 'humanities'],
  computer: ['bca', 'mca', 'computer', 'it'],
};

let cachedSearchIndex: SearchIndexItem[] | null = null;
let cachedCollegesIndex: CompactIndexCollege[] | null = null;

async function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (cachedSearchIndex) return cachedSearchIndex;
  const res = await fetch('/search-index.json', { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`Failed to load /search-index.json (${res.status})`);
  const data = (await res.json()) as unknown;
  cachedSearchIndex = Array.isArray(data) ? (data as SearchIndexItem[]) : [];
  return cachedSearchIndex;
}

async function loadCollegesIndex(): Promise<CompactIndexCollege[]> {
  if (cachedCollegesIndex) return cachedCollegesIndex;
  const res = await fetch('/colleges-index.json', { credentials: 'same-origin' });
  if (!res.ok) throw new Error(`Failed to load /colleges-index.json (${res.status})`);
  const data = (await res.json()) as unknown;
  if (Array.isArray(data)) {
    cachedCollegesIndex = data as CompactIndexCollege[];
  } else if (data && typeof data === 'object' && Array.isArray((data as { colleges?: unknown }).colleges)) {
    cachedCollegesIndex = (data as { colleges: CompactIndexCollege[] }).colleges;
  } else {
    cachedCollegesIndex = [];
  }
  return cachedCollegesIndex;
}

function getModelContext(): WebMcpModelContext | undefined {
  if (typeof document === 'undefined' || typeof navigator === 'undefined') return undefined;
  const docWithMc = document as unknown as { modelContext?: WebMcpModelContext };
  const navWithMc = navigator as unknown as { modelContext?: WebMcpModelContext };
  return docWithMc.modelContext ?? navWithMc.modelContext;
}

function mcpTextResult(data: Record<string, unknown>) {
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
  };
}

export function WebMcpProvider() {
  useEffect(() => {
    const mc = getModelContext();
    if (!mc || typeof mc.registerTool !== 'function') return;

    const controller = new AbortController();

    try {
      mc.registerTool<{ query?: string; limit?: number }>(
        {
          name: 'search_education_hub',
          title: 'Search TrendingRightNow Education Hub',
          description:
            'Search verified Indian colleges, entrance exams, CBSE and state school boards, scholarships, courses, calculators, and education news on TrendingRightNow.',
          inputSchema: {
            type: 'object',
            properties: {
              query: {
                type: 'string',
                description:
                  'Search keywords such as college name (KIIT, AIIMS, OUTR), exam (JEE Main, NEET UG, OJEE), board (CBSE, CHSE), or course (B.Tech, MBBS, Diploma).',
              },
              limit: {
                type: 'integer',
                minimum: 1,
                maximum: 15,
                description: 'Maximum number of ranked results to return (between 1 and 15, default 8).',
              },
            },
            required: ['query'],
            additionalProperties: false,
          },
          annotations: {
            readOnlyHint: true,
            idempotentHint: true,
            openWorldHint: false,
          },
          execute: async (args) => {
            const rawQuery = typeof args?.query === 'string' ? args.query.trim() : '';
            if (!rawQuery) {
              return mcpTextResult({ query: '', totalMatches: 0, results: [] });
            }
            const limit =
              typeof args?.limit === 'number' && Number.isFinite(args.limit)
                ? Math.min(Math.max(Math.round(args.limit), 1), 15)
                : 8;
            const pool = await loadSearchIndex();
            const entries = runSmartSearch(pool, rawQuery, { limit });
            return mcpTextResult({
              query: rawQuery,
              totalMatches: entries.length,
              results: entries.map(({ item, score, group }) => ({
                title: item.t,
                url: `https://trendingrightnow.online${item.u}`,
                path: item.u,
                category: group,
                type: item.k,
                subtitle: item.s ?? null,
                score,
              })),
            });
          },
        },
        { signal: controller.signal },
      );

      mc.registerTool<{
        stream?: string;
        city?: string;
        ownership?: 'Government' | 'Government-Aided' | 'Private';
        exam?: string;
        limit?: number;
      }>(
        {
          name: 'filter_colleges',
          title: 'Filter Verified Indian Colleges',
          description:
            'Filter verified colleges by stream or course, city or district, ownership, or accepted entrance examination, returning canonical URLs, fee summaries, NIRF ranks, and placement figures.',
          inputSchema: {
            type: 'object',
            properties: {
              stream: {
                type: 'string',
                description:
                  'Course or stream filter such as engineering, medical, management, law, diploma, pharmacy, b.tech, or mbbs.',
              },
              city: {
                type: 'string',
                description:
                  'City or district name such as Bhubaneswar, Cuttack, Rourkela, Sambalpur, or Berhampur.',
              },
              ownership: {
                type: 'string',
                enum: ['Government', 'Government-Aided', 'Private'],
                description: 'Institution ownership type.',
              },
              exam: {
                type: 'string',
                description:
                  'Accepted entrance exam such as JEE Main, NEET UG, OJEE, GATE, CAT, or CLAT.',
              },
              limit: {
                type: 'integer',
                minimum: 1,
                maximum: 20,
                description: 'Maximum number of matching colleges to return (between 1 and 20, default 10).',
              },
            },
            additionalProperties: false,
          },
          annotations: {
            readOnlyHint: true,
            idempotentHint: true,
            openWorldHint: false,
          },
          execute: async (args) => {
            const colleges = await loadCollegesIndex();
            const streamFilter = typeof args?.stream === 'string' ? args.stream.trim().toLowerCase() : '';
            const cityFilter = typeof args?.city === 'string' ? args.city.trim().toLowerCase() : '';
            const ownershipFilter =
              typeof args?.ownership === 'string' ? args.ownership.trim().toLowerCase() : '';
            const examFilter = typeof args?.exam === 'string' ? args.exam.trim().toLowerCase() : '';
            const limit =
              typeof args?.limit === 'number' && Number.isFinite(args.limit)
                ? Math.min(Math.max(Math.round(args.limit), 1), 20)
                : 10;

            const streamTokens = streamFilter
              ? [streamFilter, ...(STREAM_SYNONYMS[streamFilter] || [])]
              : [];

            const matched = colleges.filter((c) => {
              if (cityFilter) {
                const cityHay = `${c.cityName || ''} ${c.district || ''}`.toLowerCase();
                if (!cityHay.includes(cityFilter)) return false;
              }
              if (ownershipFilter && (c.ownership || '').toLowerCase() !== ownershipFilter) {
                return false;
              }
              if (examFilter) {
                const examsHay = (c.exams || []).join(' ').toLowerCase();
                if (!examsHay.includes(examFilter)) return false;
              }
              if (streamTokens.length > 0) {
                const coursesHay = `${(c.courses || []).join(' ')} ${c.name || ''} ${c.institutionType || ''}`.toLowerCase();
                if (!streamTokens.some((tok) => coursesHay.includes(tok))) return false;
              }
              return true;
            });

            return mcpTextResult({
              totalMatches: matched.length,
              returned: Math.min(matched.length, limit),
              colleges: matched.slice(0, limit).map((c) => ({
                slug: c.slug,
                name: c.name,
                shortName: c.shortName ?? c.name,
                city: c.cityName ?? null,
                district: c.district ?? null,
                ownership: c.ownership ?? null,
                institutionType: c.institutionType ?? null,
                nirfSummary: c.nirfSummary ?? null,
                naacGrade: c.naacGrade ?? null,
                feeSummary: c.feeSummary ?? null,
                placementSummary: c.placementSummary ?? null,
                exams: c.exams ?? [],
                courses: c.courses ?? [],
                url: `https://trendingrightnow.online/colleges/${c.slug}/`,
              })),
            });
          },
        },
        { signal: controller.signal },
      );
    } catch {
      // Ignore WebMCP registration errors on partial or unsupported browser implementations
    }

    return () => controller.abort();
  }, []);

  return null;
}
