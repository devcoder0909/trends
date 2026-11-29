/**
 * Server-rendered HTML templates, inline CSS (< 1.5KB), JSON-LD schemas,
 * pagination, search, progressive back bar, and Google News dark cluster UI.
 */

import { formatDisplayTopic, stripInlineSourceTags } from './config.js';
import { PILLAR_GUIDES, getPillarForCategory } from './pillars.js';
import { HAIR_TRANSPLANT_PAGES, HAIR_ESTIMATOR_CONFIG, TOP_ISTANBUL_CLINICS } from './hair-cluster.js';
import { LOGO_SVG } from './logo.js';

export const PER_PAGE = 10;

export const NAV_CATEGORIES = [
  'News', 'Sports', 'Tech', 'Business', 'Entertainment', 'Science', 'Gaming', 'Weather', 'Holidays',
];

export const esc = s => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export const slugify = s =>
  String(s || '')
    .replace(/ø/gi, 'o')
    .replace(/æ/gi, 'ae')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);

// Inline CSS (< 1.5KB) — Modern dark editorial theme (#111 / #181a1f / #3c9 emerald / #eef)
export const CSS = `*{margin:0;padding:0}body{font:15px/1.5 system-ui;background:#111}body,.b,.sum,.bt,input{color:#eef}.m,.t a,footer a{color:#89a}a,.b b,.t .on,.k,h2 a:hover{color:#3c9}h2 a{color:#eef}p,ul{color:#bcc}p,ul,h1,h2,img{margin:0 0 7px}a{text-decoration:none}h1,h2,.k,.bt.on{font-weight:600}h1,.b{font-size:19px}h2{font-size:16px}ul{padding-left:16px}header{border-bottom:1px solid #234}.w{max-width:860px;margin:auto;padding:9px}.h{padding-bottom:0}.f,.t,.bt{display:flex;align-items:center}.f{flex-wrap:wrap;gap:7px}.b{margin-right:auto}input{flex:1;width:0;border:0;background:0;font-size:16px;outline:0}.t{gap:12px;overflow:auto;scrollbar-width:none}.t a,.bt{white-space:nowrap}.t a{padding:7px 0;border-bottom:2px solid #0000}.qf:focus-within,.bt:hover,.t .on,.t a:hover{border-color:#3c9}.m{font-size:12px}.pg{justify-content:center}.bt{font:inherit;padding:4px 9px;background:#223;border-radius:6px}.bt,.c{border:1px solid #234}.bt.on{background:#2b8;color:#021;border:0}.c{background:#181a1f;padding:11px;margin:9px 0}.c,img{border-radius:9px}img{width:100%;aspect-ratio:16/9;height:auto;object-fit:cover;display:block}.sum,.u{border-left:2px solid #3c9;padding-left:9px}.u{border-color:#eb3}section{border-top:1px solid #234;padding-top:8px;margin-top:9px}.j{justify-content:space-between}@media(min-width:640px){.r{display:grid;grid-template-columns:5fr 7fr;gap:14px}.g{grid-template-columns:1fr 1fr}.d{border-left:1px solid #234;padding-left:13px;display:flex;flex-flow:column}.d .j{margin-top:auto}h1{font-size:24px}}`;

export const BACK_SCRIPT = `document.querySelectorAll('[data-bk]').forEach(function(a){a.addEventListener('click',function(e){try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back()}}catch(x){}})});document.querySelectorAll('.qs').forEach(function(d){d.addEventListener('toggle',function(){if(d.open){var i=d.querySelector('input');if(i)i.focus()}})})`;
export const BACK_SCRIPT_HASH = 'sha256-d8aF3zIk/VCHLlhNO3keaMd87bJI5FrgIOuEpb63JaM=';

export const SWG_SCRIPT = `(self.SWG_BASIC=self.SWG_BASIC||[]).push(function(b){b.init({type:"NewsArticle",isPartOfType:["Product"],isPartOfProductId:"CAowzZvEDA:openaccess",clientOptions:{theme:"light",lang:"en-GB"}});});`;
export const SWG_SCRIPT_HASH = 'sha256-LsL5kFJKLeAEC2DWObkWHNgtX9k1cGYml8PNeffTG+A=';

export function paginate(items, rawPage = 1, perPage = PER_PAGE) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const parsed = Number.parseInt(String(rawPage), 10);
  const page = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  const clamped = Math.min(page, totalPages);
  const offset = (clamped - 1) * perPage;
  const slice = items.slice(offset, offset + perPage);
  return {
    items: slice,
    page: clamped,
    requestedPage: page,
    totalPages,
    totalItems,
    start: totalItems ? offset + 1 : 0,
    end: offset + slice.length,
  };
}

export function timeAgo(iso, nowMs = Date.now()) {
  const diffSec = Math.max(0, Math.floor((nowMs - Date.parse(iso)) / 1000));
  if (diffSec < 60) return 'just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function parseJsonField(raw, fallback) {
  if (Array.isArray(raw)) return raw;
  try { return JSON.parse(raw || '') ?? fallback; } catch { return fallback; }
}

/**
 * Build optimal 120-158 char meta description from summary + lead context.
 */
export function buildMetaDescription(post) {
  const summary = stripInlineSourceTags(post.summary || post.body || post.title || '', post.sources);
  const what = stripInlineSourceTags(post.what_happened || '', post.sources);
  const why = stripInlineSourceTags(post.why_trending || '', post.sources);
  let combined = summary;
  if (combined.length < 120 && what && !what.startsWith(summary)) {
    combined = `${combined} ${what}`.replace(/\s+/g, ' ').trim();
  }
  if (combined.length < 120 && why) {
    combined = `${combined} ${why}`.replace(/\s+/g, ' ').trim();
  }
  if (combined.length <= 158) return combined;
  return combined.slice(0, 154).replace(/\s+\S*$/, '').replace(/[,;:\s]+$/, '') + '...';
}

function clampTitle(raw, maxLen = 60) {
  const s = String(raw || '').trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen - 3).replace(/\s+\S*$/, '') + '...';
}

function clampMeta(text) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= 158) return s;
  return s.slice(0, 154).replace(/\s+\S*$/, '').replace(/[,;:\s]+$/, '') + '...';
}

function hreflangLinks(canon, geos = []) {
  if (!geos || geos.length <= 1) return '';
  return geos
    .map(g => `<link rel="alternate" hreflang="en-${esc(g.toLowerCase())}" href="${canon}">`)
    .join('') + `<link rel="alternate" hreflang="x-default" href="${canon}">`;
}

function htmlHead(title, desc, canon, geos = [], extra = '', ogType = 'article', ogImage = '', noindex = false) {
  const canonTag = (!noindex && canon) ? `<link rel="canonical" href="${canon}">${hreflangLinks(canon, geos)}` : '';
  const robotsTag = noindex
    ? '<meta name="robots" content="noindex, follow">'
    : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">';
  const imgUrl = ogImage || (canon ? `${new URL(canon).origin}/og.png` : '/og.png');
  const ogUrl = canon ? `<meta property="og:url" content="${canon}">` : '';
  const preconnect = '<link rel="preconnect" href="https://news.google.com"><link rel="dns-prefetch" href="https://news.google.com">';
  const imgDims = /\/img\/(?:guides|hair-turkey)\//i.test(imgUrl)
    ? '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="675">'
    : (/\/og(?:\/|\.png)/i.test(imgUrl) ? '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' : '');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="theme-color" content="#111111"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${robotsTag}${canonTag}<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" type="image/png" sizes="256x256" href="/logo.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">${preconnect}<meta property="og:locale" content="en_US"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">${ogUrl}<meta property="og:type" content="${ogType}"><meta property="og:image" content="${esc(imgUrl)}"><meta property="og:image:alt" content="${esc(title)}">${imgDims}<meta property="og:site_name" content="Trending Now"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(imgUrl)}"><meta name="twitter:image:alt" content="${esc(title)}"><link rel="alternate" type="application/rss+xml" title="RSS" href="/rss.xml"><link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">${extra}<style>${CSS}</style></head><body>`;
}

const SEARCH_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';

function siteHeader(siteName, activeTab = 'home', searchQuery = '') {
  const parts = String(siteName || 'Trending Now').trim().split(/\s+/);
  const brandHtml = parts.length > 1
    ? `<b>${esc(parts[0])}</b> ${esc(parts.slice(1).join(' '))}`
    : `<b>${esc(siteName)}</b>`;
  const tab = (slug, label, href) =>
    `<a${activeTab === slug ? ' class="on"' : ''} href="${href}">${label}</a>`;
  const navLinks = tab('home', 'Home', '/') + tab('guides', 'Guides', '/guides') + NAV_CATEGORIES.map(c => tab(slugify(c), c, `/c/${slugify(c)}`)).join('');
  return `<header><div class="w h"><div class="f"><a class="b f" href="/">${LOGO_SVG}<span>${brandHtml}</span></a><details class="qs" style="position:relative"><summary class="bt" aria-label="Search">${SEARCH_ICON}</summary><form class="f c qf" style="position:absolute;right:0;top:36px;width:265px;margin:0;padding:3px 3px 3px 9px;z-index:9" action="/search" method="GET" role="search" toolname="search_briefings" tooldescription="Search live verified trending news briefings by keyword or category"><input type="search" name="q" value="${esc(searchQuery)}" placeholder="Search topics &amp; sources..." aria-label="Search topics, news and sources" required><button class="bt on" type="submit">Go</button></form></details></div><nav class="t" aria-label="Categories">${navLinks}</nav></div></header>`;
}

function hairHeader(siteName, activePath = '/hair-transplant-turkey', searchQuery = '') {
  const parts = String(siteName || 'Trending Now').trim().split(/\s+/);
  const brandHtml = parts.length > 1
    ? `<b>${esc(parts[0])}</b> ${esc(parts.slice(1).join(' '))}`
    : `<b>${esc(siteName)}</b>`;
  const links = HAIR_TRANSPLANT_PAGES.map(p =>
    `<a${activePath === p.path ? ' class="on"' : ''} href="${esc(p.path)}">${esc(p.navLabel)}</a>`
  ).join('') + `<a href="/guides">All Guides</a><a href="/">News Home</a>`;
  return `<header><div class="w h"><div class="f"><a class="b f" href="/">${LOGO_SVG}<span>${brandHtml}</span></a><span class="ht-hdr-tag">Istanbul Medical Research</span><details class="qs" style="position:relative"><summary class="bt" aria-label="Search">${SEARCH_ICON}</summary><form class="f c qf" style="position:absolute;right:0;top:36px;width:265px;margin:0;padding:3px 3px 3px 9px;z-index:9" action="/search" method="GET" role="search"><input type="search" name="q" value="${esc(searchQuery)}" placeholder="Search topics &amp; guides..." aria-label="Search topics and guides" required><button class="bt on" type="submit">Go</button></form></details></div><nav class="ht-subnav" aria-label="Hair Transplant Turkey Guides">${links}</nav></div></header>`;
}

function htmlFoot(email, isHairCluster = false) {
  const catSilos = NAV_CATEGORIES.slice(0, 8)
    .map(c => `<a href="/c/${slugify(c)}">${esc(c)}</a>`)
    .join(' · ');
  const yr = new Date().getFullYear();
  const govBanner = isHairCluster
    ? `<p class="ht-foot-note"><strong>Editorial Standards &amp; Clinic Verification:</strong> Independent Istanbul hair restoration research cross-checked against <a href="https://www.healthturkiye.com/" target="_blank" rel="noopener">HealthT&uuml;rkiye</a> and <a href="https://ishrs.org/" target="_blank" rel="noopener">ISHRS</a> clinical safety guidelines. Educational resource only; not a substitute for an in-person licensed surgical consultation.</p>`
    : '';
  return `<footer class="w m" role="contentinfo">${govBanner}<p>Hubs: <a href="/">Home</a> · <a href="/guides">Guides</a> · <a href="/hair-transplant-turkey">Hair Transplant Turkey</a> · ${catSilos}</p><p${isHairCluster ? ' class="ht-foot-utils"' : ''}>Recommended Utilities: <a href="https://zixtool.online" target="_blank" rel="noopener">ZixTool Free Web Tools</a> · <a href="https://zixtool.online/tip-calculator/" target="_blank" rel="noopener">Tip Calculator</a> · <a href="https://zixtool.online/percentage-calculator/" target="_blank" rel="noopener">Percentage Calculator</a> · <a href="https://zixtool.online/percentage-increase-calculator/" target="_blank" rel="noopener">Percentage Increase Calculator</a> · <a href="https://zixtool.online/body-fat-percentage-calculator/" target="_blank" rel="noopener">Body Fat Calculator</a> · <a href="https://zixtool.online/whatsapp-dp-status-downloader/" target="_blank" rel="noopener">WhatsApp DP Downloader</a></p><p>© ${yr} ${isHairCluster ? 'Trending Now Research &amp; Public Briefings' : 'Factual briefings from public news sources'} · <a href="mailto:${esc(email)}">${esc(email)}</a> · <a href="/about">About &amp; Editorial Policy</a> · <a href="/rss.xml">RSS</a> · <a href="/sitemap.xml">Sitemap</a></p></footer><script>${BACK_SCRIPT}</script></body></html>`;
}

function renderBackBar(crumbs = [], currentLabel = '', backHref = '/') {
  const links = crumbs
    .map(c => `<a href="${esc(c.href)}">${esc(c.label)}</a>`)
    .concat(currentLabel ? [`<span>${esc(currentLabel)}</span>`] : [])
    .join(' <span>/</span> ');
  return `<nav class="f m" aria-label="Breadcrumb"><a class="bt" href="${esc(backHref)}" data-bk="1">&larr; Back</a>${links ? `<div>${links}</div>` : ''}</nav>`;
}

export function renderPagination(urlForPage, page, totalPages) {
  if (totalPages <= 1) return '';
  const items = [];
  if (page > 1) {
    items.push(`<a class="bt" href="${esc(urlForPage(page - 1))}" rel="prev">&larr; Prev</a>`);
  } else {
    items.push('<span class="bt m" aria-disabled="true">&larr; Prev</span>');
  }

  const pages = new Set([1, totalPages]);
  for (let i = Math.max(1, page - 1); i <= Math.min(totalPages, page + 1); i++) pages.add(i);
  const sorted = [...pages].sort((a, b) => a - b);

  let prev = 0;
  for (const p of sorted) {
    if (prev && p - prev > 1) items.push('<span class="m">…</span>');
    if (p === page) {
      items.push(`<span class="bt on" aria-current="page">${p}</span>`);
    } else {
      items.push(`<a class="bt" href="${esc(urlForPage(p))}">${p}</a>`);
    }
    prev = p;
  }

  if (page < totalPages) {
    items.push(`<a class="bt" href="${esc(urlForPage(page + 1))}" rel="next">Next &rarr;</a>`);
  } else {
    items.push('<span class="bt m" aria-disabled="true">Next &rarr;</span>');
  }

  return `<nav class="f pg" aria-label="Pagination">${items.join('')}</nav>`;
}

function findMatchingLiveLinks(post, livePosts) {
  const phrases = parseJsonField(post.also_searched, []);
  const matches = [];
  const usedSlugs = new Set([post.slug]);

  for (const phrase of phrases) {
    const words = String(phrase).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2);
    if (!words.length) continue;
    const hit = livePosts.find(other => {
      if (usedSlugs.has(other.slug)) return false;
      const hay = `${other.topic} ${other.title} ${other.slug}`.toLowerCase();
      return hay.includes(phrase.toLowerCase()) || words.filter(w => hay.includes(w)).length >= Math.min(2, words.length);
    });
    if (hit) {
      usedSlugs.add(hit.slug);
      matches.push({ phrase, slug: hit.slug, title: hit.title });
    }
  }
  return matches;
}

function renderSourcesList(post, linkOut = true) {
  const sourceObjs = parseJsonField(post.source_urls, []);
  if (sourceObjs.length && linkOut) {
    const items = sourceObjs
      .map(s => {
        const cleanTitle = stripInlineSourceTags(s.title || '', post.sources);
        const label = cleanTitle ? `${esc(s.name)} — ${esc(cleanTitle)}` : esc(s.name);
        return s.url
          ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${label}</a></li>`
          : `<li>${label}</li>`;
      })
      .join('');
    return `<h2>Sources</h2><ul>${items}</ul>`;
  }
  return `<p class="m"><strong>Sources:</strong> ${esc(post.sources)}</p>`;
}

