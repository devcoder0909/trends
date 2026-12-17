import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const decodeHtml = (s) =>
  (s || '')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();

function metaContent(html, key, val) {
  const tag = html.match(new RegExp(`<meta[^>]*${key}=["']${val}["'][^>]*>`, 'i'));
  const m = tag && tag[0].match(/content=["']([^"']*)["']/i);
  return m ? decodeHtml(m[1]) : undefined;
}
const countOf = (re, s) => (s.match(re) || []).length;

export function auditHtml(html, url = '') {
  const issues = [];
  const add = (sev, msg) => issues.push({ sev, msg });

  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ');
  const text = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const textInlineOnly = body
    .replace(/<\/(?:div|p|li|td|th|tr|h[1-6]|section|article|header|footer|nav|aside|dt|dd|figcaption|blockquote|button)>|<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .toLowerCase();
  const title = decodeHtml((html.match(/<title>([^<]*)<\/title>/i) || [])[1]);
  const desc = metaContent(html, 'name', 'description');

  if (!title) add('critical', 'Missing <title>');
  else if (title.length > 65) add('warn', `Title is ${title.length} chars (aim <= 60)`);
  if (!desc) add('critical', 'Missing meta description');
  else {
    if (desc.length > 160) add('warn', `Meta description is ${desc.length} chars`);
    if (desc.length < 70) add('warn', `Meta description is only ${desc.length} chars`);
    if (!/[.!?]$/.test(desc.trim())) add('high', 'Meta description ends mid-sentence');
    const sentences = desc
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim())
      .filter(Boolean);
    if (new Set(sentences).size < sentences.length) add('high', 'Meta description repeats a sentence');
    const last = sentences[sentences.length - 1] || '';
    if (sentences.length > 1 && last.split(' ').length <= 2) {
      add('high', `Meta description ends with a stray fragment ("${last}")`);
    }
  }

  const h1s = countOf(/<h1[\s>]/gi, html);
  if (h1s !== 1) add('high', `Page has ${h1s} <h1> tags (needs exactly 1)`);

  const robots = metaContent(html, 'name', 'robots') || '';
  if (!/noindex/i.test(robots) && !metaContent(html, 'property', 'og:image')) add('warn', 'No og:image');
  if (/^article$/i.test(metaContent(html, 'property', 'og:type') || '') && /\/(colleges|compare)\//.test(url)) {
    add('warn', 'og:type is "article" on a college/compare page');
  }

  if (countOf(/(odisha|orissa)(?!results\.)[a-z]/g, textInlineOnly) >= 3) {
    add('critical', 'Run-together keyword strip ("...odishabest colleges...")');
  }
  if (/Keyword:\s/.test(text)) add('critical', 'Visible "Keyword:" label');
  if (/Record count in directory/i.test(text)) add('high', 'Debug text visible: "Record count in directory"');
  const textWithoutOfficialHindiBoardNames = text.replace(
    /\b(?:Madhyamik\s+Shiksha\s+(?:Parishad|Mandal|Board)|Samagra\s+Shiksha|Sarva\s+Shiksha)\b/gi,
    '',
  );
  if (/\b(Collegedunia|Shiksha|Careers360|CollegeDekho)\b/.test(textWithoutOfficialHindiBoardNames)) {
    add('critical', 'Competitor name appears in page body');
  }
  if (/pillar consolidates|single evergreen hub|on one canonical page/i.test(text)) {
    add('critical', 'Internal/generator wording visible to users');
  }

  const notVerified = countOf(/Not yet verified/gi, text);
  const verifyPortal = countOf(/Verify on official portal|Check Official Portal|Check Placement Report/gi, text);
  if (notVerified >= 3) add('high', `${notVerified} "Not yet verified" cells`);
  if (verifyPortal >= 5) add('high', `${verifyPortal} placeholder cells`);

  if (!/noindex/i.test(robots) && title && /cutoff|placement|fee/i.test(title) && /Refer to official counseling releases/i.test(text)) {
    add('critical', 'Indexable title promises cutoff/fees/placements without real data');
  }

  const headingsAndLinks = (html.match(/<(h[1-3]|a)[^>]*>[\s\S]*?<\/\1>/gi) || [])
    .join(' ')
    .replace(/<[^>]+>/g, ' ');
  if (/\bODISHA\b/.test(headingsAndLinks)) add('warn', 'ALL-CAPS "ODISHA" in a heading or link');
  if (/\b(Kiit|Soa|Iit|Nit|Outr|Vssut|Kims|Ims|Igit|Pmec|Ximb|Iim|Cv)\b/.test(headingsAndLinks)) {
    add('warn', 'Acronym in Title Case (e.g. "Kiit", "Outr") in a heading or link');
  }
  return issues;
}

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

export function auditDir(dir) {
  const results = walk(dir)
    .filter((f) => !/[\\/](404|_not-found)([\\/]index)?\.html$/i.test(f))
    .map((file) => ({ file, issues: auditHtml(readFileSync(file, 'utf8'), file.replace(/\\/g, '/')) }));
  const bad = results.filter((r) => r.issues.length > 0);
  const totals = {};
  for (const r of bad) for (const i of r.issues) totals[i.msg] = (totals[i.msg] || 0) + 1;

  console.log(`Audited ${results.length} HTML pages, ${bad.length} with issues`);
  Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .forEach(([m, n]) => console.log(`  ${String(n).padStart(4)}  ${m}`));

  return { results, bad, totals };
}

if (process.argv[1]?.endsWith('seo-audit.mjs')) {
  const { bad } = auditDir(process.argv[2] || './out');
  const severe = bad.filter((r) => r.issues.some((i) => i.sev === 'critical' || i.sev === 'high'));
  if (severe.length > 0) {
    console.error('\nSevere SEO audit issues:');
    for (const r of severe.slice(0, 15)) {
      console.error(' ', r.file, r.issues.map((i) => `[${i.sev}] ${i.msg}`).join('; '));
    }
    process.exit(1);
  }
}
