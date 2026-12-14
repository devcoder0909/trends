import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkHtml(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

test('built HTML pages satisfy SEO, JSON-LD, canonical, robots, and non-empty HTML gates', async () => {
  const distDir = path.resolve('dist');
  const htmlFiles = await walkHtml(distDir);
  assert.ok(htmlFiles.length >= 25, `Expected >= 25 built HTML pages, got ${htmlFiles.length}`);

  const titles = new Set();
  const descriptions = new Set();

  const decode = (s) =>
    s
      ?.replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .trim();

  for (const file of htmlFiles) {
    const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    const html = await fs.readFile(file, 'utf8');

    const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
    const desc = decode(html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]);
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1]?.trim();
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1]?.trim();
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

    assert.ok(title && title.length <= 60, `${rel}: title must be <= 60 chars (got ${title?.length}: "${title}")`);
    assert.ok(
      desc && desc.length >= 120 && desc.length <= 158,
      `${rel}: description must be 120-158 chars (got ${desc?.length}: "${desc}")`,
    );
    assert.ok(!titles.has(title), `${rel}: duplicate title "${title}"`);
    assert.ok(!descriptions.has(desc), `${rel}: duplicate description "${desc}"`);
    titles.add(title);
    descriptions.add(desc);

    assert.equal(h1Count, 1, `${rel}: expected exactly 1 <h1>`);
    assert.ok(canonical && canonical.startsWith('https://'), `${rel}: valid canonical URL required`);

    if (rel === '/404.html') {
      assert.match(robots || '', /noindex/i);
    } else {
      assert.match(robots || '', /index,\s*follow/i, `${rel} must not be accidentally noindexed`);
    }

    // Check HTML content exists without JS (main tag contains text)
    const mainText = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1]?.replace(/<[^>]+>/g, ' ').trim();
    assert.ok(mainText && mainText.length > 100, `${rel}: <main> must contain substantive HTML without JS`);

    // Validate JSON-LD blocks & ensure no fabricated aggregateRating/review
    const ldBlocks = Array.from(html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi));
    for (const block of ldBlocks) {
      const parsed = JSON.parse(block[1]);
      assert.equal(parsed.aggregateRating, undefined, `${rel}: must not contain fabricated aggregateRating`);
      assert.equal(parsed.review, undefined, `${rel}: must not contain fabricated review`);
    }

    // Ensure no query-string filter crawl traps in internal anchor links
    const htmlWithoutScripts = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    const hrefs = Array.from(htmlWithoutScripts.matchAll(/<a[^>]+href="([^"]+)"/gi)).map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('/')) {
        assert.equal(href.includes('?'), false, `${rel}: internal link "${href}" must not emit query filter URLs`);
      }
    }
  }
});

test('sitemap.xml contains only published indexable URLs and excludes draft/404 pages', async () => {
  const distDir = path.resolve('dist');
  const sitemapXml = await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
  const locs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);

  assert.ok(locs.length >= 60, `Expected >= 60 sitemap URLs, got ${locs.length}`);
  assert.equal(locs.some((u) => u.includes('christ-college-cuttack')), false, 'Draft/needs_review college must not be in sitemap');
  assert.equal(locs.some((u) => u.includes('404')), false, '404 must not be in sitemap');
  assert.equal(locs.some((u) => u.includes('?')), false, 'Query URLs must not be in sitemap');
});

test('all 68 researched keywords and 50 top opportunities map 1-to-1 to built indexable URLs', async () => {
  const distDir = path.resolve('dist');
  const keywordData = JSON.parse(await fs.readFile(path.resolve('data/seo/keywords.json'), 'utf8'));
  const sitemapXml = await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
  const locs = new Set(Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => new URL(m[1]).pathname));

  assert.equal(keywordData.keywords.length, 68);
  assert.equal(keywordData.keywords.filter((k) => k.priorityRank !== null).length, 50);

  for (const kw of keywordData.keywords) {
    assert.ok(kw.mappedUrl.startsWith('/') && kw.mappedUrl.endsWith('/'), `Invalid mappedUrl for "${kw.keyword}": ${kw.mappedUrl}`);
    assert.ok(locs.has(kw.mappedUrl), `Keyword "${kw.keyword}" mappedUrl "${kw.mappedUrl}" is missing from sitemap.xml`);
    const filePath = path.join(distDir, kw.mappedUrl.slice(1), 'index.html');
    const stat = await fs.stat(filePath);
    assert.equal(stat.isFile(), true, `Missing built HTML for keyword "${kw.keyword}" -> ${kw.mappedUrl}`);
  }
});

test('all college pages meet Yoast SEO & Rank Math 100/100 on-page checklist', async () => {
  const distDir = path.resolve('dist');
  const collegeDirs = await fs.readdir(path.join(distDir, 'college'));

  for (const slug of collegeDirs) {
    const html = await fs.readFile(path.join(distDir, 'college', slug, 'index.html'), 'utf8');
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() || '';
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
    const h2Count = (html.match(/<h2[\s>]/gi) || []).length;
    const hasYearTitle = title.includes('2026');
    const hasPowerWord = /(Fees|Courses|Cutoff|Admission|Placements)/i.test(title);
    const hasKeywordImgAlt = /<img[^>]+alt="[^"]*2026[^"]*"/i.test(html);
    const hasFaqSchema = html.includes('"@type":"FAQPage"') || html.includes('"@type": "FAQPage"');
    const hasCollegeSchema = html.includes('"@type":"CollegeOrUniversity"') || html.includes('"@type": "CollegeOrUniversity"');
    const wordCount = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '')
      .replace(/<[^>]+>/g, ' ')
      .trim()
      .split(/\s+/).length;

    assert.ok(hasYearTitle, `${slug}: SEO title missing current year 2026 ("${title}")`);
    assert.ok(hasPowerWord, `${slug}: SEO title missing long-tail modifier ("${title}")`);
    assert.ok(desc.includes('2026'), `${slug}: meta description missing current year 2026`);
    assert.ok(h1.includes('2026'), `${slug}: H1 missing current year 2026`);
    assert.ok(h2Count >= 6, `${slug}: expected >= 6 structured H2 sections, got ${h2Count}`);
    assert.ok(hasKeywordImgAlt, `${slug}: missing image with focus keyword/year alt attribute`);
    assert.ok(hasFaqSchema && hasCollegeSchema, `${slug}: missing CollegeOrUniversity or FAQPage schema`);
    assert.ok(wordCount >= 220, `${slug}: main content too thin (${wordCount} words)`);
  }
});