/**
 * Compact Google News cluster card for feed lists (Home, Category, Search).
 * Avoids dumping full multi-paragraph essays onto list pages; links cleanly to /p/:slug.
 */
function renderStoryCard(p, livePosts, nowMs, showCategory = true, isFirstImg = false) {
  const cat = p.category || 'News';
  const catSlug = slugify(cat);
  const relTime = timeAgo(p.created_at, nowMs);
  const lead = stripInlineSourceTags(p.summary || p.what_happened || p.body || '', p.sources);
  const keyFacts = parseJsonField(p.key_facts || p.bullets, [])
    .slice(0, 3)
    .map(f => stripInlineSourceTags(f, p.sources))
    .filter(Boolean);
  const updates = parseJsonField(p.updates_json, []);
  const latestUpdate = updates[updates.length - 1];
  const cleanUpdate = latestUpdate ? stripInlineSourceTags(latestUpdate.text, p.sources) : '';
  const alsoMatches = findMatchingLiveLinks(p, livePosts);

  let left = `<a href="/p/${esc(p.slug)}"><img src="/i/${esc(p.slug)}.jpg" alt="${esc(p.title)}" width="320" height="180" decoding="async"${isFirstImg ? ' fetchpriority="high"' : ' loading="lazy"'}></a>`;
  left += `<p class="m">${showCategory ? `<a class="k" href="/c/${esc(catSlug)}">${esc(cat)}</a> · ` : ''}<time datetime="${esc(p.created_at)}">${relTime}</time>`;
  if (p.updated_at && p.updated_at !== p.created_at) left += ` · Updated ${timeAgo(p.updated_at, nowMs)}`;
  left += `</p><h2><a href="/p/${esc(p.slug)}">${esc(p.title)}</a></h2>`;
  if (p.sources) left += `<p class="m"><strong>Sources:</strong> ${esc(p.sources)}</p>`;

  let right = lead ? `<p class="sum">${esc(lead)}</p>` : '';
  if (cleanUpdate) {
    right += `<p class="u"><strong>Update (${timeAgo(latestUpdate.time, nowMs)}):</strong> ${esc(cleanUpdate)}</p>`;
  }
  if (keyFacts.length) {
    right += '<p class="m"><strong>Key facts &amp; perspectives</strong></p><ul>' +
      keyFacts.map(f => `<li>${esc(f)}</li>`).join('') + '</ul>';
  }
  if (alsoMatches.length) {
    right += `<p class="m"><strong>Related:</strong> ${alsoMatches.map(m => `<a href="/p/${esc(m.slug)}">${esc(m.phrase)}</a>`).join(' · ')}</p>`;
  }
  right += `<div class="f j"><a class="k m" href="/c/${esc(catSlug)}">${esc(cat)} hub &rarr;</a><a class="bt" href="/p/${esc(p.slug)}">Read briefing &rarr;</a></div>`;

  return `<article class="c" id="${esc(p.slug)}"><div class="r"><div>${left}</div><div class="d">${right}</div></div></article>`;
}

