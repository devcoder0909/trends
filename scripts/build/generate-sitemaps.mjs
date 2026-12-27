import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const SITE = 'https://trendingrightnow.online';
const MANIFEST_PATH = path.resolve('data/seo/sitemap-manifest.json');

function escXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function sectionOfRoute(routePath) {
  if (routePath.startsWith('/news/')) return 'news';
  if (routePath.startsWith('/colleges/')) return 'colleges';
  if (routePath.startsWith('/compare/')) return 'compare';
  if (routePath.startsWith('/exams/') || routePath.startsWith('/tools/')) return 'exams-tools';
  if (/cbse|chse|bse-|courses-after|scholarship|^\/boards(?:\/|$)/.test(routePath)) return 'boards';
  return 'lists';
}

function normalizeMainForHash(html) {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  return main
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateSectionSitemaps(outDir, htmlFiles, today = new Date().toISOString().slice(0, 10)) {
  let prevManifest = {};
  try {
    prevManifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  } catch {
    prevManifest = {};
  }

  const nextManifest = {};
  const sections = {
    lists: [],
    news: [],
    colleges: [],
    compare: [],
    'exams-tools': [],
    boards: [],
  };

  for (const file of htmlFiles) {
    const rel = '/' + path.relative(outDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');
    if (rel === '/_not-found.html' || rel === '/404.html' || rel === '/404/' || rel === '/_not-found/') {
      continue;
    }

    const html = await fs.readFile(file, 'utf8');
    const robotsMatch = html.match(/<meta\s+[^>]*name="robots"[^>]*content="([^"]*)"/i);
    const robots = robotsMatch ? robotsMatch[1].toLowerCase() : '';
    if (robots.includes('noindex')) continue;

    const hash = createHash('sha1').update(normalizeMainForHash(html)).digest('hex');
    const prev = prevManifest[rel];
    const lastmod = prev && prev.hash === hash ? prev.lastmod : today;
    nextManifest[rel] = { hash, lastmod };

    const sec = sectionOfRoute(rel);
    let imageMeta = null;
    if (sec === 'news') {
      const figImg = html.match(/<figure[^>]*>[\s\S]*?<img[^>]*src="(\/images\/news\/[^"]+)"[^>]*alt="([^"]*)"/i);
      if (figImg) {
        imageMeta = { loc: `${SITE}${figImg[1]}`, title: figImg[2].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'") };
      }
    }
    (sections[sec] ||= []).push({ loc: `${SITE}${rel}`, lastmod, imageMeta });
  }

  const indexRows = [];
  let totalUrls = 0;

  for (const [sec, urls] of Object.entries(sections)) {
    urls.sort((a, b) => a.loc.localeCompare(b.loc));
    totalUrls += urls.length;
    const filename = `sitemap-${sec}.xml`;
    const hasImages = urls.some((u) => u.imageMeta);
    const body =
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasImages ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : ''}>\n` +
      urls
        .map((u) => {
          const imgTag = u.imageMeta
            ? `<image:image><image:loc>${escXml(u.imageMeta.loc)}</image:loc><image:title>${escXml(u.imageMeta.title)}</image:title></image:image>`
            : '';
          return `  <url><loc>${escXml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod>${imgTag}</url>`;
        })
        .join('\n') +
      '\n</urlset>\n';

    await fs.writeFile(path.join(outDir, filename), body, 'utf8');
    const newest = urls.map((u) => u.lastmod).filter(Boolean).sort().pop() || today;
    indexRows.push(`  <sitemap><loc>${escXml(`${SITE}/${filename}`)}</loc><lastmod>${newest}</lastmod></sitemap>`);
  }

  const indexXml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    indexRows.join('\n') +
    '\n</sitemapindex>\n';

  await fs.writeFile(path.join(outDir, 'sitemap.xml'), indexXml, 'utf8');
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(nextManifest, null, 2) + '\n', 'utf8');

  // Keep robots.txt aligned with src/app/robots.ts (AI search, user-triggered & training allowed + Content-Signal + Agentmap)
  const robotsTxt = [
    'User-agent: Googlebot',
    'User-agent: Bingbot',
    'User-agent: OAI-SearchBot',
    'User-agent: ChatGPT-User',
    'User-agent: ClaudeBot',
    'User-agent: Claude-SearchBot',
    'User-agent: Claude-User',
    'User-agent: PerplexityBot',
    'User-agent: Perplexity-User',
    'User-agent: GPTBot',
    'User-agent: Google-Extended',
    'User-agent: Applebot-Extended',
    'User-agent: CCBot',
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /admin/',
    'Disallow: /*?stream=*',
    'Disallow: /*?degree=*',
    'Disallow: /*?spec=*',
    'Disallow: /*?state=*',
    'Disallow: /*?city=*',
    'Disallow: /*?type=*',
    'Disallow: /*?exam=*',
    'Disallow: /*?sort=*',
    'Disallow: /*?q=*',
    'Disallow: /*?filter=*',
    '',
    `Agentmap: ${SITE}/.well-known/ai-catalog.json`,
    `Sitemap: ${SITE}/sitemap.xml`,
    '',
  ].join('\n');
  await fs.writeFile(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');

  return { totalUrls, sections: Object.fromEntries(Object.entries(sections).map(([k, v]) => [k, v.length])) };
}
