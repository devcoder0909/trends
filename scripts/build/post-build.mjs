import fs from 'node:fs/promises';
import path from 'node:path';

async function walkHtml(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkHtml(full)));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function decodeEntities(str) {
  if (!str) return null;
  return str
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractMetaContent(html, attrName, attrValue) {
  const doubleQuoted = new RegExp(`<meta\\s+[^>]*${attrName}="${attrValue}"[^>]*content="([^"]*)"`, 'i');
  const singleQuoted = new RegExp(`<meta\\s+[^>]*${attrName}='${attrValue}'[^>]*content='([^']*)'`, 'i');
  const reverseDouble = new RegExp(`<meta\\s+[^>]*content="([^"]*)"[^>]*${attrName}="${attrValue}"`, 'i');
  const m = html.match(doubleQuoted) || html.match(singleQuoted) || html.match(reverseDouble);
  return m ? decodeEntities(m[1].trim()) : null;
}

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? decodeEntities(m[1].trim()) : null;
}

async function main() {
  const distDir = path.resolve('dist');
  const htmlFiles = await walkHtml(distDir);
  const errors = [];
  const warnings = [];
  const seenTitles = new Map();
  const seenDescriptions = new Map();
  const indexableRoutes = [];

  for (const file of htmlFiles) {
    const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    const html = await fs.readFile(file, 'utf8');

    const title = extractTag(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
    const description = extractMetaContent(html, 'name', 'description');
    const canonical = extractTag(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
    const robots = extractMetaContent(html, 'name', 'robots');
    const h1Matches = html.match(/<h1[\s>]/gi) || [];

    if (!title) {
      errors.push(`${rel}: missing <title>.`);
    } else {
      if (title.length > 60) {
        warnings.push(`${rel}: <title> length is ${title.length} chars (> 60): "${title}"`);
      }
      if (seenTitles.has(title)) {
        errors.push(`${rel}: duplicate <title> "${title}" (also on ${seenTitles.get(title)}).`);
      } else {
        seenTitles.set(title, rel);
      }
    }

    if (!description) {
      errors.push(`${rel}: missing meta description.`);
    } else {
      if (description.length < 120 || description.length > 158) {
        warnings.push(`${rel}: meta description length is ${description.length} chars (target 120-158).`);
      }
      if (seenDescriptions.has(description)) {
        errors.push(`${rel}: duplicate meta description (also on ${seenDescriptions.get(description)}).`);
      } else {
        seenDescriptions.set(description, rel);
      }
    }

    if (h1Matches.length !== 1) {
      errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Matches.length}.`);
    }

    const isNoindex = robots && robots.toLowerCase().includes('noindex');
    if (!isNoindex) {
      if (!canonical) {
        errors.push(`${rel}: indexable page missing canonical link.`);
      }
      indexableRoutes.push(rel);
    }

    // Validate JSON-LD blocks
    const ldRegex = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let ldMatch;
    while ((ldMatch = ldRegex.exec(html)) !== null) {
      try {
        JSON.parse(ldMatch[1]);
      } catch (e) {
        errors.push(`${rel}: invalid JSON-LD block (${e instanceof Error ? e.message : String(e)}).`);
      }
    }
  }

  const sitemapPath = path.join(distDir, 'sitemap.xml');
  const sitemapXml = await fs.readFile(sitemapPath, 'utf8');
  const sitemapLocs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);

  const robotsPath = path.join(distDir, 'robots.txt');
  const robotsTxt = await fs.readFile(robotsPath, 'utf8');
  if (!robotsTxt.includes('Sitemap:')) {
    errors.push('dist/robots.txt missing Sitemap directive.');
  }

  const notFoundExists = htmlFiles.some((f) => f.endsWith('404.html'));
  if (!notFoundExists) {
    errors.push('dist/404.html missing.');
  }

  const reportDir = path.resolve('reports');
  await fs.mkdir(reportDir, { recursive: true });
  await fs.writeFile(
    path.join(reportDir, 'build-verification.json'),
    JSON.stringify(
      {
        checkedAt: new Date().toISOString(),
        htmlPageCount: htmlFiles.length,
        indexableHtmlCount: indexableRoutes.length,
        sitemapUrlCount: sitemapLocs.length,
        errors,
        warnings,
      },
      null,
      2,
    ),
    'utf8',
  );

  console.log(
    `Post-build check: ${htmlFiles.length} HTML files (${indexableRoutes.length} indexable), ${sitemapLocs.length} sitemap URLs.`,
  );
  if (warnings.length > 0) {
    console.warn(`Post-build warnings (${warnings.length}):`);
    for (const w of warnings) console.warn(`  - ${w}`);
  }
  if (errors.length > 0) {
    console.error(`Post-build errors (${errors.length}):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Post-build check failed:', err);
  process.exit(1);
});