function linkProseEntities(text, currentSlug, livePosts = [], usedSlugs = new Set(), maxNew = 2) {
  const raw = String(text || '');
  if (!raw || !livePosts?.length || maxNew <= 0) return esc(raw);
  const targets = livePosts
    .filter(p => p && p.slug && p.slug !== currentSlug && !usedSlugs.has(p.slug) && String(p.topic || '').trim().length >= 5)
    .slice(0, 120)
    .sort((a, b) => String(b.topic || '').trim().length - String(a.topic || '').trim().length);
  let out = raw;
  const tokens = [];
  for (const t of targets) {
    if (tokens.length >= maxNew) break;
    const phrase = String(t.topic).trim();
    if (!/^[a-z0-9\s'-]+$/i.test(phrase)) continue;
    const escapedRe = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z0-9])(${escapedRe})(?=[^a-z0-9]|$)`, 'i');
    const m = out.match(re);
    if (m && !out.slice(0, m.index).includes('\u0001')) {
      const idx = tokens.length;
      usedSlugs.add(t.slug);
      tokens.push({ slug: t.slug, text: m[2] });
      out = out.slice(0, m.index) + m[1] + `\u0001${idx}\u0002` + out.slice(m.index + m[0].length);
    }
  }
  if (!tokens.length) return esc(raw);
  return esc(out).replace(/\u0001(\d)\u0002/g, (_, n) => {
    const tok = tokens[Number(n)];
    return tok ? `<a href="/p/${esc(tok.slug)}">${esc(tok.text)}</a>` : '';
  });
}

function renderPostBody(post, livePosts, nowMs) {
  const cat = post.category || 'News';
  const catSlug = slugify(cat);
  const topicTitle = formatDisplayTopic(post.topic) || 'This';
  const summary = stripInlineSourceTags(post.summary || '', post.sources);
  const whatHappened = stripInlineSourceTags(post.what_happened || post.body || '', post.sources);
  const whyTrending = stripInlineSourceTags(post.why_trending || '', post.sources);
  const keyFacts = parseJsonField(post.key_facts || post.bullets, [])
    .map(f => stripInlineSourceTags(f, post.sources))
    .filter(Boolean);
  const whatNext = stripInlineSourceTags(post.what_to_know_next || '', post.sources);
  const updates = parseJsonField(post.updates_json, []);
  const latestUpdate = updates[updates.length - 1];
  const latestUpdateText = latestUpdate ? stripInlineSourceTags(latestUpdate.text, post.sources) : '';
  const earlierUpdates = updates.length > 1 ? updates.slice(0, -1) : [];
  const alsoSearched = parseJsonField(post.also_searched, []);
  const alsoMatches = findMatchingLiveLinks(post, livePosts);
  const linkedSlugs = new Set([post.slug, ...alsoMatches.map(m => m.slug)]);

  let rightLead = summary ? `<p class="sum">${esc(summary)}</p>` : '';
  if (latestUpdateText) rightLead += `<p class="u"><strong>Update (${timeAgo(latestUpdate.time, nowMs)}):</strong> ${esc(latestUpdateText)}</p>`;
  if (post.sources) rightLead += `<p class="m"><strong>Sources:</strong> ${esc(post.sources)}</p>`;
  rightLead += `<div class="f" style="margin-top:6px"><a class="bt" href="#facts">Key takeaways</a><a class="bt" href="#sources">Sources</a><a class="bt" href="/c/${esc(catSlug)}">${esc(cat)} hub</a></div>`;

  const parasHtml = (txt, perSec = 2) => txt.split(/\r?\n{2,}/).filter(Boolean).map(p => `<p>${linkProseEntities(p, post.slug, livePosts, linkedSlugs, perSec)}</p>`).join('');
  let h = `<div class="r"><figure><img src="/i/${esc(post.slug)}.jpg" alt="${esc(post.title)}" width="320" height="180" decoding="async" fetchpriority="high">${post.image_source ? `<figcaption class="m">Image: ${esc(post.image_source)}</figcaption>` : ''}</figure><div class="d">${rightLead}</div></div>`;
  if (whatHappened) h += `<section><h2>Full Report</h2>${parasHtml(whatHappened, 2)}</section>`;
  if (whyTrending) h += `<section><h2>Why ${esc(topicTitle)} Is Trending</h2>${parasHtml(whyTrending, 2)}</section>`;
  if (keyFacts.length) h += '<section id="facts"><h2>Key Takeaways</h2><ul>' + keyFacts.map(f => `<li>${esc(f)}</li>`).join('') + '</ul></section>';
  if (whatNext) h += `<section><h2>What Happens Next</h2><p>${linkProseEntities(whatNext, post.slug, livePosts, linkedSlugs, 1)}</p></section>`;
  for (const u of earlierUpdates) {
    const cleanU = stripInlineSourceTags(u.text, post.sources);
    if (cleanU) h += `<p class="u"><strong>Update (${timeAgo(u.time, nowMs)}):</strong> ${esc(cleanU)}</p>`;
  }

  const matchedPhrases = new Set(alsoMatches.map(m => m.phrase.toLowerCase()));
  const searchSuggestions = alsoSearched
    .filter(p => p && !matchedPhrases.has(String(p).toLowerCase()))
    .slice(0, alsoMatches.length ? 2 : 3);

  if (alsoMatches.length || searchSuggestions.length) {
    h += '<div class="f" style="margin:8px 0"><span class="m">Related:</span>';
    for (const m of alsoMatches) {
      h += `<a class="bt" href="/p/${esc(m.slug)}">${esc(m.phrase)}</a>`;
    }
    for (const q of searchSuggestions) {
      h += `<a class="bt" href="/search?q=${encodeURIComponent(q)}" rel="nofollow">${esc(q)}</a>`;
    }
    h += '</div>';
  }
  h += `<section id="sources">${renderSourcesList(post, true)}</section>`;
  return h;
}

export function homePage(posts, settings, siteUrl, nowMs = Date.now(), rawPage = 1) {
  const pg = paginate(posts, rawPage, PER_PAGE);
  const canon = pg.page > 1 ? `${siteUrl}/page/${pg.page}` : `${siteUrl}/`;
  const title = pg.page > 1
    ? clampTitle(`Top Stories Page ${pg.page} of ${pg.totalPages} — ${settings.siteName}`)
    : clampTitle(`${settings.siteName} — Top Stories & News`);
  const desc = pg.page > 1
    ? clampMeta(`Page ${pg.page} of ${pg.totalPages}: Real-time factual briefings on trending news across sports, tech, business, and science, verified across multiple outlets.`)
    : clampMeta('Real-time factual briefings on top trending stories in sports, tech, business, and world news, sourced from multiple outlets and updated every minute.');

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: settings.siteName,
      url: `${siteUrl}/`,
      description: desc,
      inLanguage: 'en',
      publisher: {
        '@type': ['Organization', 'NewsMediaOrganization'],
        '@id': `${siteUrl}/#publisher`,
        name: settings.siteName,
        url: `${siteUrl}/`,
        sameAs: ['https://t.me/trendingrightnow_news'],
        logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png`, width: 256, height: 256 },
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: pg.items.map((p, i) => ({
        '@type': 'ListItem',
        position: pg.start + i,
        url: `${siteUrl}/p/${p.slug}`,
        name: p.title,
      })),
    },
  ];
  if (pg.page > 1) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: `Page ${pg.page}`, item: canon },
      ],
    });
  }

  const prevTag = pg.page > 1 ? `<link rel="prev" href="${pg.page === 2 ? `${siteUrl}/` : `${siteUrl}/page/${pg.page - 1}`}">` : '';
  const nextTag = pg.page < pg.totalPages ? `<link rel="next" href="${siteUrl}/page/${pg.page + 1}">` : '';
  const ldTag = `${prevTag}${nextTag}<script type="application/ld+json">${JSON.stringify(ld).replace(/<\//g, '<\\/')}</script>`;
  let h = htmlHead(title, desc, canon, settings.geos, ldTag, 'website', `${siteUrl}/og.png`);
  h += siteHeader(settings.siteName, 'home') + '<main class="w">';
  if (pg.page > 1) h += renderBackBar([{ label: 'Home', href: '/' }], `Page ${pg.page}`, '/');
  h += `<h1>Top stories${pg.page > 1 ? ` · Page ${pg.page}` : ''}</h1>`;
  if (pg.page === 1) {
    h += `<nav class="c" aria-label="Permanent Guides"><div class="f j"><p class="m"><strong>Permanent Topic Guides</strong> · Evergreen Reference Hubs</p><a class="m" href="/guides">All guides &rarr;</a></div><div class="f" style="margin-top:6px"><a class="bt on" href="/hair-transplant-turkey">Hair Transplant Turkey</a>${PILLAR_GUIDES.map(g => `<a class="bt" href="/guides/${esc(g.slug)}">${esc(g.shortLabel)}</a>`).join('')}</div></nav>`;
  }
  for (let i = 0; i < pg.items.length; i++) {
    h += renderStoryCard(pg.items[i], posts, nowMs, true, i === 0);
  }
  if (!pg.items.length) h += '<article class="c"><p>No active briefings right now. Check back shortly.</p></article>';
  h += renderPagination(n => (n <= 1 ? '/' : `/page/${n}`), pg.page, pg.totalPages);
  return h + '</main>' + htmlFoot(settings.contactEmail);
}

export function categoryPage(categoryName, posts, settings, siteUrl, nowMs = Date.now(), rawPage = 1) {
  const catSlug = slugify(categoryName);
  const pg = paginate(posts, rawPage, PER_PAGE);
  const canon = pg.page > 1 ? `${siteUrl}/c/${catSlug}/page/${pg.page}` : `${siteUrl}/c/${catSlug}`;
  const catLower = categoryName.toLowerCase();
  const desc = pg.page > 1
    ? clampMeta(`Page ${pg.page} of ${pg.totalPages}: Live ${catLower} trend briefings verified across multiple news outlets, with factual summaries and key takeaways.`)
    : clampMeta(`Live ${catLower} trend briefings verified across multiple trusted news outlets and updated every minute on ${settings.siteName}. Read summaries and key facts.`);
  const title = pg.page > 1
    ? clampTitle(`${categoryName} Page ${pg.page} of ${pg.totalPages} — ${settings.siteName}`)
    : clampTitle(`${categoryName} News & Briefings — ${settings.siteName}`);

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: categoryName, item: `${siteUrl}/c/${catSlug}` },
  ];
  if (pg.page > 1) {
    breadcrumbItems.push({ '@type': 'ListItem', position: 3, name: `Page ${pg.page}`, item: canon });
  }

  const ld = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${categoryName} Trends`,
      url: canon,
      description: desc,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#publisher` },
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: pg.items.map((p, i) => ({
        '@type': 'ListItem',
        position: pg.start + i,
        url: `${siteUrl}/p/${p.slug}`,
        name: p.title,
      })),
    },
  ]).replace(/<\//g, '<\\/');

  const catPrev = pg.page > 1 ? `<link rel="prev" href="${pg.page === 2 ? `${siteUrl}/c/${catSlug}` : `${siteUrl}/c/${catSlug}/page/${pg.page - 1}`}">` : '';
  const catNext = pg.page < pg.totalPages ? `<link rel="next" href="${siteUrl}/c/${catSlug}/page/${pg.page + 1}">` : '';
  const catRss = `<link rel="alternate" type="application/rss+xml" title="${esc(categoryName)} RSS" href="/c/${esc(catSlug)}/rss.xml">`;
  let h = htmlHead(title, desc, canon, settings.geos, `${catPrev}${catNext}${catRss}<script type="application/ld+json">${ld}</script>`, 'website', `${siteUrl}/og.png`);
  h += siteHeader(settings.siteName, catSlug) + '<main class="w">';
  const crumbs = pg.page > 1
    ? [{ label: 'Home', href: '/' }, { label: categoryName, href: `/c/${catSlug}` }]
    : [{ label: 'Home', href: '/' }];
  h += renderBackBar(crumbs, pg.page > 1 ? `Page ${pg.page}` : categoryName, pg.page > 1 ? `/c/${catSlug}` : '/');
  h += `<h1>${esc(categoryName)}${pg.page > 1 ? ` · Page ${pg.page}` : ''}</h1>`;
  if (pg.page === 1 && pg.items.length) {
    const topicNames = pg.items.slice(0, 3).map(p => formatDisplayTopic(p.topic || p.title)).filter(Boolean);
    if (topicNames.length) {
      h += `<p class="m">Live ${esc(catLower)} coverage hub tracking verified updates across ${esc(topicNames.join(', '))}.</p>`;
    }
  }
  if (pg.page === 1) {
    const catPillar = getPillarForCategory(categoryName);
    h += `<aside class="c"><p class="m"><strong>Permanent ${esc(categoryName)} Guide</strong> · Evergreen Reference</p><p><a href="/guides/${esc(catPillar.slug)}"><strong>${esc(catPillar.title)}</strong> &rarr;</a></p><p class="m">${esc(catPillar.metaDesc)}</p></aside>`;
  }
  for (let i = 0; i < pg.items.length; i++) {
    h += renderStoryCard(pg.items[i], posts, nowMs, false, i === 0);
  }
  if (!pg.items.length) h += `<article class="c"><p>No active ${esc(catLower)} briefings right now. <a href="/">View Top stories</a>.</p></article>`;
  h += renderPagination(n => (n <= 1 ? `/c/${catSlug}` : `/c/${catSlug}/page/${n}`), pg.page, pg.totalPages);
  return h + '</main>' + htmlFoot(settings.contactEmail);
}

export function searchPage({ query = '', cat = '', page = 1, results = [], allLive = [] }, settings, siteUrl, nowMs = Date.now()) {
  const cleanQ = String(query || '').trim();
  const cleanCat = slugify(cat || '');
  const pg = paginate(results, page, PER_PAGE);
  const title = clampTitle(cleanQ ? `Search: ${cleanQ} — ${settings.siteName}` : `Search Briefings — ${settings.siteName}`);
  const desc = clampMeta(`Search live factual trend briefings across news, sports, tech, business, and science on ${settings.siteName}.`);

  const searchUrl = (n = 1, catOverride = cleanCat) => {
    const params = new URLSearchParams();
    if (cleanQ) params.set('q', cleanQ);
    if (catOverride) params.set('cat', catOverride);
    if (n > 1) params.set('page', String(n));
    const qs = params.toString();
    return qs ? `/search?${qs}` : '/search';
  };

  let h = htmlHead(title, desc, `${siteUrl}/search`, settings.geos, '', 'website', `${siteUrl}/og.png`, true);
  h += siteHeader(settings.siteName, '', cleanQ) + '<main class="w">';
  h += renderBackBar([{ label: 'Home', href: '/' }], cleanQ ? `Search: ${cleanQ}` : 'Search', '/');
  h += `<h1>${cleanQ ? `Results for "${esc(cleanQ)}"` : 'Search live briefings'}</h1>`;

  // Category filter pills within search
  const activeCats = [...new Set(allLive.map(p => p.category || 'News'))];
  if (activeCats.length) {
    h += '<div class="f" style="margin:6px 0">';
    h += `<a class="bt${!cleanCat ? ' on' : ''}" href="${esc(searchUrl(1, ''))}">All</a>`;
    for (const c of activeCats.slice(0, 8)) {
      const cSlug = slugify(c);
      h += `<a class="bt${cleanCat === cSlug ? ' on' : ''}" href="${esc(searchUrl(1, cSlug))}">${esc(c)}</a>`;
    }
    h += '</div>';
  }

  if (cleanQ) {
    h += `<p class="m">${pg.totalItems} matching ${pg.totalItems === 1 ? 'briefing' : 'briefings'}${pg.totalPages > 1 ? ` · Page ${pg.page} of ${pg.totalPages}` : ''}</p>`;
    for (let i = 0; i < pg.items.length; i++) {
      h += renderStoryCard(pg.items[i], allLive, nowMs, true, i === 0);
    }
    if (!pg.items.length) {
      h += '<article class="c"><p>No live briefings matched your query.</p>';
      if (allLive.length) {
        h += '<p class="m">Try searching one of today\'s trending topics:</p><div class="f" style="margin-top:6px">';
        for (const t of allLive.slice(0, 5)) {
          h += `<a class="bt" href="/search?q=${encodeURIComponent(t.topic || t.title)}">${esc(t.topic || t.title)}</a>`;
        }
        h += '</div>';
      }
      h += '</article>';
    }
    h += renderPagination(n => searchUrl(n, cleanCat), pg.page, pg.totalPages);
  } else {
    const shown = cleanCat ? allLive.filter(p => slugify(p.category || 'News') === cleanCat) : allLive;
    const latest = shown.slice(0, 5);
    h += '<p class="m">Enter a keyword above or browse recent live topics below:</p>';
    for (let i = 0; i < latest.length; i++) {
      h += renderStoryCard(latest[i], allLive, nowMs, true, i === 0);
    }
  }

  return h + '</main>' + htmlFoot(settings.contactEmail);
}

