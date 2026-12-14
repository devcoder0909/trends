/**
 * Compliant Base Adapter for official Indian higher education sources.
 * Enforces robots.txt checks, rate limiting, exponential backoff retries,
 * anti-bot/CAPTCHA respect, and strict source attribution.
 */

const USER_AGENT = 'IndiaCollegeDirectoryBot/1.0 (+https://odisha.collegesdirectory.in; research-verification)';

const hostLastRequest = new Map();
const robotsCache = new Map();

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseRobotsTxt(text, userAgent = '*') {
  const lines = text.split(/\r?\n/);
  const rules = [];
  let inRelevantGroup = false;
  let sawAnyAgent = false;

  for (const rawLine of lines) {
    const line = rawLine.split('#')[0].trim();
    if (!line) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;

    const directive = line.slice(0, colonIdx).trim().toLowerCase();
    const value = line.slice(colonIdx + 1).trim();

    if (directive === 'user-agent') {
      if (sawAnyAgent && !inRelevantGroup) {
        // new group
      }
      sawAnyAgent = true;
      const agent = value.toLowerCase();
      inRelevantGroup = agent === '*' || userAgent.toLowerCase().includes(agent);
    } else if (inRelevantGroup && directive === 'disallow') {
      rules.push({ type: 'disallow', path: value });
    } else if (inRelevantGroup && directive === 'allow') {
      rules.push({ type: 'allow', path: value });
    }
  }

  return rules;
}

export function isPathAllowedByRobots(rules, pathname) {
  if (!rules || rules.length === 0) return true;
  let matchedRule = null;
  for (const rule of rules) {
    if (!rule.path) continue;
    if (pathname.startsWith(rule.path)) {
      if (!matchedRule || rule.path.length > matchedRule.path.length) {
        matchedRule = rule;
      }
    }
  }
  return matchedRule ? matchedRule.type === 'allow' : true;
}

export async function checkRobotsAllowed(targetUrl, timeoutMs = 8000) {
  const url = new URL(targetUrl);
  const origin = url.origin;

  if (!robotsCache.has(origin)) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const res = await fetch(`${origin}/robots.txt`, {
        headers: { 'User-Agent': USER_AGENT },
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.ok) {
        const body = await res.text();
        robotsCache.set(origin, parseRobotsTxt(body, USER_AGENT));
      } else {
        robotsCache.set(origin, []);
      }
    } catch {
      robotsCache.set(origin, []);
    }
  }

  const rules = robotsCache.get(origin);
  return isPathAllowedByRobots(rules, url.pathname || '/');
}

function detectBlockedContent(status, htmlOrText) {
  if (status === 401 || status === 403 || status === 429) {
    return `HTTP ${status} access control or rate limit encountered`;
  }
  const sample = (htmlOrText || '').slice(0, 4000).toLowerCase();
  if (
    sample.includes('captcha') ||
    sample.includes('cf-turnstile') ||
    sample.includes('verify you are human') ||
    sample.includes('access denied')
  ) {
    return 'Anti-bot or CAPTCHA protection detected; halting without bypass';
  }
  return null;
}

export async function compliantFetch(url, options = {}) {
  const {
    minDelayMs = 1500,
    maxRetries = 2,
    timeoutMs = 10000,
    method = 'GET',
  } = options;

  const parsed = new URL(url);
  const allowed = await checkRobotsAllowed(url, timeoutMs);
  if (!allowed) {
    return {
      ok: false,
      blocked: true,
      status: 0,
      reason: `Disallowed by robots.txt on ${parsed.origin}`,
      url,
      fetchedAt: new Date().toISOString(),
    };
  }

  const lastTs = hostLastRequest.get(parsed.host) || 0;
  const elapsed = Date.now() - lastTs;
  if (elapsed < minDelayMs) {
    await sleep(minDelayMs - elapsed);
  }

  let lastError = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    hostLastRequest.set(parsed.host, Date.now());
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'text/html,application/json,text/csv;q=0.9,*/*;q=0.8',
        },
        signal: controller.signal,
      });
      clearTimeout(timer);

      const text = method === 'HEAD' ? '' : await res.text();
      const blockReason = detectBlockedContent(res.status, text);
      if (blockReason) {
        return {
          ok: false,
          blocked: true,
          status: res.status,
          reason: blockReason,
          url: res.url || url,
          fetchedAt: new Date().toISOString(),
        };
      }

      if (res.ok) {
        return {
          ok: true,
          blocked: false,
          status: res.status,
          url: res.url || url,
          text,
          fetchedAt: new Date().toISOString(),
        };
      }

      lastError = `HTTP ${res.status}`;
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }

    if (attempt < maxRetries) {
      await sleep(1000 * Math.pow(2, attempt));
    }
  }

  return {
    ok: false,
    blocked: false,
    status: 0,
    reason: lastError || 'Fetch failed',
    url,
    fetchedAt: new Date().toISOString(),
  };
}

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
