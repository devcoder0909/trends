import fs from 'node:fs/promises';
import path from 'node:path';
import { compliantFetch, sanitizeText } from './base-adapter.mjs';

export const sourceMeta = {
  sourceId: 'official-college',
  sourceName: 'Official Institution Websites',
  sourceOrganization: 'Respective Colleges & Universities',
  sourceType: 'official_college',
  sourceUrl: 'https://odisha.gov.in',
};

/**
 * Verifies official website reachability and <title> metadata for all colleges
 * in data/colleges/*.json while respecting robots.txt and rate limits.
 */
export async function collectOfficialCollegeHealth() {
  const collectedAt = new Date().toISOString();
  const collegesDir = path.resolve('data/colleges');
  const files = (await fs.readdir(collegesDir)).filter((f) => f.endsWith('.json'));
  const records = [];

  for (const file of files) {
    const raw = JSON.parse(await fs.readFile(path.join(collegesDir, file), 'utf8'));
    if (!raw.officialWebsite) {
      records.push({
        slug: raw.slug,
        officialWebsite: null,
        reachable: false,
        status: 0,
        reason: raw.officialWebsiteUnavailableReason || 'No officialWebsite configured',
      });
      continue;
    }

    const res = await compliantFetch(raw.officialWebsite, {
      minDelayMs: 1200,
      maxRetries: 1,
      timeoutMs: 8000,
      method: 'GET',
    });

    let pageTitle = null;
    if (res.ok && res.text) {
      const m = res.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (m) pageTitle = sanitizeText(m[1]);
    }

    records.push({
      slug: raw.slug,
      officialWebsite: raw.officialWebsite,
      finalUrl: res.url,
      reachable: res.ok,
      blocked: Boolean(res.blocked),
      status: res.status,
      pageTitle,
      reason: res.reason || null,
      checkedAt: res.fetchedAt,
    });
  }

  return {
    ...sourceMeta,
    collectedAt,
    status: 'ok',
    records,
  };
}