export function postPage(post, related, livePosts, settings, siteUrl, nowMs = Date.now()) {
  const cat = post.category || 'News';
  const catSlug = slugify(cat);
  const desc = buildMetaDescription(post);
  const title = clampTitle(post.title);
  const canon = `${siteUrl}/p/${post.slug}`;
  const postImg = `${siteUrl}/i/${post.slug}.jpg`;
  const cardImg = `${siteUrl}/og/${post.slug}.png`;
  const ogImg = post.image_url ? postImg : cardImg;
  const dateModified = post.updated_at || post.created_at;
  const keywords = [post.topic, cat, ...parseJsonField(post.also_searched, [])].filter(Boolean).join(', ');
  const sourceUrls = parseJsonField(post.source_urls, []).map(s => s.url).filter(Boolean);

  const readWords = [post.summary, post.what_happened || post.body, post.why_trending, post.what_to_know_next]
    .join(' ').trim().split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(1, Math.round(readWords / 200));

  const newsLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    alternativeHeadline: desc,
    datePublished: post.created_at,
    dateModified,
    description: desc,
    image: [
      { '@type': 'ImageObject', url: ogImg, width: 1200, height: 630 },
      postImg,
    ],
    thumbnailUrl: postImg,
    wordCount: readWords,
    timeRequired: `PT${readMins}M`,
    articleSection: cat,
    keywords,
    about: { '@type': 'Thing', name: post.topic || cat },
    ...(sourceUrls.length ? { citation: sourceUrls, isBasedOn: sourceUrls } : {}),
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    publishingPrinciples: `${siteUrl}/about`,
    isPartOf: { '@type': ['CreativeWork', 'Product'], name: settings.siteName, productID: 'CAowzZvEDA:openaccess' },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.sum'] },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canon },
    author: { '@type': 'Organization', name: `${settings.siteName} Editorial Desk`, url: `${siteUrl}/about` },
    publisher: {
      '@type': ['Organization', 'NewsMediaOrganization'],
      '@id': `${siteUrl}/#publisher`,
      name: settings.siteName,
      url: siteUrl,
      sameAs: ['https://t.me/trendingrightnow_news'],
      logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png`, width: 256, height: 256 },
    },
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: cat, item: `${siteUrl}/c/${catSlug}` },
      { '@type': 'ListItem', position: 3, name: post.title, item: canon },
    ],
  };

  // FAQ schema matching each editorial answer cleanly to its section
  const topicDisplay = formatDisplayTopic(post.topic) || post.title;
  const faqPairs = [
    [`What happened with ${topicDisplay}?`, stripInlineSourceTags(post.summary || post.what_happened || '', post.sources)],
    [`Why is ${topicDisplay} trending?`, stripInlineSourceTags(post.why_trending || '', post.sources)],
    [`What is expected next for ${topicDisplay}?`, stripInlineSourceTags(post.what_to_know_next || '', post.sources)],
  ].filter(([, a]) => Boolean(a));
  const faqLd = faqPairs.length >= 2 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqPairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  } : null;

  const ldArr = [newsLd, breadcrumbLd];
  if (faqLd) ldArr.push(faqLd);

  const swgTags = `<script async type="application/javascript" src="https://news.google.com/swg/js/v1/swg-basic.js"></script><script>${SWG_SCRIPT}</script>`;
  const ldScripts = `<script type="application/ld+json">${JSON.stringify(ldArr).replace(/<\//g, '<\\/')}</script>${swgTags}`;

  let h = htmlHead(title, desc, canon, settings.geos, ldScripts, 'article', ogImg);
  const preloadImg = post.image_url ? `<link rel="preload" as="image" href="${esc(postImg)}" fetchpriority="high">` : '';
  h = h.replace('</head>', `${preloadImg}<meta property="article:published_time" content="${esc(post.created_at)}"><meta property="article:modified_time" content="${esc(dateModified)}"><meta property="article:section" content="${esc(cat)}"></head>`);
  h += siteHeader(settings.siteName, catSlug) + '<main class="w">';
  h += renderBackBar(
    [{ label: 'Home', href: '/' }, { label: cat, href: `/c/${catSlug}` }],
    clampTitle(post.title, 36),
    `/c/${catSlug}`
  );
  h += `<article class="c" id="${esc(post.slug)}">`;
  h += `<p class="m"><a class="k" href="/c/${esc(catSlug)}">${esc(cat)}</a> · Published <time datetime="${esc(post.created_at)}">${timeAgo(post.created_at, nowMs)}</time> · ${readMins} min read`;
  if (post.updated_at && post.updated_at !== post.created_at) {
    h += ` · Updated <time datetime="${esc(post.updated_at)}">${timeAgo(post.updated_at, nowMs)}</time>`;
  }
  h += `</p>`;
  h += `<h1>${esc(post.title)}</h1>`;
  h += renderPostBody(post, livePosts, nowMs);
  h += `</article>`;

  const pillar = getPillarForCategory(cat);
  h += `<aside class="c"><p class="m"><strong>Permanent ${esc(cat)} Hub Guide</strong></p><p><a href="/guides/${esc(pillar.slug)}"><strong>${esc(pillar.title)}</strong> &rarr;</a></p><p class="m">${esc(pillar.metaDesc)}</p></aside>`;

  if (related.length) {
    h += `<nav class="c" aria-label="Related briefings"><div class="f j"><p class="m"><strong>More in ${esc(cat)}</strong></p><a class="m" href="/c/${esc(catSlug)}">${esc(cat)} hub &rarr;</a></div><div class="r g">`;
    for (const r of related) {
      const rCat = r.category || 'News';
      const prefix = rCat === cat ? '' : `<a class="k" href="/c/${esc(slugify(rCat))}">${esc(rCat)}</a> · `;
      h += `<p>${prefix}<a href="/p/${esc(r.slug)}">${esc(r.title)}</a> <span class="m">· ${timeAgo(r.created_at, nowMs)}</span></p>`;
    }
    h += '</div></nav>';
  }
  h += `<div class="f"><a class="bt" href="/" data-bk="1">&larr; Back</a><a class="bt" href="/guides">All guides</a><a class="bt" href="/c/${esc(catSlug)}">${esc(cat)} hub</a><a class="bt" href="/">Top stories</a></div></main>` + htmlFoot(settings.contactEmail);
  return h;
}

function renderGuideTable(tbl, clinicalClass = false) {
  if (!tbl?.headers?.length || !tbl?.rows?.length) return '';
  if (clinicalClass) {
    const th = tbl.headers.map(c => `<th>${esc(c)}</th>`).join('');
    const trs = tbl.rows
      .map(r => `<tr>${r.map((c, ci) => `<td data-label="${esc(tbl.headers[ci] || '')}">${esc(c)}</td>`).join('')}</tr>`)
      .join('');
    return `<div class="ht-tbl-wrap"><table class="ht-tbl">${tbl.caption ? `<caption>${esc(tbl.caption)}</caption>` : ''}<thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }
  const th = tbl.headers.map(c => `<th style="border-bottom:1px solid #234;padding:6px 8px;text-align:left">${esc(c)}</th>`).join('');
  const trs = tbl.rows.map(r => `<tr>${r.map((c, ci) => `<td data-label="${esc(tbl.headers[ci] || '')}" style="border-bottom:1px solid #234;padding:6px 8px;vertical-align:top">${esc(c)}</td>`).join('')}</tr>`).join('');
  return `<div class="ht-tbl-wrap" style="overflow-x:auto;margin:8px 0"><table class="ht-tbl" style="width:100%;border-collapse:collapse;font-size:14px">${tbl.caption ? `<caption class="m" style="text-align:left;margin-bottom:4px">${esc(tbl.caption)}</caption>` : ''}<thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

export function guidesIndexPage(livePosts = [], settings, siteUrl) {
  const title = clampTitle(`Permanent Topic Guides & Hubs — ${settings.siteName}`);
  const desc = clampMeta('Explore permanent research-backed guides on sports injuries, streaming windows, server status, cloud gaming FPS, storm travel refunds, and market drivers.');
  const canon = `${siteUrl}/guides`;
  const countByCats = cats => livePosts.filter(p => (cats || []).includes(p.category || 'News')).length;
  const ld = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      url: canon,
      description: desc,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#publisher` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: canon },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Permanent Topic Guides',
      itemListElement: PILLAR_GUIDES.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${siteUrl}/guides/${g.slug}`,
        name: g.title,
      })),
    },
  ]).replace(/<\//g, '<\\/');

  let h = htmlHead(title, desc, canon, settings.geos, `<script type="application/ld+json">${ld}</script>`, 'website', `${siteUrl}/og.png`);
  h += siteHeader(settings.siteName, 'guides') + '<main class="w">';
  h += renderBackBar([{ label: 'Home', href: '/' }], 'Guides', '/');
  h += `<h1>Permanent Topic Guides &amp; Reference Hubs</h1>`;
  h += `<p class="sum">Comprehensive, permanently maintained reference guides anchored to live ${esc(settings.siteName)} coverage hubs. Every guide pairs verified policy, technical, or market rules with live breaking briefings.</p>`;
  const flagship = HAIR_TRANSPLANT_PAGES[0];
  h += `<article class="c" style="margin-bottom:10px"><div class="r"><div><a href="${esc(flagship.path)}"><img src="${esc(flagship.image)}" alt="${esc(flagship.imageAlt)}" width="1200" height="675" decoding="async" fetchpriority="high"></a></div><div class="d"><p class="m"><span class="k">Featured Commercial Hub</span> · 6 Connected Guides &amp; Estimator</p><h2><a href="${esc(flagship.path)}">${esc(flagship.title)}</a></h2><p>${esc(flagship.metaDesc)}</p><div class="f j"><a class="k m" href="/hair-transplant-turkey/cost">Cost breakdown &rarr;</a><a class="bt on" href="${esc(flagship.path)}">Explore hub &rarr;</a></div></div></div></article>`;
  h += '<div class="r g">';
  PILLAR_GUIDES.forEach((g, idx) => {
    const liveCnt = countByCats(g.clusterCats);
    const catSlug = slugify(g.category);
    h += `<article class="c">`;
    h += `<a href="/guides/${esc(g.slug)}"><img src="${esc(g.image)}" alt="${esc(g.imageAlt)}" width="1200" height="675" decoding="async" loading="lazy"></a>`;
    h += `<p class="m"><a class="k" href="/c/${esc(catSlug)}">${esc(g.category)}</a> · Permanent Hub${liveCnt ? ` · ${liveCnt} live ${liveCnt === 1 ? 'story' : 'stories'}` : ''}</p>`;
    h += `<h2><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a></h2>`;
    h += `<p>${esc(g.metaDesc)}</p>`;
    h += `<div class="f j"><a class="k m" href="/c/${esc(catSlug)}">${esc(g.category)} hub &rarr;</a><a class="bt on" href="/guides/${esc(g.slug)}">Read guide &rarr;</a></div>`;
    h += `</article>`;
  });
  h += '</div></main>' + htmlFoot(settings.contactEmail);
  return h;
}

export function guidePage(guide, clusterPosts = [], settings, siteUrl, nowMs = Date.now()) {
  const cat = guide.category || 'News';
  const catSlug = slugify(cat);
  const canon = `${siteUrl}/guides/${guide.slug}`;
  const title = clampTitle(guide.title);
  const desc = clampMeta(guide.metaDesc);
  const imgUrl = `${siteUrl}${guide.image}`;
  const dateModified = [guide.updatedAt, clusterPosts[0]?.updated_at, clusterPosts[0]?.created_at]
    .filter(Boolean).sort().pop() || guide.updatedAt;
  const wordText = [
    guide.quickAnswer,
    ...(guide.sections || []).flatMap(s => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.table?.rows || []).flat(),
    ]),
    ...(guide.faqs || []).flatMap(f => [f.q, f.a]),
  ].join(' ');
  const readWords = wordText.trim().split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(4, Math.round(readWords / 200));
  const sourceUrls = (guide.sources || []).map(s => s.url).filter(Boolean);

  const ldArr = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      alternativeHeadline: desc,
      datePublished: guide.publishedAt,
      dateModified,
      description: desc,
      image: [
        { '@type': 'ImageObject', url: imgUrl, width: 1200, height: 675 },
      ],
      thumbnailUrl: imgUrl,
      wordCount: readWords,
      timeRequired: `PT${readMins}M`,
      articleSection: cat,
      keywords: guide.keywords,
      inLanguage: 'en-US',
      isAccessibleForFree: true,
      publishingPrinciples: `${siteUrl}/about`,
      ...(sourceUrls.length ? { citation: sourceUrls, isBasedOn: sourceUrls } : {}),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.sum'] },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canon },
      author: { '@type': 'Organization', name: `${settings.siteName} Editorial Desk`, url: `${siteUrl}/about` },
      publisher: {
        '@type': ['Organization', 'NewsMediaOrganization'],
        '@id': `${siteUrl}/#publisher`,
        name: settings.siteName,
        url: siteUrl,
        sameAs: ['https://t.me/trendingrightnow_news'],
        logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png`, width: 256, height: 256 },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteUrl}/guides` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: canon },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (guide.faqs || []).map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
  if (clusterPosts.length) {
    ldArr.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${guide.shortLabel} — Live Cluster Briefings`,
      itemListElement: clusterPosts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${siteUrl}/p/${p.slug}`,
        name: p.title,
      })),
    });
  }

  const ldScripts = `<script type="application/ld+json">${JSON.stringify(ldArr).replace(/<\//g, '<\\/')}</script>`;
  const preloadTag = `<link rel="preload" as="image" href="${esc(guide.image)}" fetchpriority="high">`;
  let h = htmlHead(title, desc, canon, settings.geos, `${preloadTag}${ldScripts}`, 'article', imgUrl);
  h = h.replace('</head>', `<meta property="article:published_time" content="${esc(guide.publishedAt)}"><meta property="article:modified_time" content="${esc(dateModified)}"><meta property="article:section" content="${esc(cat)}"></head>`);
  h += siteHeader(settings.siteName, 'guides') + '<main class="w">';
  h += renderBackBar(
    [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides' }],
    clampTitle(guide.shortLabel || guide.title, 34),
    '/guides'
  );

  h += `<article class="c" id="${esc(guide.slug)}">`;
  h += `<p class="m"><a class="k" href="/c/${esc(catSlug)}">${esc(cat)}</a> · Permanent Guide · Updated <time datetime="${esc(dateModified)}">${dateModified.slice(0, 10)}</time> · ${readMins} min read</p>`;
  h += `<h1>${esc(guide.title)}</h1>`;
  h += `<div class="r"><figure><img src="${esc(guide.image)}" alt="${esc(guide.imageAlt)}" width="1200" height="675" decoding="async" fetchpriority="high"><figcaption class="m">${esc(guide.imageAlt)}</figcaption></figure>`;
  h += `<div class="d"><p class="sum">${esc(guide.quickAnswer)}</p><div class="f" style="margin-top:6px"><a class="bt" href="#toc">Contents</a><a class="bt" href="#live-briefings">Live cluster</a><a class="bt" href="#faq">FAQ</a><a class="bt on" href="/c/${esc(catSlug)}">${esc(cat)} hub</a></div></div></div>`;

  h += `<nav id="toc" class="c" aria-label="Table of contents"><h2>In This Guide</h2><ul>`;
  for (const sec of guide.sections || []) {
    h += `<li><a href="#${esc(sec.id)}">${esc(sec.heading)}</a></li>`;
  }
  h += `<li><a href="#live-briefings">Live &amp; Developing ${esc(cat)} Coverage</a></li>`;
  h += `<li><a href="#faq">Frequently Asked Questions</a></li>`;
  h += `<li><a href="#sources">Primary References &amp; Standards</a></li></ul></nav>`;

  for (const sec of guide.sections || []) {
    h += `<section id="${esc(sec.id)}"><h2>${esc(sec.heading)}</h2>`;
    for (const para of sec.paragraphs || []) {
      h += `<p>${esc(para)}</p>`;
    }
    if (sec.table) h += renderGuideTable(sec.table);
    if (sec.bullets?.length) {
      h += '<ul>' + sec.bullets.map(b => `<li>${esc(b)}</li>`).join('') + '</ul>';
    }
    h += '</section>';
  }

  h += `<section id="live-briefings"><h2>Live &amp; Developing ${esc(cat)} Coverage</h2>`;
  if (clusterPosts.length) {
    h += `<p class="m">Verified real-time stories currently connected to this pillar hub:</p><ul>`;
    for (const cp of clusterPosts) {
      h += `<li><a href="/p/${esc(cp.slug)}"><strong>${esc(cp.title)}</strong></a> <span class="m">· ${timeAgo(cp.created_at, nowMs)}</span>${cp.summary ? ` — ${esc(stripInlineSourceTags(cp.summary, ''))}` : ''}</li>`;
    }
    h += '</ul>';
  } else {
    h += `<p>Explore ongoing verified briefings anytime in our <a href="/c/${esc(catSlug)}">${esc(cat)} coverage hub</a>.</p>`;
  }
  h += `</section>`;

  if (guide.faqs?.length) {
    h += '<section id="faq"><h2>Frequently Asked Questions</h2>';
    for (const f of guide.faqs) {
      h += `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`;
    }
    h += '</section>';
  }

  if (guide.sources?.length) {
    h += '<section id="sources"><h2>Primary References &amp; Standards</h2><ul>';
    for (const s of guide.sources) {
      h += `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`;
    }
    h += '</ul></section>';
  }

  h += '</article>';
  h += `<div class="f"><a class="bt" href="/guides">&larr; All guides</a><a class="bt" href="/c/${esc(catSlug)}">${esc(cat)} hub</a><a class="bt" href="/">Top stories</a></div></main>` + htmlFoot(settings.contactEmail);
  return h;
}

