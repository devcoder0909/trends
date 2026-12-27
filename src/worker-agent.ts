export const SITE_ORIGIN = 'https://trendingrightnow.online';
export const CONTENT_SIGNAL_VALUE = 'search=yes, ai-input=yes, ai-train=yes';

/** Mirrors public/_redirects so run_worker_first preserves all 301 canonical redirects. */
export const WORKER_REDIRECTS: Readonly<Record<string, string>> = {
  '/odisha-college-scholarships': '/ossp-odisha-scholarship-portal/',
  '/odisha-college-scholarships/': '/ossp-odisha-scholarship-portal/',
  '/chse-odisha-board': '/chse-board/',
  '/chse-odisha-board/': '/chse-board/',
  '/compare/kiit-vs-soa': '/compare/kiit-vs-soa-university/',
  '/compare/kiit-vs-soa/': '/compare/kiit-vs-soa-university/',
  '/best-diploma-colleges-in-bhubaneswar': '/top-diploma-colleges-in-bhubaneswar/',
  '/best-diploma-colleges-in-bhubaneswar/': '/top-diploma-colleges-in-bhubaneswar/',
  '/btech-colleges-bhubaneswar': '/btech/bhubaneswar/',
  '/btech-colleges-bhubaneswar/': '/btech/bhubaneswar/',
  '/mba-colleges-bhubaneswar': '/mba/bhubaneswar/',
  '/mba-colleges-bhubaneswar/': '/mba/bhubaneswar/',
  '/bca-colleges-bhubaneswar': '/bca/bhubaneswar/',
  '/bca-colleges-bhubaneswar/': '/bca/bhubaneswar/',
  '/mca-colleges-bhubaneswar': '/mca/bhubaneswar/',
  '/mca-colleges-bhubaneswar/': '/mca/bhubaneswar/',
  '/engineering-colleges-cuttack': '/engineering/cuttack/',
  '/engineering-colleges-cuttack/': '/engineering/cuttack/',
  '/engineering-colleges-rourkela': '/engineering/rourkela/',
  '/engineering-colleges-rourkela/': '/engineering/rourkela/',
  '/engineering-colleges-sambalpur': '/engineering/sambalpur/',
  '/engineering-colleges-sambalpur/': '/engineering/sambalpur/',
  '/engineering-colleges-berhampur': '/engineering/berhampur/',
  '/engineering-colleges-berhampur/': '/engineering/berhampur/',
};

export type AssetFetcher = (pathname: string) => Promise<Response>;

interface CompactSearchItem {
  t: string;
  u: string;
  k: string;
  s?: string;
  sn?: string;
  ow?: string;
  q?: string;
  a?: string[];
  r?: boolean;
}

interface CompactCollegeJson {
  slug: string;
  name: string;
  shortName: string;
  cityName: string;
  district?: string;
  ownership: string;
  institutionType: string;
  naacGrade?: string;
  nirfSummary?: string;
  feeSummary?: string;
  placementSummary?: string;
  exams: string[];
  courses: string[];
  officialWebsite?: string;
}

function decodeEntities(raw: string): string {
  return raw
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&rarr;/g, '->')
    .replace(/&larr;/g, '<-')
    .replace(/&ndash;/g, '-')
    .replace(/&mdash;/g, '--')
    .replace(/&ge;/g, '>=')
    .replace(/&le;/g, '<=')
    .replace(/&#(\d+);/g, (_m, n) => {
      const code = Number(n);
      return Number.isFinite(code) && code >= 32 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    });
}

function stripAllTags(raw: string): string {
  return decodeEntities(raw.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function parseQualityFactor(header: string, targetMime: string): number {
  const parts = header.toLowerCase().split(',');
  let best = -1;
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const segments = trimmed.split(';').map((s) => s.trim());
    const mime = segments[0];
    if (mime !== targetMime) continue;
    let q = 1;
    for (let i = 1; i < segments.length; i++) {
      if (segments[i].startsWith('q=')) {
        const parsed = Number(segments[i].slice(2));
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) q = parsed;
      }
    }
    if (q > best) best = q;
  }
  return best;
}

export function wantsMarkdownResponse(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const mdQ = parseQualityFactor(acceptHeader, 'text/markdown');
  if (mdQ <= 0) return false;
  const htmlQ = parseQualityFactor(acceptHeader, 'text/html');
  return htmlQ < 0 || mdQ >= htmlQ;
}

