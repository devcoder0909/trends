import {
  buildAlternateMarkdownPath,
  CONTENT_SIGNAL_VALUE,
  handleMcpJsonRpc,
  htmlToCleanMarkdown,
  MCP_RESOURCES,
  MCP_SERVER_CARD,
  MCP_SERVER_INFO,
  MCP_TOOLS,
  resolveMarkdownTargetPath,
  SITE_ORIGIN,
  wantsMarkdownResponse,
  WORKER_REDIRECTS,
} from './worker-agent';

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
};

function logAgentEvent(event: string, meta: Record<string, unknown>) {
  console.log(JSON.stringify({ event, ...meta, ts: new Date().toISOString() }));
}

function jsonResponse(payload: unknown, status = 200, contentType = 'application/json; charset=utf-8'): Response {
  return new Response(JSON.stringify(payload, null, 2), {
    status,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=300, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      ...CORS_HEADERS,
    },
  });
}

function markdownResponse(
  markdown: string,
  estimatedTokens: number,
  canonicalUrl: string,
  status = 200,
): Response {
  return new Response(markdown, {
    status,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Content-Signal': CONTENT_SIGNAL_VALUE,
      'X-Markdown-Tokens': String(estimatedTokens),
      Link: `<${canonicalUrl}>; rel="canonical", </.well-known/ai-catalog.json>; rel="ai-catalog"`,
      'Cache-Control': 'public, max-age=300, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      ...CORS_HEADERS,
    },
  });
}

const LEGACY_GONE_EXACT = new Set([
  '/news-sitemap.xml',
  '/sitemap_index.xml',
  '/sitemap-boards.xm',
  '/post-sitemap.xml',
  '/page-sitemap.xml',
]);