const SHIELD_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';

const HAIR_GUIDE_LINKS = [
  ['Main Hair Transplant Turkey Guide', '/hair-transplant-turkey'],
  ['Turkey Hair Transplant Cost Guide', '/hair-transplant-turkey/cost'],
  ['Istanbul All-Inclusive Packages Guide', '/hair-transplant-turkey/istanbul-packages'],
  ['Afro Hair Transplant Turkey Guide', '/hair-transplant-turkey/afro-hair'],
  ['Crown Hair Transplant Turkey Guide', '/hair-transplant-turkey/crown'],
  ['FUE vs. Sapphire FUE &amp; DHI Guide', '/hair-transplant-turkey/fue-vs-dhi'],
];

function linkHairGuides(raw) {
  let out = esc(raw);
  for (const [label, href] of HAIR_GUIDE_LINKS) {
    out = out.replace(label, () => `<a href="${href}">${label}</a>`);
  }
  return out;
}

function getHeroFactsForPage(page) {
  if (page.slug === 'cost') {
    return [
      { label: 'Standard / Sapphire', value: '€1,500 – €3,000' },
      { label: 'US / UK Savings', value: '~65% – 75% less' },
      { label: 'Pricing Basis', value: 'Flat Session Rate' },
    ];
  }
  if (page.slug === 'istanbul-packages') {
    return [
      { label: 'Hotel Included', value: '2–4 Nights (4★/5★)' },
      { label: 'Airports Served', value: 'IST & SAW Transfers' },
      { label: 'Flight Policy', value: 'Booked Separately' },
    ];
  }
  if (page.slug === 'afro-hair') {
    return [
      { label: 'Typical Grafts', value: '2,000 – 3,200' },
      { label: 'Punch Geometry', value: '0.85–1.05mm Curved' },
      { label: 'Specialized Cost', value: '€2,200 – €4,500' },
    ];
  }
  if (page.slug === 'crown') {
    return [
      { label: 'Typical Grafts', value: '1,500 – 2,500+' },
      { label: 'Implant Pattern', value: '360° Spiral Whorl' },
      { label: 'Full Maturation', value: '12 – 18 Months' },
    ];
  }
  if (page.slug === 'fue-vs-dhi') {
    return [
      { label: 'Sapphire Capacity', value: 'Up to 4,500–5,000' },
      { label: 'DHI Choi Pen', value: '2,500–3,500 / day' },
      { label: 'Unshaven Option', value: 'Possible with DHI' },
    ];
  }
  return [
    { label: 'Session Benchmark', value: '€1,500 – €4,500' },
    { label: 'Safe Graft Cap', value: '≤ 4,500–5,000 / day' },
    { label: 'Mandatory Check', value: 'HealthTürkiye + MD' },
  ];
}

function getEstimatorDefaults(page) {
  const defaultStage = page.slug === 'afro-hair' ? 'afro' : (page.slug === 'crown' ? 'crown' : 'nw4');
  const defaultMethod = page.slug === 'fue-vs-dhi' ? 'dhi' : 'sapphire';
  const selStageObj = HAIR_ESTIMATOR_CONFIG.stages.find(s => s.id === defaultStage) || HAIR_ESTIMATOR_CONFIG.stages[2];
  const selMethodObj = HAIR_ESTIMATOR_CONFIG.methods.find(m => m.id === defaultMethod) || HAIR_ESTIMATOR_CONFIG.methods[1];
  const selPkgObj = HAIR_ESTIMATOR_CONFIG.packages.find(p => p.id === 'std3') || HAIR_ESTIMATOR_CONFIG.packages[1];
  const initEurMin = selMethodObj.minEur + selPkgObj.addEur;
  const initEurMax = selMethodObj.maxEur + selPkgObj.addEur;
  const initEurMid = Math.round((initEurMin + initEurMax) / 2);
  const avgGrafts = (selStageObj.minGrafts + selStageObj.maxGrafts) / 2;
  const initPerGraftEur = (initEurMid / Math.max(1, avgGrafts)).toFixed(2);
  return {
    defaultStage,
    defaultMethod,
    selStageObj,
    selMethodObj,
    selPkgObj,
    initGrafts: `${selStageObj.minGrafts.toLocaleString('en-US')}&ndash;${selStageObj.maxGrafts.toLocaleString('en-US')} grafts`,
    initEurMin,
    initEurMax,
    initUsdMin: Math.round(initEurMin * 1.1),
    initUsdMax: Math.round(initEurMax * 1.1),
    initEurMid,
    initPerGraftEur,
    initUkEur: Math.round((selMethodObj.usEur * 0.65) / 1.1),
    initUsEur: Math.round(selMethodObj.usEur / 1.1),
    initSave: Math.max(40, Math.min(82, Math.round((1 - ((initEurMid * 1.1) / selMethodObj.usEur)) * 100))),
    initTrPct: Math.max(12, Math.min(92, Math.round(((initEurMid * 1.1) / selMethodObj.usEur) * 100))),
  };
}