export function resolveMarkdownTargetPath(pathname: string): string | null {
  if (!pathname.endsWith('.md')) return null;
  if (pathname === '/index.md') return '/';
  if (pathname.endsWith('/index.md')) {
    return pathname.slice(0, -'index.md'.length) || '/';
  }
  const base = pathname.slice(0, -3).replace(/\/+$/, '');
  return base ? `${base}/` : '/';
}

export function buildAlternateMarkdownPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/index.md';
  const clean = pathname.replace(/\/+$/, '');
  return `${clean || ''}.md`;
}

function convertHtmlTableToMarkdown(tableHtml: string): string {
  const rows: string[][] = [];
  for (const trMatch of tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells: string[] = [];
    for (const cellMatch of trMatch[1].matchAll(/<(t[hd])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const cellText = stripAllTags(cellMatch[2]).replace(/\|/g, '\\|');
      cells.push(cellText || '-');
    }
    if (cells.length > 0) rows.push(cells);
  }
  if (rows.length === 0) return '';
  const colCount = Math.max(...rows.map((r) => r.length));
  const normalizeRow = (r: string[]) =>
    `| ${Array.from({ length: colCount }, (_, i) => r[i] ?? '').join(' | ')} |`;
  const header = normalizeRow(rows[0]);
  const separator = `| ${Array.from({ length: colCount }, () => '---').join(' | ')} |`;
  const body = rows.slice(1).map(normalizeRow);
  return `\n\n${[header, separator, ...body].join('\n')}\n\n`;
}

/**
 * Extracts a clean, content-equivalent Markdown document from pre-rendered Next.js HTML.
 */
export function htmlToCleanMarkdown(
  html: string,
  pagePath: string,
): { markdown: string; title: string; canonical: string; estimatedTokens: number } {
  const title =
    stripAllTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '') ||
    `TrendingRightNow (${pagePath})`;
  const description = stripAllTags(
    html.match(/<meta\s+[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1] ||
      html.match(/<meta\s+[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i)?.[1] ||
      '',
  );
  const canonical =
    html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i)?.[1]?.trim() ||
    `${SITE_ORIGIN}${pagePath}`;

  let fragment =
    html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ||
    html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ||
    html;

  // Drop scripts, styles, SVGs, and interactive-only buttons
  fragment = fragment
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<nav\b[^>]*aria-label=["']Breadcrumb["'][^>]*>[\s\S]*?<\/nav>/gi, ' ');

  // Convert structured tables before stripping container tags
  fragment = fragment.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (tbl) =>
    convertHtmlTableToMarkdown(tbl),
  );

  // Convert anchors to Markdown links cleanly
  fragment = fragment.replace(
    /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
    (_m, rawHref: string, inner: string) => {
      const text = stripAllTags(inner);
      if (!text || /^javascript:/i.test(rawHref)) return text;
      const href = rawHref.startsWith('/') ? `${SITE_ORIGIN}${rawHref}` : rawHref;
      return `[${text}](${href})`;
    },
  );

  // Convert headings and block elements linearly
  fragment = fragment
    .replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, (_m, c: string) => `\n\n# ${stripAllTags(c)}\n\n`)
    .replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, (_m, c: string) => `\n\n## ${stripAllTags(c)}\n\n`)
    .replace(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi, (_m, c: string) => `\n\n### ${stripAllTags(c)}\n\n`)
    .replace(/<h4\b[^>]*>([\s\S]*?)<\/h4>/gi, (_m, c: string) => `\n\n#### ${stripAllTags(c)}\n\n`)
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_m, c: string) => {
      const txt = stripAllTags(c);
      return txt ? `\n- ${txt}` : '';
    })
    .replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>/gi, (_m, c: string) => `\n- **${stripAllTags(c)}** `)
    .replace(/<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, (_m, c: string) => `${stripAllTags(c)}\n`)
    .replace(/<(?:p|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/(?:p|blockquote|figcaption)>/gi, (_m, c: string) => {
      const txt = stripAllTags(c);
      return txt ? `\n\n${txt}\n\n` : '';
    })
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:div|section|article|header|footer|ul|ol|dl|aside)>/gi, '\n');

  const bodyLines = decodeEntities(fragment.replace(/<[^>]+>/g, ' '))
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, idx, arr) => !(line === '' && (idx === 0 || arr[idx - 1] === '')));

  const headerLines = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `canonical: ${JSON.stringify(canonical)}`,
    ...(description ? [`description: ${JSON.stringify(description)}`] : []),
    `source: ${JSON.stringify(SITE_ORIGIN)}`,
    '---',
    '',
  ];

  let bodyText = bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!/^#\s+/.test(bodyText)) {
    bodyText = `# ${title}\n\n${description ? `> ${description}\n\n` : ''}${bodyText}`;
  }

  const markdown = `${headerLines.join('\n')}${bodyText}\n`;
  const estimatedTokens = Math.max(1, Math.round(markdown.length / 4));
  return { markdown, title, canonical, estimatedTokens };
}