function isLegacyGonePath(pathname: string): boolean {
  if (LEGACY_GONE_EXACT.has(pathname)) return true;
  if (pathname.startsWith('/p/') || pathname.startsWith('/c/')) return true;
  if (pathname === '/hair-transplant-turkey' || pathname.startsWith('/hair-transplant-turkey/')) return true;
  return false;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // 0. Fast HTTP 410 Gone for retired pre-pivot blog routes & dead legacy sitemaps
    if (isLegacyGonePath(pathname)) {
      logAgentEvent('legacy_gone_410', { path: pathname });
      return new Response(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>410 Gone</title></head><body><h1>410 Gone</h1><p>This legacy URL has been permanently removed. Visit <a href="/">TrendingRightNow</a>.</p></body></html>',
        {
          status: 410,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'public, max-age=86400',
            'X-Content-Type-Options': 'nosniff',
          },
        },
      );
    }

    // 1. CORS preflight for MCP & discovery clients
    if (request.method === 'OPTIONS' && (pathname === '/mcp' || pathname.startsWith('/mcp/') || pathname.startsWith('/.well-known/'))) {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // 2. Preserve all 301 canonical redirects from public/_redirects even when run_worker_first runs
    const redirectTarget = WORKER_REDIRECTS[pathname];
    if (redirectTarget) {
      return Response.redirect(`${SITE_ORIGIN}${redirectTarget}${url.search}`, 301);
    }

    const fetchAsset = async (assetPath: string): Promise<Response> => {
      const targetUrl = new URL(assetPath, url.origin);
      const assetReq = new Request(targetUrl.toString(), {
        method: 'GET',
        headers: new Headers({ Accept: 'text/html,application/json,text/plain,*/*' }),
      });
      return env.ASSETS.fetch(assetReq);
    };

    // 3. ARD / SEP-2127 MCP Server Card
    if (pathname === '/mcp/server-card' || pathname === '/mcp/server-card/') {
      logAgentEvent('mcp_server_card', { method: request.method });
      return jsonResponse(MCP_SERVER_CARD, 200, 'application/mcp-server-card+json; charset=utf-8');
    }

    // 4. Web2Agent Stateless Streamable HTTP MCP endpoint (/mcp)
    if (pathname === '/mcp' || pathname === '/mcp/') {
      if (request.method === 'GET') {
        logAgentEvent('mcp_discovery_get', { path: pathname });
        return jsonResponse({
          status: 'ready',
          protocol: 'MCP Streamable HTTP (JSON-RPC 2.0)',
          serverInfo: MCP_SERVER_INFO,
          tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
          resources: MCP_RESOURCES.map((r) => ({ uri: r.uri, mimeType: r.mimeType })),
          serverCardUrl: `${SITE_ORIGIN}/mcp/server-card`,
          aiCatalogUrl: `${SITE_ORIGIN}/.well-known/ai-catalog.json`,
        });
      }

      if (request.method === 'POST') {
        const lenHeader = Number(request.headers.get('content-length') || '0');
        if (lenHeader > 65536) {
          return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Payload too large' } }, 413);
        }
        let parsed: unknown;
        try {
          parsed = await request.json();
        } catch {
          return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: invalid JSON' } }, 400);
        }
        const rpcResult = await handleMcpJsonRpc(parsed, fetchAsset);
        const methodName =
          parsed && typeof parsed === 'object' && !Array.isArray(parsed)
            ? (parsed as Record<string, unknown>).method
            : 'unknown';
        logAgentEvent('mcp_rpc', { rpcMethod: String(methodName || 'unknown'), status: rpcResult.status });
        if (rpcResult.status === 202 || rpcResult.body === null) {
          return new Response(null, { status: 202, headers: CORS_HEADERS });
        }
        return jsonResponse(rpcResult.body, rpcResult.status);
      }

      return jsonResponse({ error: 'Method Not Allowed' }, 405);
    }

    // 5. Explicit .md alternate routes (/index.md, /cbse-board.md, etc.)
    const mdTarget = resolveMarkdownTargetPath(pathname);
    if (mdTarget !== null) {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      const redirectedTarget = WORKER_REDIRECTS[mdTarget] || mdTarget;
      const htmlRes = await fetchAsset(redirectedTarget);
      const ct = htmlRes.headers.get('content-type') || '';
      if (htmlRes.status >= 400 || !ct.includes('text/html')) {
        return new Response(`404 Not Found: ${pathname}\n`, {
          status: 404,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            Vary: 'Accept',
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }
      const html = await htmlRes.text();
      const { markdown, canonical, estimatedTokens } = htmlToCleanMarkdown(html, redirectedTarget);
      logAgentEvent('markdown_explicit_serve', { path: pathname, target: redirectedTarget, tokens: estimatedTokens });
      return request.method === 'HEAD'
        ? markdownResponse('', estimatedTokens, canonical, 200)
        : markdownResponse(markdown, estimatedTokens, canonical, 200);
    }

    // 6. Standard static asset / page fetch with Accept: text/markdown negotiation & AI discovery headers
    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get('content-type') || '';

    if (assetResponse.status === 200 && contentType.includes('text/html')) {
      const normalizedPagePath = pathname === '/' ? '/' : `${pathname.replace(/\/+$/, '')}/`;
      if ((request.method === 'GET' || request.method === 'HEAD') && wantsMarkdownResponse(request.headers.get('accept'))) {
        const html = await assetResponse.text();
        const { markdown, canonical, estimatedTokens } = htmlToCleanMarkdown(html, normalizedPagePath);
        logAgentEvent('markdown_negotiated', { path: normalizedPagePath, tokens: estimatedTokens });
        return request.method === 'HEAD'
          ? markdownResponse('', estimatedTokens, canonical, 200)
          : markdownResponse(markdown, estimatedTokens, canonical, 200);
      }

      const headers = new Headers(assetResponse.headers);
      headers.set('Vary', 'Accept');
      headers.set('Content-Signal', CONTENT_SIGNAL_VALUE);
      const mdAlt = buildAlternateMarkdownPath(normalizedPagePath);
      const discoveryLinks = `</.well-known/ai-catalog.json>; rel="ai-catalog", <${mdAlt}>; rel="alternate"; type="text/markdown"`;
      const existingLink = headers.get('link');
      headers.set('Link', existingLink ? `${existingLink}, ${discoveryLinks}` : discoveryLinks);
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return assetResponse;
  },
} satisfies ExportedHandler<Env>;