function renderHairEstimator(page, settings = {}, est = getEstimatorDefaults(page)) {
  const { defaultStage, defaultMethod, selStageObj, selMethodObj, selPkgObj, initGrafts, initEurMin, initEurMax, initUsdMin, initUsdMax, initEurMid, initPerGraftEur, initUkEur, initUsEur, initSave, initTrPct } = est;

  const stageOpts = HAIR_ESTIMATOR_CONFIG.stages.map(s =>
    `<option value="${esc(s.label)}" data-gmin="${s.minGrafts}" data-gmax="${s.maxGrafts}"${s.id === defaultStage ? ' selected' : ''}>${esc(s.label)}</option>`
  ).join('');
  const methodOpts = HAIR_ESTIMATOR_CONFIG.methods.map(m =>
    `<option value="${esc(m.label)}" data-emin="${m.minEur}" data-emax="${m.maxEur}" data-us="${m.usEur}"${m.id === defaultMethod ? ' selected' : ''}>${esc(m.label)} (&euro;${m.minEur.toLocaleString('en-US')}&ndash;&euro;${m.maxEur.toLocaleString('en-US')})</option>`
  ).join('');
  const pkgOpts = HAIR_ESTIMATOR_CONFIG.packages.map(p =>
    `<option value="${esc(p.label)}" data-add="${p.addEur}"${p.id === 'std3' ? ' selected' : ''}>${esc(p.label)}</option>`
  ).join('');
  const clinicOpts = [
    '<option value="Compare 2–3 HealthTürkiye-Vetted Clinics (Recommended)">Compare 2–3 HealthT&uuml;rkiye-Vetted Clinics (Recommended)</option>',
    '<option value="Surgeon-Led Boutique Session Only">Surgeon-Led Boutique Session Only</option>',
    ...TOP_ISTANBUL_CLINICS.map(c => `<option value="${esc(c.name)}">${esc(c.name)} (${esc(c.district)})</option>`),
  ].join('');

  const deskBtns = [];
  if (settings.conciergeWhatsapp) {
    deskBtns.push(`<a class="bt" href="https://wa.me/${esc(settings.conciergeWhatsapp)}?text=Hi%20Trending%20Now%20Desk%2C%20please%20help%20compare%20accredited%20Istanbul%20hair%20clinics." target="_blank" rel="noopener">WhatsApp Our Desk &rarr;</a>`);
  }
  if (settings.conciergeTelegram) {
    deskBtns.push(`<a class="bt" href="https://t.me/${esc(settings.conciergeTelegram)}" target="_blank" rel="noopener">Telegram Desk &rarr;</a>`);
  }
  if (settings.contactEmail) {
    deskBtns.push(`<a class="bt" href="mailto:${esc(settings.contactEmail)}?subject=Istanbul%20Hair%20Clinic%20Quote%20Comparison">Email Research Desk</a>`);
  }

  const ZONE_ICONS = {
    temples: { label: 'Temples / DHI', sub: '1,200–1,800 Unshaven', svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M7.5 9.5 10 7.5M16.5 9.5 14 7.5"/></svg>' },
    nw2: { label: 'Norwood 2–3', sub: '1,500–2,200 Hairline', svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M8 9h8M9 13h6"/></svg>' },
    nw4: { label: 'Norwood 3V–4', sub: '2,200–3,200 Front+Mid', svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M7 8h10M8 12h8M9 16h6"/></svg>' },
    nw5: { label: 'Norwood 5–6', sub: '3,500–4,800 Full', svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M6 7h12M7 11h10M8 15h8M9 19h6"/></svg>' },
    crown: { label: 'Crown Only', sub: '1,500–2,500 Spiral', svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="8"/></svg>' },
    afro: { label: 'Afro Coils', sub: '2,000–3,200 C-Punch', svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/><path d="M8 10c1-2 3-2 4 0s3 2 4 0"/><path d="M8 14c1-2 3-2 4 0s3 2 4 0"/></svg>' },
  };

  const zoneGrid = `<div class="ht-zone-grid">` +
    HAIR_ESTIMATOR_CONFIG.stages.map(s => {
      const zi = ZONE_ICONS[s.id] || ZONE_ICONS.nw4;
      return `<button type="button" class="ht-zone-btn${s.id === defaultStage ? ' on' : ''}" data-stage-val="${esc(s.label)}" aria-pressed="${s.id === defaultStage ? 'true' : 'false'}">${zi.svg}<div>${esc(zi.label)}<small>${esc(zi.sub)}</small></div></button>`;
    }).join('') +
    `</div>`;

  const compareBars = `<div class="ht-bars">` +
    `<div class="ht-bar-row"><span>Turkey</span><div class="ht-bar-track"><div id="ht-bar-tr" class="ht-bar-fill" style="width:${initTrPct}%"></div></div><span id="ht-bar-tr-val">&euro;${initEurMid.toLocaleString('en-US')}</span></div>` +
    `<div class="ht-bar-row"><span>UK</span><div class="ht-bar-track"><div id="ht-bar-uk" class="ht-bar-fill ref" style="width:65%"></div></div><span id="ht-bar-uk-val">&euro;${initUkEur.toLocaleString('en-US')}</span></div>` +
    `<div class="ht-bar-row"><span>US</span><div class="ht-bar-track"><div class="ht-bar-fill ref" style="width:100%"></div></div><span id="ht-bar-us-val">&euro;${initUsEur.toLocaleString('en-US')}</span></div>` +
    `</div>`;

  return `<section id="ht-calc" class="ht-card ht-calc" aria-label="Graft and Istanbul Cost Estimator">` +
    `<div class="ht-calc-head"><div><p class="ht-eyebrow">Step 1 of 2 &middot; Interactive Cost Calculator</p>` +
    `<h2 style="margin:0">Estimate Your Grafts &amp; Fair Istanbul Budget</h2></div>` +
    `<div class="ht-curr-tabs" role="group" aria-label="Display currency">` +
    `<button type="button" class="ht-curr-btn on" data-curr="EUR" aria-pressed="true">EUR &euro;</button>` +
    `<button type="button" class="ht-curr-btn" data-curr="USD" aria-pressed="false">USD $</button>` +
    `<button type="button" class="ht-curr-btn" data-curr="GBP" aria-pressed="false">GBP &pound;</button></div></div>` +
    `<form id="ht-lead-form" action="/api/inquiry" method="POST">` +
    `<input type="hidden" name="source_page" value="${esc(page.path)}">` +
    `<input type="hidden" name="est_grafts" id="ht-in-grafts" value="${selStageObj.minGrafts}-${selStageObj.maxGrafts} grafts">` +
    `<input type="hidden" name="est_budget" id="ht-in-budget" value="EUR ${initEurMin}-${initEurMax} ($${initUsdMin}-$${initUsdMax} USD)">` +
    `<input type="text" name="company_website" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">` +
    zoneGrid +
    `<div class="ht-calc-split">` +
    `<div class="ht-fgrid">` +
    `<div><label class="ht-lbl" for="ht-stage">1. Hair Loss Pattern / Zone</label><select id="ht-stage" class="ht-in" name="hair_loss_stage">${stageOpts}</select></div>` +
    `<div><label class="ht-lbl" for="ht-tech">2. Surgical Technique Tier</label><select id="ht-tech" class="ht-in" name="preferred_tech">${methodOpts}</select></div>` +
    `<div><label class="ht-lbl" for="ht-pkg">3. Hospitality Package</label><select id="ht-pkg" class="ht-in" name="pkg_tier">${pkgOpts}</select></div>` +
    `<div><label class="ht-lbl" for="ht-type">4. Hair Texture</label><select id="ht-type" class="ht-in" name="hair_type"><option>Straight / Wavy</option><option${page.slug === 'afro-hair' ? ' selected' : ''}>Afro-Textured / Tight Coils</option><option>Curly / Coarse</option><option>Fine / Thinning Crown</option></select></div>` +
    `</div>` +
    `<div class="ht-kpi" aria-live="polite"><div class="ht-kpi-grid">` +
    `<div><span class="ht-kpi-lbl">Estimated Grafts</span><div id="ht-out-grafts" class="ht-kpi-val">${initGrafts}</div><div id="ht-out-pgraft" class="ht-kpi-sub">&approx; &euro;${initPerGraftEur} / graft</div></div>` +
    `<div><span class="ht-kpi-lbl">Estimated Istanbul Total</span><div id="ht-out-price" class="ht-kpi-val">&euro;${initEurMin.toLocaleString('en-US')} &ndash; &euro;${initEurMax.toLocaleString('en-US')} EUR</div><div id="ht-out-alt" class="ht-kpi-sub">&approx; $${initUsdMin.toLocaleString('en-US')} &ndash; $${initUsdMax.toLocaleString('en-US')} USD</div></div>` +
    `<div><span class="ht-kpi-lbl">Benchmark Savings</span><span id="ht-out-save" class="ht-save-badge">Save ~${initSave}% vs. US/UK</span></div>` +
    `</div><p id="ht-out" class="ht-out-line">Includes ${esc(selMethodObj.label)} + ${esc(selPkgObj.label)}. Round-trip flights excluded.</p>${compareBars}</div>` +
    `</div>` +
    `<div class="ht-step2"><p class="ht-eyebrow">Step 2 of 2 &middot; Trending Now Concierge Desk</p>` +
    `<h3 style="margin:2px 0 10px">Request Your Cost Checklist &amp; Accredited Clinic Quotes</h3>` +
    `<div id="ht-step2-sum" class="ht-step2-sum">Selected Estimate: <strong>${initGrafts} &middot; &euro;${initEurMin.toLocaleString('en-US')}&ndash;&euro;${initEurMax.toLocaleString('en-US')} EUR</strong> (${esc(selMethodObj.label)})</div>` +
    `<div id="ht-clinic-picked" class="ht-clinic-picked" style="display:none"></div>` +
    `<div style="margin:10px 0 12px"><label class="ht-lbl" for="ht-clinic">Preferred Clinic / Desk Matching Option</label><select id="ht-clinic" class="ht-in" name="clinic_choice">${clinicOpts}</select></div>` +
    `<div class="ht-fgrid">` +
    `<div><label class="ht-lbl" for="ht-name">Full Name *</label><input id="ht-name" class="ht-in" name="name" type="text" autocomplete="name" required placeholder="Your full name"></div>` +
    `<div><label class="ht-lbl" for="ht-email">Email for Written Clinic Quotes *</label><input id="ht-email" class="ht-in" name="email" type="email" autocomplete="email" required placeholder="name@email.com"></div>` +
    `<div><label class="ht-lbl" for="ht-wa">WhatsApp / Phone (Optional)</label><input id="ht-wa" class="ht-in" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+44 / +1 (optional)"></div>` +
    `<div><label class="ht-lbl" for="ht-win">Target Travel Window</label><select id="ht-win" class="ht-in" name="travel_window"><option>Within 30 days</option><option selected>Within 1–3 months</option><option>3–6 months (Planning)</option><option>Exploring options only</option></select></div>` +
    `</div>` +
    `<div style="margin-top:12px"><details class="ht-notes-toggle"><summary>Add Goals, Crown/Hairline Notes or Questions</summary><label class="ht-lbl" for="ht-notes" style="margin-top:8px">Notes (Optional)</label><textarea id="ht-notes" class="ht-in" name="notes" rows="3" placeholder="Optional: doctor-led hairline only, unshaven DHI, Afro consultation, or travel dates..."></textarea></details></div>` +
    `<div class="ht-form-foot"><span class="ht-privacy">All clinic quotes route privately through Trending Now&apos;s concierge form&mdash;never posted publicly (<a href="/about">Privacy Policy</a>).</span><button class="bt on" type="submit">Request Verified Quotes &rarr;</button></div>` +
    `<p id="ht-msg" style="display:none" role="status"></p>` +
    (deskBtns.length ? `<div class="ht-desk-box"><span>Direct Concierge Channel:</span>${deskBtns.join('')}</div>` : '') +
    `</div></form></section>`;
}

export function hairClusterPage(page, settings, siteUrl, nowMs = Date.now()) {
  const canon = `${siteUrl}${page.path}`;
  const title = clampTitle(page.title);
  const desc = clampMeta(page.metaDesc);
  const imgUrl = `${siteUrl}${page.image}`;
  const wordText = [
    page.title,
    page.quickAnswer,
    ...(page.sections || []).flatMap(s => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.table?.headers || []),
      ...(s.table?.rows || []).flat(),
      ...(s.subsections || []).flatMap(sub => [
        sub.heading,
        ...(sub.paragraphs || []),
        ...(sub.bullets || []),
        ...(sub.table?.headers || []),
        ...(sub.table?.rows || []).flat(),
      ]),
    ]),
    ...(page.faqs || []).flatMap(f => [f.q, f.a]),
    ...HAIR_TRANSPLANT_PAGES.map(s => `${s.title} ${s.metaDesc}`),
  ].join(' ');
  const readWords = wordText.trim().split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(5, Math.round(readWords / 190));
  const sourceUrls = (page.sources || []).map(s => s.url).filter(Boolean);
  const siblings = HAIR_TRANSPLANT_PAGES.filter(p => p.slug !== page.slug);
  const heroFacts = getHeroFactsForPage(page);
  const estDefaults = getEstimatorDefaults(page);

  const crumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteUrl}/guides` },
    { '@type': 'ListItem', position: 3, name: 'Hair Transplant Turkey', item: `${siteUrl}/hair-transplant-turkey` },
  ];
  if (!page.isPillar) {
    crumbItems.push({ '@type': 'ListItem', position: 4, name: page.shortLabel, item: canon });
  }

  const ldArr = [
    {
      '@context': 'https://schema.org',
      '@type': ['Article', 'MedicalWebPage'],
      headline: page.title,
      alternativeHeadline: desc,
      datePublished: page.publishedAt,
      dateModified: page.updatedAt,
      lastReviewed: page.updatedAt,
      description: desc,
      image: [{ '@type': 'ImageObject', url: imgUrl, width: 1200, height: 675 }],
      thumbnailUrl: imgUrl,
      wordCount: readWords,
      timeRequired: `PT${readMins}M`,
      articleSection: 'Hair Restoration & Istanbul Medical Tourism',
      keywords: page.keywords,
      about: {
        '@type': 'MedicalProcedure',
        name: 'Follicular Unit Extraction (FUE) & Direct Hair Implantation (DHI) in Istanbul, Turkey',
        procedureType: 'Surgical',
        bodyLocation: 'Scalp',
      },
      mainEntity: {
        '@type': 'Service',
        name: 'Istanbul Hair Transplant Independent Clinic Comparison & Cost Estimator Desk',
        serviceType: 'Medical Tourism Comparison & Concierge Inquiry Routing',
        areaServed: { '@type': 'City', name: 'Istanbul, Türkiye' },
        provider: { '@id': `${siteUrl}/#publisher` },
      },
      medicalAudience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
      inLanguage: 'en-US',
      isAccessibleForFree: true,
      publishingPrinciples: `${siteUrl}/about`,
      ...(sourceUrls.length ? { citation: sourceUrls, isBasedOn: sourceUrls } : {}),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.ht-lead'] },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canon },
      author: { '@type': 'Organization', name: `${settings.siteName} Medical Research Desk`, url: `${siteUrl}/about` },
      publisher: {
        '@type': ['Organization', 'NewsMediaOrganization'],
        '@id': `${siteUrl}/#publisher`,
        name: settings.siteName,
        url: siteUrl,
        sameAs: ['https://t.me/trendingrightnow_news'],
        logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png`, width: 256, height: 256 },
      },
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbItems },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (page.faqs || []).map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Istanbul Hair Transplant Graft & Cost Calculator',
      url: `${canon}#ht-calc`,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      description: 'Interactive graft estimator and Istanbul EUR/USD/GBP hair transplant package price comparison tool.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Hair Transplant Turkey Istanbul Resource Cluster',
      itemListElement: siblings.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${siteUrl}${s.path}`,
        name: s.title,
      })),
    },
  ];

  const ldScripts = `<script type="application/ld+json">${JSON.stringify(ldArr).replace(/<\//g, '<\\/')}</script>`;
  const preloadTag = `<link rel="preload" as="image" href="${esc(page.image)}" fetchpriority="high">`;
  let h = htmlHead(title, desc, canon, settings.geos, `${preloadTag}${ldScripts}`, 'article', imgUrl)
    .replace('<meta name="color-scheme" content="dark"><meta name="theme-color" content="#111111">', '<meta name="color-scheme" content="light"><meta name="theme-color" content="#F8F6F1">');
  h = h.replace(
    '</head>',
    () => `<meta property="article:published_time" content="${esc(page.publishedAt)}"><meta property="article:modified_time" content="${esc(page.updatedAt)}"><meta property="og:updated_time" content="${esc(page.updatedAt)}"><meta property="article:section" content="Hair Transplant Turkey"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;600;700&family=Plus+Jakarta+Sans:wght@400;500;550;600;650;700;750&display=swap" rel="stylesheet"><link rel="stylesheet" href="/hair.css?v=5"></head>`
  );
  h = h.replace('<body>', () => '<body class="ht-page">');
  h += hairHeader(settings.siteName, page.path) + '<main class="w">';

  const backCrumbs = page.isPillar
    ? [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides' }]
    : [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides' }, { label: 'Hair Transplant Turkey', href: '/hair-transplant-turkey' }];
  const backLinks = backCrumbs
    .map(c => `<a href="${esc(c.href)}">${esc(c.label)}</a>`)
    .concat([`<span>${esc(page.isPillar ? 'Hair Transplant Turkey' : page.shortLabel)}</span>`])
    .join(' <span>/</span> ');
  h += `<nav class="ht-crumbs" aria-label="Breadcrumb"><a class="bt" href="${esc(page.isPillar ? '/guides' : '/hair-transplant-turkey')}" data-bk="1">&larr; Back</a><div>${backLinks}</div></nav>`;

  h += `<section class="ht-card ht-hero" aria-label="Guide Overview">`;
  h += `<div class="ht-meta-row"><span class="ht-tag">Istanbul Medical Guide</span><span>ISHRS &amp; HealthT&uuml;rkiye Cross-Checked</span><span>&middot;</span><span>Updated <time datetime="${esc(page.updatedAt)}">${page.updatedAt.slice(0, 10)}</time></span><span>&middot;</span><span>${readMins} min read</span></div>`;
  h += `<h1>${esc(page.title)}</h1>`;
  h += `<div class="ht-byline">${SHIELD_ICON}<span>Prepared by <strong>${esc(settings.siteName)} Medical Research Desk</strong> &middot; Fact-checked against Ministry of Health (HealthT&uuml;rkiye) rules &amp; ISHRS standards &middot; Independent comparison guide (<a href="/about">Editorial Policy</a>)</span></div>`;
  h += `<div class="ht-hero-grid"><figure><img src="${esc(page.image)}" alt="${esc(page.imageAlt)}" width="1200" height="675" decoding="async" fetchpriority="high"><figcaption>${esc(page.imageAlt)}</figcaption></figure>`;
  h += `<div class="ht-verdict"><div><p class="ht-eyebrow">Key Clinical &amp; Pricing Verdict</p><p class="ht-lead">${esc(page.quickAnswer)}</p></div>`;
  h += `<div class="ht-facts">${heroFacts.map(f => `<div class="ht-fact"><span>${esc(f.label)}</span><b>${esc(f.value)}</b></div>`).join('')}</div>`;
  h += `<div class="ht-hero-cta"><a class="bt on" href="#ht-calc">Calculate Grafts &amp; Cost &rarr;</a><a class="bt" href="${page.isPillar ? '#top-clinics' : '#sources'}">${page.isPillar ? 'Compare Top Clinics' : 'Verify Clinics Checklist'}</a></div>`;
  h += `<ul class="ht-trust-strip" aria-label="Service guarantees"><li>HealthT&uuml;rkiye Verification Checks</li><li>Private Concierge Routing (Zero Spam)</li><li>Free Written Multi-Clinic Quotes</li></ul></div></div>`;
  h += `</section>`;

  // Mobile collapsible TOC (shown <980px, hidden on desktop via CSS)
  const tocItems = [`<li><a href="#ht-calc">Graft &amp; Cost Calculator</a></li>`];
  (page.sections || []).forEach(sec => {
    tocItems.push(`<li><a href="#${esc(sec.id)}">${esc(sec.heading)}</a></li>`);
  });
  if (page.isPillar) {
    tocItems.push(`<li><a href="#top-clinics">Top Istanbul Clinics</a></li>`);
    tocItems.push(`<li><a href="#decision-guide">Specialty Guide Navigator</a></li>`);
  }
  tocItems.push(`<li><a href="#cluster-guides">6-Part Turkey Library</a></li>`);
  tocItems.push(`<li><a href="#faq">Patient FAQs</a></li>`);
  tocItems.push(`<li><a href="#sources">Verification &amp; Disclaimer</a></li>`);
  h += `<details class="ht-mob-toc"><summary>In This Guide (${tocItems.length} Sections)</summary><ul>${tocItems.join('')}</ul></details>`;

  h += `<div class="ht-cols"><div class="ht-main">`;
  h += renderHairEstimator(page, settings, estDefaults);

  h += `<article class="ht-card" id="${esc(page.slug)}">`;
  for (const sec of page.sections || []) {
    h += `<section id="${esc(sec.id)}"><h2>${esc(sec.heading)}</h2>`;
    for (const para of sec.paragraphs || []) {
      h += `<p>${linkHairGuides(para)}</p>`;
    }
    if (sec.table) h += renderGuideTable(sec.table, true);
    if (sec.bullets?.length) {
      h += '<ul class="ht-bullets">' + sec.bullets.map(b => `<li>${linkHairGuides(b)}</li>`).join('') + '</ul>';
    }
    for (const sub of sec.subsections || []) {
      h += `<h3>${esc(sub.heading)}</h3>`;
      for (const para of sub.paragraphs || []) {
        h += `<p>${linkHairGuides(para)}</p>`;
      }
      if (sub.table) h += renderGuideTable(sub.table, true);
      if (sub.bullets?.length) {
        h += '<ul class="ht-bullets">' + sub.bullets.map(b => `<li>${linkHairGuides(b)}</li>`).join('') + '</ul>';
      }
    }
    if (page.isPillar && sec.id === 'donor-graft-math') {
      h += `<div class="ht-visual-duo">` +
        `<a class="ht-visual-card" href="/hair-transplant-turkey/cost"><img src="/img/hair-turkey/cost-turkey-breakdown.jpg" alt="Sterile surgical calipers and pricing breakdown setup" width="1200" height="675" loading="lazy" decoding="async"><div class="ht-visual-card-body"><strong>Turkey Cost &amp; Hidden-Fee Audit &rarr;</strong><span>EUR/USD comparison &amp; what €1,200 quotes leave out</span></div></a>` +
        `<a class="ht-visual-card" href="/hair-transplant-turkey/fue-vs-dhi"><img src="/img/hair-turkey/fue-vs-dhi-turkey.jpg" alt="Sapphire V-blades and Choi DHI implanter surgical tray" width="1200" height="675" loading="lazy" decoding="async"><div class="ht-visual-card-body"><strong>Sapphire FUE vs. DHI Choice &rarr;</strong><span>Canal physics, shave-free DHI &amp; healing timelines</span></div></a>` +
        `</div>`;
    }
    h += '</section>';
  }

  if (page.isPillar) {
    h += `<section id="top-clinics"><h2>Top Accredited Istanbul Clinics &amp; Medical Centers (Desk Quotes Only)</h2>` +
      `<p>Compare six widely researched surgical hospitals and team-based clinics across Istanbul&apos;s European and Asian corridors. To shield you from unverified brokers and ensure written itemized contracts with named doctors, direct clinic websites and phone numbers are omitted&mdash;request quotes and HealthT&uuml;rkiye license checks exclusively through our desk below.</p>` +
      `<div class="ht-clinic-filters" role="group" aria-label="Filter Istanbul clinics by surgical model">` +
      `<button type="button" class="ht-filter-btn on" data-cfilter="all" aria-pressed="true">All Centers (6)</button>` +
      `<button type="button" class="ht-filter-btn" data-cfilter="boutique" aria-pressed="false">Surgeon-Led Boutique</button>` +
      `<button type="button" class="ht-filter-btn" data-cfilter="hospital" aria-pressed="false">JCI Hospital</button>` +
      `<button type="button" class="ht-filter-btn" data-cfilter="team" aria-pressed="false">Specialist Team Packages</button>` +
      `</div><div class="ht-clinic-grid">`;
    for (const cl of TOP_ISTANBUL_CLINICS) {
      h += `<article class="ht-clinic-card" data-cfilter="${esc(cl.category || 'team')}"><div>` +
        `<p class="ht-clinic-eyebrow">${esc(cl.model)}${cl.dailyFocus ? ` &middot; ${esc(cl.dailyFocus)}` : ''}</p>` +
        `<h3 class="ht-clinic-name">${esc(cl.name)}</h3><p class="ht-clinic-loc">${esc(cl.district)}</p>` +
        `<ul class="ht-clinic-meta">` +
        `<li><strong>Techniques:</strong> ${esc(cl.techniques)}</li>` +
        `<li><strong>Indicative Range:</strong> ${esc(cl.priceRange)}</li>` +
        `<li><strong>Best Suited For:</strong> ${esc(cl.bestFor)}</li>` +
        `</ul></div>` +
        `<button type="button" class="bt on ht-pick-clinic" data-clinic="${esc(cl.name)}">Shortlist &amp; Request Quote &rarr;</button>` +
        `</article>`;
    }
    h += `</div><p class="m">Independent profiles reflect public facility models and indicative clinic market brackets; bookings, HealthT&uuml;rkiye license lookups, and written itemized quotes are coordinated privately via <a href="#ht-calc">our consultation form</a>.</p></section>`;

    h += `<section id="decision-guide"><h2>Match Your Goal to the Right Istanbul Specialty Guide</h2><p>Because donor curl shape, crown vortex geometry, and bundled hotel transport change surgery day dramatically, use the quick guide matrix below to jump straight to your clinical path:</p>`;
    h += `<div class="ht-tbl-wrap"><table class="ht-tbl"><caption>Istanbul Patient Decision Matrix</caption><thead><tr><th>Your Situation or Question</th><th>Recommended Guide</th><th>Typical Istanbul Budget</th><th>Top Verification Priority</th></tr></thead><tbody>` +
      `<tr><td data-label="Your Situation or Question">Comparing full EUR/USD prices vs. US/UK</td><td data-label="Recommended Guide"><a href="/hair-transplant-turkey/cost"><strong>Cost Breakdown Guide</strong></a></td><td data-label="Typical Istanbul Budget">&euro;1,500&ndash;&euro;4,500</td><td data-label="Top Verification Priority">Ask for written itemized fees &amp; exclude flights</td></tr>` +
      `<tr><td data-label="Your Situation or Question">Checking hotels, VIP cars &amp; 4-day itinerary</td><td data-label="Recommended Guide"><a href="/hair-transplant-turkey/istanbul-packages"><strong>Istanbul Packages Guide</strong></a></td><td data-label="Typical Istanbul Budget">&euro;1,800&ndash;&euro;4,500+</td><td data-label="Top Verification Priority">Match IST vs. SAW airport to hospital district</td></tr>` +
      `<tr><td data-label="Your Situation or Question">Coiled Type 4A–4C Afro hair restoration</td><td data-label="Recommended Guide"><a href="/hair-transplant-turkey/afro-hair"><strong>Afro Hair Turkey Guide</strong></a></td><td data-label="Typical Istanbul Budget">&euro;2,200&ndash;&euro;4,500</td><td data-label="Top Verification Priority">0.85–1.05mm curved test punch &amp; CCCA screen</td></tr>` +
      `<tr><td data-label="Your Situation or Question">Thinning spiral vertex / crown coverage</td><td data-label="Recommended Guide"><a href="/hair-transplant-turkey/crown"><strong>Crown Restoration Guide</strong></a></td><td data-label="Typical Istanbul Budget">&euro;1,800&ndash;&euro;3,800</td><td data-label="Top Verification Priority">Plan 12–18m growth &amp; conservative donor reserve</td></tr>` +
      `<tr><td data-label="Your Situation or Question">Choosing Steel FUE, Sapphire blades or DHI pens</td><td data-label="Recommended Guide"><a href="/hair-transplant-turkey/fue-vs-dhi"><strong>FUE vs. Sapphire &amp; DHI</strong></a></td><td data-label="Typical Istanbul Budget">&euro;1,500&ndash;&euro;4,000+</td><td data-label="Top Verification Priority">Pick by graft count &amp; unshaven needs, not hype</td></tr>` +
      `</tbody></table></div></section>`;
  }

  h += `<section id="cluster-guides"><h2>Complete Hair Transplant Turkey Resource Library</h2><div class="ht-lib-grid">`;
  for (const s of HAIR_TRANSPLANT_PAGES) {
    const isCurr = s.slug === page.slug;
    h += `<article class="ht-lib-card${isCurr ? ' is-current' : ''}">` +
      `<a href="${esc(s.path)}"><img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" width="1200" height="675" loading="lazy" decoding="async"></a>` +
      `<div class="ht-lib-body"><span class="ht-lib-kicker">${isCurr ? 'Currently Viewing' : (s.isPillar ? 'Main Pillar Hub' : 'Specialty Guide')}</span>` +
      `<h3 class="ht-lib-title"><a href="${esc(s.path)}">${esc(s.title)}</a></h3>` +
      `<p class="ht-lib-desc">${esc(s.metaDesc)}</p>` +
      `<a class="ht-lib-link" href="${esc(s.path)}">${isCurr ? 'Top of this guide &uarr;' : 'Read full guide &rarr;'}</a></div></article>`;
  }
  h += '</div></section>';

  if (page.faqs?.length) {
    h += '<section id="faq"><h2>Frequently Asked Questions</h2>';
    page.faqs.forEach((f, idx) => {
      h += `<details class="ht-faq"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`;
    });
    h += '</section>';
  }

  if (page.sources?.length) {
    h += '<section id="sources"><h2>Medical Verification &amp; Accreditation Sources</h2><ul>';
    for (const s of page.sources) {
      h += `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`;
    }
    h += '</ul><div class="ht-disclaimer"><strong>Editorial &amp; Medical Disclaimer:</strong> This guide is provided for independent educational and clinic-comparison research only and does not substitute for an in-person clinical examination by a licensed dermatologist or hair restoration surgeon. Always verify operating center licensing via <a href="https://www.healthturkiye.com/" target="_blank" rel="noopener">HealthT&uuml;rkiye</a> before booking travel.</div></section>';
  }

  h += '</article></div>';

  h += `<aside class="ht-rail" aria-label="Contents and Clinic Safety Checklist">`;
  h += `<nav id="toc" class="ht-card" aria-label="Table of contents"><h2>In This Research Hub</h2><ul class="ht-toc-list">`;
  h += `<li><a href="#ht-calc">1. Graft &amp; Cost Calculator</a></li>`;
  (page.sections || []).forEach((sec, idx) => {
    h += `<li><a href="#${esc(sec.id)}">${idx + 2}. ${esc(sec.heading)}</a></li>`;
  });
  if (page.isPillar) {
    h += `<li><a href="#top-clinics">Top Accredited Istanbul Clinics</a></li>`;
    h += `<li><a href="#decision-guide">Specialty Guide Navigator</a></li>`;
  }
  h += `<li><a href="#cluster-guides">6-Part Turkey Library</a></li>`;
  h += `<li><a href="#faq">Patient FAQs</a></li>`;
  h += `<li><a href="#sources">Verification &amp; Disclaimer</a></li></ul></nav>`;

  h += `<div class="ht-safety-card"><h3>4 Checks Before Paying Any Clinic Deposit</h3><ul>` +
    `<li>Active <strong>HealthT&uuml;rkiye</strong> facility authorization ID</li>` +
    `<li>Written name &amp; license of your operating MD</li>` +
    `<li>Safe single-day donor harvest (&le; 4,500–5,000 grafts)</li>` +
    `<li>Itemized EUR/USD quote noting flights &amp; PRP</li></ul>` +
    `<a class="bt on" style="width:100%;box-sizing:border-box" href="#ht-calc">Run Free Estimator &rarr;</a></div>`;
  h += `</aside></div>`;

  h += `<div class="ht-hero-cta" style="margin-top:8px">${page.isPillar ? '' : `<a class="bt on" href="/hair-transplant-turkey">&larr; Main Turkey Guide</a>`}<a class="bt" href="/guides">All Research Guides</a><a class="bt" href="/">Live Top Stories</a></div></main>`;

  // Sticky mobile bottom CTA bar (hidden on desktop via CSS, hidden when calc is in view via JS)
  h += `<div id="ht-mob-bar" class="ht-mob-bar"><div class="ht-mob-bar-txt"><strong id="ht-mob-est">&euro;${estDefaults.initEurMin.toLocaleString('en-US')} &ndash; &euro;${estDefaults.initEurMax.toLocaleString('en-US')} &middot; ${estDefaults.initGrafts}</strong>Istanbul All-Inclusive</div><a class="bt on" href="#ht-calc">Get Quote &rarr;</a></div>`;

  return h + htmlFoot(settings.contactEmail, true).replace('</body>', () => `<script defer src="/ht.js?v=5"></script></body>`);
}

export function inquiryConfirmationPage({ ok, leadId, name, estGrafts, estBudget, message, backUrl = '/hair-transplant-turkey' }, settings, siteUrl) {
  const title = clampTitle(ok ? `Assessment Request Received — ${settings.siteName}` : `Check Form Details — ${settings.siteName}`);
  const desc = clampMeta(`Confirmation status for your Istanbul Hair Transplant cost estimate and accredited clinic verification checklist inquiry on ${settings.siteName}.`);
  let h = htmlHead(title, desc, `${siteUrl}${backUrl}`, settings.geos, '', 'website', `${siteUrl}/og.png`, true)
    .replace('<meta name="color-scheme" content="dark"><meta name="theme-color" content="#111111">', '<meta name="color-scheme" content="light"><meta name="theme-color" content="#F8F6F1">');
  h = h.replace('</head>', () => '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;600;700&family=Plus+Jakarta+Sans:wght@400;500;550;600;650;700;750&display=swap" rel="stylesheet"><link rel="stylesheet" href="/hair.css?v=5"></head>');
  h = h.replace('<body>', () => '<body class="ht-page">');
  h += hairHeader(settings.siteName, backUrl) +
    `<main class="w">` +
    `<nav class="ht-crumbs" aria-label="Breadcrumb"><a class="bt" href="${esc(backUrl)}" data-bk="1">&larr; Back</a><div><a href="/">Home</a> <span>/</span> <a href="/hair-transplant-turkey">Hair Transplant Turkey</a> <span>/</span> <span>Inquiry</span></div></nav>` +
    `<article class="ht-card"><h1>${ok ? `Assessment Request #${esc(leadId)} Received` : 'Unable to Submit Inquiry'}</h1>` +
    `<p class="${ok ? 'ht-msg-ok' : 'ht-msg-err'}" style="margin:12px 0">${esc(message)}</p>` +
    (ok && name ? `<p><strong>Name:</strong> ${esc(name)}${estGrafts ? ` &middot; <strong>Estimated:</strong> ${esc(estGrafts)}` : ''}${estBudget ? ` (${esc(estBudget)})` : ''}</p>` : '') +
    `<div class="ht-hero-cta" style="margin-top:16px"><a class="bt on" href="${esc(backUrl)}">&larr; Back to Guide</a><a class="bt" href="/hair-transplant-turkey/cost">Cost Guide</a><a class="bt" href="/">Top stories</a></div></article></main>` +
    htmlFoot(settings.contactEmail, true);
  return h;
}

export function aboutPage(settings, siteUrl) {
  const title = clampTitle(`About ${settings.siteName} — Editorial Policy & News Standards`);
  const desc = clampMeta(`Learn how ${settings.siteName} verifies breaking news feeds across multiple independent outlets, enforces factual editorial standards, and publishes corrections.`);
  const aboutLd = `<script type="application/ld+json">${JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: title,
      url: `${siteUrl}/about`,
      description: desc,
      mainEntity: {
        '@type': ['Organization', 'NewsMediaOrganization'],
        '@id': `${siteUrl}/#publisher`,
        name: settings.siteName,
        url: `${siteUrl}/`,
        sameAs: ['https://t.me/trendingrightnow_news'],
        publishingPrinciples: `${siteUrl}/about`,
        contactPoint: { '@type': 'ContactPoint', contactType: 'editorial', email: settings.contactEmail },
        logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png`, width: 256, height: 256 },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${siteUrl}/about` },
      ],
    },
  ]).replace(/<\//g, '<\\/')}</script>`;
  return htmlHead(
    title,
    desc,
    `${siteUrl}/about`,
    settings.geos,
    aboutLd,
    'website',
    `${siteUrl}/og.png`
  ) +
    siteHeader(settings.siteName, '') +
    `<main class="w">` +
    renderBackBar([{ label: 'Home', href: '/' }], 'About', '/') +
    `<article class="c"><h1>About ${esc(settings.siteName)} — Editorial Policy &amp; News Standards</h1>` +
    `<p>${esc(settings.siteName)} is an independent digital news desk delivering clear, source-verified briefings on fast-moving stories across entertainment, sports, gaming, technology, science, and world news.</p>` +
    `<section><h2>Verification &amp; Multi-Outlet Sourcing</h2>` +
    `<p>Every briefing published on this platform goes through automated multi-source corroboration and factual grounding checks. Before an article appears on ${esc(settings.siteName)}, key entities, dates, statistics, and event timelines must appear across at least two independent public news outlets. Each published briefing links transparently to its source reports and clearly states when details remain under review or await official confirmation.</p>` +
    `<ul><li>Every claim, figure, and calendar reference is checked against listed primary news publications before release.</li>` +
    `<li>Developing stories receive chronological timestamped updates whenever credible new details emerge from partner feeds.</li>` +
    `<li>Unverified rumors, single-source claims, spam links, and graphic violence are automatically excluded from publication.</li></ul></section>` +
    `<section><h2>Editorial Independence, Privacy &amp; Corrections</h2>` +
    `<p>Our articles prioritize factual clarity, direct answers, and scannable summaries without intrusive popups or behavioral ad trackers. We never collect IP addresses or personal reader profiles. When a verifiable error or material omission is confirmed, our editorial desk appends a dated correction notice and updates affected timelines promptly.</p>` +
    `<ul><li>Follow breaking updates on <a href="https://t.me/trendingrightnow_news" rel="noopener">Telegram</a> or subscribe directly via our <a href="/rss.xml">RSS feed</a> and <a href="/news-sitemap.xml">Google News sitemap</a>.</li>` +
    `<li>Report factual corrections or editorial inquiries directly to <a href="mailto:${esc(settings.contactEmail)}">${esc(settings.contactEmail)}</a>.</li></ul></section></article>` +
    `<div class="f">${NAV_CATEGORIES.map(c => `<a class="bt" href="/c/${slugify(c)}">${esc(c)}</a>`).join('')}<a class="bt on" href="/">Top stories</a></div></main>` +
    htmlFoot(settings.contactEmail);
}

export function notFoundPage(settings, siteUrl) {
  return htmlHead(
    `Page Not Found — ${settings.siteName}`,
    clampMeta(`The requested page could not be found on ${settings.siteName}. Browse top live trending briefings or search by topic.`),
    '',
    [],
    '',
    'website',
    `${siteUrl}/og.png`,
    true
  ) +
    siteHeader(settings.siteName, '') +
    `<main class="w">` +
    renderBackBar([{ label: 'Home', href: '/' }], 'Not Found', '/') +
    `<article class="c"><h1>Page not found</h1><p>This URL has no active briefings right now. Browse Top stories or search for another topic.</p>` +
    `<div class="f" style="margin-top:8px"><a class="bt on" href="/">Top stories</a><a class="bt" href="/search">Search briefings</a></div></article></main>` +
    htmlFoot(settings.contactEmail);
}

export const gonePage = (siteUrl = '') =>
  `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="robots" content="noindex,follow"><title>Post Expired</title><link rel="icon" type="image/svg+xml" href="/favicon.svg"><style>${CSS}</style></head><body><main class="w"><div class="f m"><a class="bt" href="/" data-bk="1">&larr; Back</a></div><article class="c"><h1>This briefing is no longer active</h1><p>This story has rotated out of the current trending window.</p><p style="margin-top:8px"><a class="bt on" href="${esc(siteUrl || '/')}">View Top stories</a></p></article></main><script>${BACK_SCRIPT}</script></body></html>`;

export const endedPage = () =>
  `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="robots" content="noindex"><title>Site Ended</title><style>${CSS}</style></head><body><main class="w"><article class="c"><h1>This site has ended</h1><p>This trend site has concluded its run.</p></article></main></body></html>`;
