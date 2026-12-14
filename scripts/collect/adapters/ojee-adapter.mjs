import { compliantFetch, sanitizeText } from './base-adapter.mjs';

export const sourceMeta = {
  sourceId: 'ojee',
  sourceName: 'Odisha Joint Entrance Examination (OJEE)',
  sourceOrganization: 'OJEE Cell, Government of Odisha',
  sourceType: 'state_authority',
  sourceUrl: 'https://ojee.nic.in',
};

export async function collectOjee() {
  const collectedAt = new Date().toISOString();
  const res = await compliantFetch('https://ojee.nic.in/', {
    minDelayMs: 2000,
    maxRetries: 1,
    timeoutMs: 10000,
  });

  if (!res.ok) {
    return {
      ...sourceMeta,
      collectedAt,
      status: res.blocked ? 'blocked_respect_policy' : 'unreachable',
      note: res.reason,
      records: [],
    };
  }

  const notices = [];
  const anchorRegex = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRegex.exec(res.text)) !== null) {
    const label = sanitizeText(match[2]);
    const lower = label.toLowerCase();
    if (
      label.length > 12 &&
      (lower.includes('counselling') ||
        lower.includes('brochure') ||
        lower.includes('seat') ||
        lower.includes('b.tech') ||
        lower.includes('mba') ||
        lower.includes('mca'))
    ) {
      notices.push({
        title: label,
        url: match[1].startsWith('http') ? match[1] : `https://ojee.nic.in/${match[1].replace(/^\//, '')}`,
        _provenance: {
          sourceId: sourceMeta.sourceId,
          sourceUrl: 'https://ojee.nic.in/',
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
    records: notices.slice(0, 25),
  };
}