export const MCP_SERVER_INFO = {
  name: 'trendingrightnow-web2agent',
  title: 'TrendingRightNow Education Hub MCP Server',
  version: '1.0.0',
  websiteUrl: SITE_ORIGIN,
} as const;

export const MCP_PROTOCOL_VERSIONS = ['2026-07-28', '2025-11-25', '2025-03-26'] as const;

export const MCP_TOOLS = [
  {
    name: 'search_education_hub',
    description:
      'Search verified Indian and Odisha colleges, entrance exams (JEE Main, NEET UG, CUET, GATE, CLAT, OJEE, SAAT, KIITEE), CBSE/CHSE/State boards, OSSP & NSP scholarships, tools, comparisons, and latest education news.',
    inputSchema: {
      $schema: 'https://json-schema.org/draft/2020-12/schema',
      type: 'object',
      additionalProperties: false,
      properties: {
        query: {
          type: 'string',
          minLength: 1,
          maxLength: 120,
          description: 'Search keywords, abbreviation, or entity name (e.g., "NIT Rourkela", "OSSP e-Medhabruti", "CBSE Date Sheet 2027", "ITER fees")',
        },
        category: {
          type: 'string',
          enum: ['all', 'college', 'exam', 'board', 'course', 'scholarship', 'news', 'tool', 'compare', 'guide'],
          description: 'Optional result type filter',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 15,
          description: 'Maximum results to return (default 8, max 15)',
        },
      },
      required: ['query'],
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'filter_colleges',
    description:
      'Filter verified colleges across Odisha and India by city, ownership (Government vs Private), course/degree, or accepted entrance exam using the build-synced colleges-index.json dataset.',
    inputSchema: {
      $schema: 'https://json-schema.org/draft/2020-12/schema',
      type: 'object',
      additionalProperties: false,
      properties: {
        city: {
          type: 'string',
          maxLength: 60,
          description: 'Optional city filter (e.g., "Bhubaneswar", "Cuttack", "Rourkela", "Sambalpur", "Berhampur")',
        },
        ownership: {
          type: 'string',
          enum: ['all', 'Government', 'Government-Aided', 'Private'],
          description: 'Optional college ownership filter',
        },
        course: {
          type: 'string',
          maxLength: 60,
          description: 'Optional course or degree substring (e.g., "B.Tech", "MBBS", "MBA", "Diploma")',
        },
        exam: {
          type: 'string',
          maxLength: 60,
          description: 'Optional accepted entrance exam filter (e.g., "JEE Main", "OJEE", "NEET", "SAAT")',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 20,
          description: 'Maximum matching colleges to return (default 10, max 20)',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_page_markdown',
    description:
      'Read clean, pre-rendered Markdown content for any canonical page path on trendingrightnow.online (e.g., "/", "/ossp-odisha-scholarship-portal/", "/colleges/soa-university-iter-bhubaneswar/", "/cbse-board/", "/chse-board/").',
    inputSchema: {
      $schema: 'https://json-schema.org/draft/2020-12/schema',
      type: 'object',
      additionalProperties: false,
      properties: {
        path: {
          type: 'string',
          minLength: 1,
          maxLength: 200,
          description: 'Relative site path starting with "/" (e.g., "/cbse-board/" or "/colleges/nit-rourkela/")',
        },
        maxChars: {
          type: 'integer',
          minimum: 500,
          maximum: 24000,
          description: 'Maximum characters of Markdown content to return (default 12000)',
        },
      },
      required: ['path'],
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_latest_news',
    description:
      'Retrieve the latest verified Indian board exam updates, admit cards, date sheets, and entrance alerts directly from /rss.xml.',
    inputSchema: {
      $schema: 'https://json-schema.org/draft/2020-12/schema',
      type: 'object',
      additionalProperties: false,
      properties: {
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 10,
          description: 'Number of recent news alerts to return (default 5, max 10)',
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
] as const;

export const MCP_RESOURCES = [
  {
    uri: `${SITE_ORIGIN}/llms.txt`,
    name: 'llms-txt',
    title: 'LLMs.txt Canonical Site Directory',
    description: 'Curated index of all canonical pages on trendingrightnow.online following the llmstxt.org proposal.',
    mimeType: 'text/plain',
  },
  {
    uri: `${SITE_ORIGIN}/llms-full.txt`,
    name: 'llms-full-txt',
    title: 'Complete Verified Education Knowledge Digest (llms-full.txt)',
    description: 'Consolidated Markdown digest covering exams, scholarships, news alerts, colleges, and school boards.',
    mimeType: 'text/markdown',
  },
  {
    uri: `${SITE_ORIGIN}/search-index.json`,
    name: 'search-index-json',
    title: 'Unified Smart Search JSON Index',
    description: 'Complete searchable JSON catalog across colleges, exams, boards, courses, scholarships, comparisons, and news.',
    mimeType: 'application/json',
  },
  {
    uri: `${SITE_ORIGIN}/colleges-index.json`,
    name: 'colleges-index-json',
    title: 'Verified Colleges JSON Dataset',
    description: 'Structured metadata for verified colleges including fees, placements, exams, and official domains.',
    mimeType: 'application/json',
  },
] as const;

export const MCP_SERVER_CARD = {
  $schema: 'https://modelcontextprotocol.io/schemas/server-card/draft',
  name: MCP_SERVER_INFO.name,
  title: MCP_SERVER_INFO.title,
  version: MCP_SERVER_INFO.version,
  description:
    'Stateless read-only MCP endpoint for TrendingRightNow.online serving verified Indian & Odisha college data, entrance exams (JEE Main, NEET UG, OJEE, SAAT, KIITEE), CBSE/CHSE boards, OSSP/NSP scholarships, and clean Markdown extraction.',
  websiteUrl: SITE_ORIGIN,
  protocolVersions: MCP_PROTOCOL_VERSIONS,
  transport: {
    type: 'streamable-http',
    endpoint: `${SITE_ORIGIN}/mcp`,
  },
  capabilities: {
    tools: { listChanged: false },
    resources: { listChanged: false },
  },
  tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
  resources: MCP_RESOURCES.map((r) => ({ uri: r.uri, name: r.name, mimeType: r.mimeType })),
} as const;

function scoreSearchItem(item: CompactSearchItem, tokens: string[], fullQuery: string): number {
  const title = item.t.toLowerCase();
  const shortName = (item.sn || '').toLowerCase();
  const aliases = (item.a || []).map((a) => a.toLowerCase());
  const hay = `${title} ${shortName} ${aliases.join(' ')} ${(item.s || '').toLowerCase()} ${(item.q || '').toLowerCase()} ${item.u.toLowerCase()}`;

  if (!tokens.every((tok) => hay.includes(tok))) return 0;

  let score = item.k === 'college' ? 25 : item.r ? 12 : 5;
  if (title === fullQuery || shortName === fullQuery || aliases.includes(fullQuery)) score += 120;
  else if (title.startsWith(fullQuery) || shortName.startsWith(fullQuery)) score += 80;
  else if (title.includes(fullQuery)) score += 45;

  for (const tok of tokens) {
    if (title.includes(tok)) score += 15;
    if (aliases.some((a) => a.includes(tok))) score += 20;
  }
  return score;
}

function rpcSuccess(id: string | number | null, result: unknown) {
  return { status: 200, body: { jsonrpc: '2.0', id, result } };
}

function rpcError(id: string | number | null, code: number, message: string, httpStatus = 200) {
  return { status: httpStatus, body: { jsonrpc: '2.0', id, error: { code, message } } };
}

export async function handleMcpJsonRpc(
  payload: unknown,
  fetcher: AssetFetcher,
): Promise<{ status: number; body: Record<string, unknown> | null }> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return rpcError(null, -32600, 'Invalid Request: expected JSON-RPC object', 400);
  }
  const req = payload as Record<string, unknown>;
  const id =
    typeof req.id === 'string' || typeof req.id === 'number' || req.id === null
      ? req.id
      : null;
  const method = typeof req.method === 'string' ? req.method : '';

  if (req.jsonrpc !== '2.0' || !method) {
    return rpcError(id, -32600, 'Invalid JSON-RPC 2.0 request', 400);
  }

  if (method === 'notifications/initialized' || method.startsWith('notifications/')) {
    return { status: 202, body: null };
  }

  const params =
    req.params && typeof req.params === 'object' && !Array.isArray(req.params)
      ? (req.params as Record<string, unknown>)
      : {};

  if (method === 'ping') {
    return rpcSuccess(id, {});
  }

  if (method === 'initialize') {
    const requestedVersion =
      typeof params.protocolVersion === 'string' &&
      (MCP_PROTOCOL_VERSIONS as readonly string[]).includes(params.protocolVersion)
        ? params.protocolVersion
        : '2026-07-28';
    return rpcSuccess(id, {
      protocolVersion: requestedVersion,
      capabilities: {
        tools: { listChanged: false },
        resources: { listChanged: false },
      },
      serverInfo: {
        name: MCP_SERVER_INFO.name,
        title: MCP_SERVER_INFO.title,
        version: MCP_SERVER_INFO.version,
      },
      instructions:
        'Use search_education_hub or filter_colleges to discover verified URLs, then read exact grounded Markdown pages via get_page_markdown.',
    });
  }

  if (method === 'server/discover') {
    return rpcSuccess(id, {
      protocolVersions: MCP_PROTOCOL_VERSIONS,
      capabilities: {
        tools: { listChanged: false },
        resources: { listChanged: false },
      },
      serverInfo: {
        name: MCP_SERVER_INFO.name,
        title: MCP_SERVER_INFO.title,
        version: MCP_SERVER_INFO.version,
      },
    });
  }

  if (method === 'tools/list') {
    return rpcSuccess(id, { tools: MCP_TOOLS });
  }

  if (method === 'resources/list') {
    return rpcSuccess(id, { resources: MCP_RESOURCES });
  }

  if (method === 'resources/read') {
    const uri = typeof params.uri === 'string' ? params.uri.trim() : '';
    const match = MCP_RESOURCES.find((r) => r.uri === uri);
    if (!match) {
      return rpcError(id, -32002, `Resource not found: ${uri || '(empty)'}`);
    }
    const pathname = new URL(match.uri).pathname;
    const res = await fetcher(pathname);
    if (!res.ok) {
      return rpcError(id, -32002, `Failed to load resource ${pathname} (HTTP ${res.status})`);
    }
    const text = await res.text();
    return rpcSuccess(id, {
      contents: [{ uri: match.uri, mimeType: match.mimeType, text }],
    });
  }

  if (method === 'tools/call') {
    const toolName = typeof params.name === 'string' ? params.name : '';
    const args =
      params.arguments && typeof params.arguments === 'object' && !Array.isArray(params.arguments)
        ? (params.arguments as Record<string, unknown>)
        : {};

    if (toolName === 'search_education_hub') {
      const rawQuery = typeof args.query === 'string' ? args.query.trim() : '';
      if (!rawQuery || rawQuery.length > 120) {
        return rpcError(id, -32602, 'Invalid params: "query" must be a 1-120 char string');
      }
      const category = typeof args.category === 'string' ? args.category : 'all';
      const rawLimit = typeof args.limit === 'number' ? Math.floor(args.limit) : 8;
      const limit = Math.min(15, Math.max(1, Number.isFinite(rawLimit) ? rawLimit : 8));

      const res = await fetcher('/search-index.json');
      if (!res.ok) return rpcError(id, -32603, 'Search index unavailable');
      const items = (await res.json()) as CompactSearchItem[];
      const lower = rawQuery.toLowerCase();
      const tokens = lower.split(/\s+/).filter(Boolean);

      const matches = items
        .filter((item) => category === 'all' || item.k === category)
        .map((item) => ({ item, score: scoreSearchItem(item, tokens, lower) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ item }) => ({
          title: item.t,
          type: item.k,
          url: `${SITE_ORIGIN}${item.u}`,
          path: item.u,
          summary: item.s || null,
        }));

      return rpcSuccess(id, {
        content: [{ type: 'text', text: JSON.stringify({ query: rawQuery, totalReturned: matches.length, results: matches }, null, 2) }],
        structuredContent: { query: rawQuery, totalReturned: matches.length, results: matches },
      });
    }

    if (toolName === 'filter_colleges') {
      const city = typeof args.city === 'string' ? args.city.trim().toLowerCase() : '';
      const ownership = typeof args.ownership === 'string' ? args.ownership : 'all';
      const course = typeof args.course === 'string' ? args.course.trim().toLowerCase() : '';
      const exam = typeof args.exam === 'string' ? args.exam.trim().toLowerCase() : '';
      const rawLimit = typeof args.limit === 'number' ? Math.floor(args.limit) : 10;
      const limit = Math.min(20, Math.max(1, Number.isFinite(rawLimit) ? rawLimit : 10));

      const res = await fetcher('/colleges-index.json');
      if (!res.ok) return rpcError(id, -32603, 'Colleges dataset unavailable');
      const colleges = (await res.json()) as CompactCollegeJson[];

      const matched = colleges
        .filter((c) => {
          if (city && !c.cityName.toLowerCase().includes(city) && !(c.district || '').toLowerCase().includes(city)) {
            return false;
          }
          if (ownership !== 'all' && c.ownership !== ownership) return false;
          if (course && !c.courses.some((cr) => cr.toLowerCase().includes(course))) return false;
          if (exam && !c.exams.some((ex) => ex.toLowerCase().includes(exam))) return false;
          return true;
        })
        .slice(0, limit)
        .map((c) => ({
          name: c.name,
          shortName: c.shortName,
          url: `${SITE_ORIGIN}/colleges/${c.slug}/`,
          path: `/colleges/${c.slug}/`,
          city: c.cityName,
          ownership: c.ownership,
          institutionType: c.institutionType,
          nirf: c.nirfSummary || null,
          naac: c.naacGrade || null,
          fees: c.feeSummary || null,
          placements: c.placementSummary || null,
          exams: c.exams,
          courses: c.courses.slice(0, 6),
          officialWebsite: c.officialWebsite || null,
        }));

      return rpcSuccess(id, {
        content: [{ type: 'text', text: JSON.stringify({ totalReturned: matched.length, colleges: matched }, null, 2) }],
        structuredContent: { totalReturned: matched.length, colleges: matched },
      });
    }

    if (toolName === 'get_page_markdown') {
      const rawPath = typeof args.path === 'string' ? args.path.trim() : '';
      if (
        !rawPath ||
        !rawPath.startsWith('/') ||
        rawPath.startsWith('//') ||
        rawPath.includes('..') ||
        rawPath.includes('://') ||
        rawPath.includes('\\')
      ) {
        return rpcError(id, -32602, 'Invalid params: "path" must be a relative same-origin path starting with "/"');
      }
      const normPath = rawPath === '/' ? '/' : `${rawPath.replace(/\/+$/, '')}/`;
      const redirected = WORKER_REDIRECTS[normPath] || WORKER_REDIRECTS[rawPath] || normPath;
      const maxCharsRaw = typeof args.maxChars === 'number' ? Math.floor(args.maxChars) : 12000;
      const maxChars = Math.min(24000, Math.max(500, Number.isFinite(maxCharsRaw) ? maxCharsRaw : 12000));

      const res = await fetcher(redirected);
      if (!res.ok) {
        return rpcError(id, -32602, `Page not found for path "${redirected}" (HTTP ${res.status})`);
      }
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('text/html')) {
        const plain = (await res.text()).slice(0, maxChars);
        return rpcSuccess(id, {
          content: [{ type: 'text', text: plain }],
          structuredContent: { path: redirected, contentType: ct, truncated: false },
        });
      }
      const html = await res.text();
      const { markdown, title, canonical, estimatedTokens } = htmlToCleanMarkdown(html, redirected);
      const clipped = markdown.length > maxChars ? `${markdown.slice(0, maxChars)}\n\n...[truncated]` : markdown;
      return rpcSuccess(id, {
        content: [{ type: 'text', text: clipped }],
        structuredContent: {
          title,
          canonical,
          path: redirected,
          estimatedTokens,
          truncated: markdown.length > maxChars,
        },
      });
    }

    if (toolName === 'get_latest_news') {
      const rawLimit = typeof args.limit === 'number' ? Math.floor(args.limit) : 5;
      const limit = Math.min(10, Math.max(1, Number.isFinite(rawLimit) ? rawLimit : 5));
      const res = await fetcher('/rss.xml');
      if (!res.ok) return rpcError(id, -32603, 'RSS news feed unavailable');
      const xml = await res.text();
      const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi))
        .slice(0, limit)
        .map((m) => {
          const block = m[1];
          const title = stripAllTags(block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
          const link = stripAllTags(block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || '');
          const category = stripAllTags(block.match(/<category>([\s\S]*?)<\/category>/i)?.[1] || '');
          const pubDate = stripAllTags(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || '');
          const summary = stripAllTags(block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || '');
          return { title, url: link, category, pubDate, summary };
        });

      return rpcSuccess(id, {
        content: [{ type: 'text', text: JSON.stringify({ count: items.length, items }, null, 2) }],
        structuredContent: { count: items.length, items },
      });
    }

    return rpcError(id, -32601, `Unknown tool: ${toolName}`);
  }

  return rpcError(id, -32601, `Method not found: ${method}`);
}
