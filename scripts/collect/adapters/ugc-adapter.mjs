import { compliantFetch, sanitizeText } from './base-adapter.mjs';

export const sourceMeta = {
  sourceId: 'ugc',
  sourceName: 'University Grants Commission (UGC)',
  sourceOrganization: 'University Grants Commission, India',
  sourceType: 'ugc',
  sourceUrl: 'https://www.ugc.gov.in',
};

/**
 * Checks UGC public university directory pages respectfully (robots.txt + rate limits).
 * Extracts university names and URLs when available; falls back cleanly if structure changes
 * or access is restricted.
 */
export async function collectUgc() {
  const collectedAt = new Date().toISOString();
  const targetUrl = 'https://www.ugc.gov.in/university';
  const res = await compliantFetch(targetUrl, { minDelayMs: 2000, maxRetries: 1, timeoutMs: 10000 });

  if (!res.ok) {
    return {
      ...sourceMeta,
      collectedAt,
      status: res.blocked ? 'blocked_respect_policy' : 'unreachable',
      note: res.reason,
      records: [],
    };
  }

  // Extract anchor links mentioning Odisha universities cleanly without unsafe HTML eval
  const records = [];
  const anchorRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRegex.exec(res.text)) !== null) {
    const label = sanitizeText(match[2]);
    if (label.toLowerCase().includes('odisha') || label.toLowerCase().includes('utkal') || label.toLowerCase().includes('ravenshaw')) {
      records.push({
        name: label,
        referenceUrl: match[1].startsWith('http') ? match[1] : `https://www.ugc.gov.in${match[1]}`,
        _provenance: {
          sourceId: sourceMeta.sourceId,
          sourceUrl: targetUrl,
          sourceOrganization: sourceMeta.sourceOrganization,
          sourceType: sourceMeta.sourceType,
          collectedAt,
        },
      });
    }
  }

  return {
    ...sourceMeta,
    collectedAt,
    status: 'ok',
    records,
  };
}
