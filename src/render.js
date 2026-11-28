/**
 * Server-rendered HTML templates, inline CSS (< 1.5KB), JSON-LD schemas,
 * pagination, search, progressive back bar, and Google News dark cluster UI.
 */

import { formatDisplayTopic, stripInlineSourceTags } from './config.js';
import { PILLAR_GUIDES, getPillarForCategory } from './pillars.js';
import { HAIR_TRANSPLANT_PAGES, HAIR_ESTIMATOR_CONFIG, HAIR_KEYWORD_MATRIX, rankKeywordOpportunities } from './hair-cluster.js';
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

export const CALC_SCRIPT = `(function(){var f=document.getElementById('ht-calc');if(!f)return;function u(){var s=f.querySelector('[name=hair_loss_stage]').selectedOptions[0],m=f.querySelector('[name=preferred_tech]').selectedOptions[0],p=f.querySelector('[name=pkg_tier]').selectedOptions[0],g=s.dataset.gmin+'-'+s.dataset.gmax+' grafts',e1=(+m.dataset.emin)+(+p.dataset.add),e2=(+m.dataset.emax)+(+p.dataset.add),u1=Math.round(e1*1.1),u2=Math.round(e2*1.1),sv=Math.max(40,Math.round((1-(e1+e2)/2/(+m.dataset.us))*100)),o=document.getElementById('ht-out');if(o)o.textContent='Estimated: '+g+' | EUR '+e1+'-'+e2+' ($'+u1+'-$'+u2+' USD) | ~'+sv+'% less vs. US/UK';var ig=document.getElementById('ht-in-grafts'),ib=document.getElementById('ht-in-budget');if(ig)ig.value=g;if(ib)ib.value='EUR '+e1+'-'+e2+' ($'+u1+'-$'+u2+' USD)';}f.querySelectorAll('select').forEach(function(el){el.addEventListener('change',u)});u();var lf=document.getElementById('ht-lead-form');if(lf)lf.addEventListener('submit',function(ev){ev.preventDefault();var msg=document.getElementById('ht-msg'),btn=lf.querySelector('[type=submit]');if(btn)btn.disabled=true;fetch('/api/inquiry',{method:'POST',headers:{'Accept':'application/json'},body:new FormData(lf)}).then(function(r){return r.json()}).then(function(d){if(msg){msg.textContent=d.ok?('Assessment request #'+d.id+' received. '+d.message):(d.error||'Check required fields.');msg.style.display='block';}if(d.ok)lf.reset();u();}).catch(function(){lf.submit();}).finally(function(){if(btn)btn.disabled=false;});});})();`;
export const CALC_SCRIPT_HASH = 'sha256-gehlFqW++B5Dd7ugnIEu+QCzhafzMrjY8ALHtRvricg=';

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

function htmlFoot(email) {
  const catSilos = NAV_CATEGORIES.slice(0, 8)
    .map(c => `<a href="/c/${slugify(c)}">${esc(c)}</a>`)
    .join(' · ');
  const yr = new Date().getFullYear();
  return `<footer class="w m" role="contentinfo"><p>Hubs: <a href="/">Home</a> · <a href="/guides">Guides</a> · <a href="/hair-transplant-turkey">Hair Transplant Turkey</a> · ${catSilos}</p><p>Recommended Utilities: <a href="https://zixtool.online" target="_blank" rel="noopener">ZixTool Free Web Tools</a> · <a href="https://zixtool.online/tip-calculator/" target="_blank" rel="noopener">Tip Calculator</a> · <a href="https://zixtool.online/percentage-calculator/" target="_blank" rel="noopener">Percentage Calculator</a> · <a href="https://zixtool.online/percentage-increase-calculator/" target="_blank" rel="noopener">Percentage Increase Calculator</a> · <a href="https://zixtool.online/body-fat-percentage-calculator/" target="_blank" rel="noopener">Body Fat Calculator</a> · <a href="https://zixtool.online/whatsapp-dp-status-downloader/" target="_blank" rel="noopener">WhatsApp DP Downloader</a></p><p>© ${yr} Factual briefings from public news sources · <a href="mailto:${esc(email)}">${esc(email)}</a> · <a href="/about">About</a> · <a href="/rss.xml">RSS</a> · <a href="/sitemap.xml">Sitemap</a></p></footer><script>${BACK_SCRIPT}</script></body></html>`;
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

function renderGuideTable(tbl) {
  if (!tbl?.headers?.length || !tbl?.rows?.length) return '';
  const th = tbl.headers.map(c => `<th style="border-bottom:1px solid #234;padding:6px 8px;text-align:left">${esc(c)}</th>`).join('');
  const trs = tbl.rows.map(r => `<tr>${r.map(c => `<td style="border-bottom:1px solid #234;padding:6px 8px;vertical-align:top">${esc(c)}</td>`).join('')}</tr>`).join('');
  return `<div style="overflow-x:auto;margin:8px 0"><table style="width:100%;border-collapse:collapse;font-size:14px">${tbl.caption ? `<caption class="m" style="text-align:left;margin-bottom:4px">${esc(tbl.caption)}</caption>` : ''}<thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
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

function renderHairEstimator(page) {
  const defaultStage = page.slug === 'afro-hair' ? 'afro' : (page.slug === 'crown' ? 'crown' : 'nw4');
  const defaultMethod = page.slug === 'fue-vs-dhi' ? 'dhi' : 'sapphire';
  const fieldStyle = 'width:100%;box-sizing:border-box;padding:8px 10px;background:#111;color:#eef;border:1px solid #234;border-radius:6px;font:inherit;font-size:14px';
  const labelStyle = 'display:block;font-size:12px;color:#89a;margin:0 0 4px';

  const stageOpts = HAIR_ESTIMATOR_CONFIG.stages.map(s =>
    `<option value="${esc(s.label)}" data-gmin="${s.minGrafts}" data-gmax="${s.maxGrafts}"${s.id === defaultStage ? ' selected' : ''}>${esc(s.label)}</option>`
  ).join('');
  const methodOpts = HAIR_ESTIMATOR_CONFIG.methods.map(m =>
    `<option value="${esc(m.label)}" data-emin="${m.minEur}" data-emax="${m.maxEur}" data-us="${m.usEur}"${m.id === defaultMethod ? ' selected' : ''}>${esc(m.label)} (&euro;${m.minEur}&ndash;&euro;${m.maxEur})</option>`
  ).join('');
  const pkgOpts = HAIR_ESTIMATOR_CONFIG.packages.map(p =>
    `<option value="${esc(p.label)}" data-add="${p.addEur}"${p.id === 'std3' ? ' selected' : ''}>${esc(p.label)}</option>`
  ).join('');

  return `<section id="ht-calc" class="c" aria-label="Graft and Istanbul Cost Estimator">` +
    `<p class="m"><strong>Istanbul Graft &amp; Cost Estimator</strong> · Get Transparent Clinic Quotes</p>` +
    `<h2 style="margin-bottom:8px">Estimate Your Grafts &amp; Request Accredited Istanbul Quotes</h2>` +
    `<form id="ht-lead-form" action="/api/inquiry" method="POST">` +
    `<input type="hidden" name="source_page" value="${esc(page.path)}">` +
    `<input type="hidden" name="est_grafts" id="ht-in-grafts" value="2200-3200 grafts">` +
    `<input type="hidden" name="est_budget" id="ht-in-budget" value="EUR 2050-3250 ($2255-$3575 USD)">` +
    `<input type="text" name="company_website" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">` +
    `<div class="r g" style="gap:10px">` +
    `<div><label style="${labelStyle}" for="ht-stage">1. Hair Loss Pattern / Zone</label><select id="ht-stage" name="hair_loss_stage" style="${fieldStyle}">${stageOpts}</select></div>` +
    `<div><label style="${labelStyle}" for="ht-tech">2. Surgical Technique Tier</label><select id="ht-tech" name="preferred_tech" style="${fieldStyle}">${methodOpts}</select></div>` +
    `<div><label style="${labelStyle}" for="ht-pkg">3. Hospitality Package</label><select id="ht-pkg" name="pkg_tier" style="${fieldStyle}">${pkgOpts}</select></div>` +
    `<div><label style="${labelStyle}" for="ht-type">4. Hair Texture</label><select id="ht-type" name="hair_type" style="${fieldStyle}"><option>Straight / Wavy</option><option${page.slug === 'afro-hair' ? ' selected' : ''}>Afro-Textured / Tight Coils</option><option>Curly / Coarse</option><option>Fine / Thinning Crown</option></select></div>` +
    `</div>` +
    `<p id="ht-out" class="sum" style="margin:10px 0"><strong>Estimated:</strong> 2,200&ndash;3,200 grafts &middot; &euro;2,050&ndash;&euro;3,250 ($2,255&ndash;$3,575 USD)</p>` +
    `<div class="r g" style="gap:10px">` +
    `<div><label style="${labelStyle}" for="ht-name">Full Name *</label><input id="ht-name" name="name" type="text" required placeholder="Alex Morgan" style="${fieldStyle}"></div>` +
    `<div><label style="${labelStyle}" for="ht-email">Email for Written Clinic Quotes *</label><input id="ht-email" name="email" type="email" required placeholder="you@example.com" style="${fieldStyle}"></div>` +
    `<div><label style="${labelStyle}" for="ht-wa">WhatsApp / Phone (Optional)</label><input id="ht-wa" name="whatsapp" type="text" placeholder="+44 / +1..." style="${fieldStyle}"></div>` +
    `<div><label style="${labelStyle}" for="ht-win">Target Travel Window</label><select id="ht-win" name="travel_window" style="${fieldStyle}"><option>Within 30 days</option><option selected>Within 1–3 months</option><option>3–6 months (Planning)</option><option>Exploring options only</option></select></div>` +
    `</div>` +
    `<div style="margin:8px 0"><label style="${labelStyle}" for="ht-notes">Goals, Crown/Hairline Notes or Preferred Clinics</label><input id="ht-notes" name="notes" type="text" placeholder="Optional: e.g., doctor-led hairline only, unshaven DHI, HealthTürkiye check..." style="${fieldStyle}"></div>` +
    `<div class="f j" style="margin-top:8px"><span class="m">Privacy: Zero IP tracking · Information matches you with HealthTürkiye verification checklists.</span><button class="bt on" type="submit">Request Free Assessment &rarr;</button></div>` +
    `<p id="ht-msg" class="u" style="display:none;margin-top:8px"></p>` +
    `</form></section>`;
}

export function hairClusterPage(page, settings, siteUrl, nowMs = Date.now()) {
  const canon = `${siteUrl}${page.path}`;
  const title = clampTitle(page.title);
  const desc = clampMeta(page.metaDesc);
  const imgUrl = `${siteUrl}${page.image}`;
  const wordText = [
    page.quickAnswer,
    ...(page.sections || []).flatMap(s => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
      ...(s.table?.rows || []).flat(),
    ]),
    ...(page.faqs || []).flatMap(f => [f.q, f.a]),
  ].join(' ');
  const readWords = wordText.trim().split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(4, Math.round(readWords / 200));
  const sourceUrls = (page.sources || []).map(s => s.url).filter(Boolean);
  const siblings = HAIR_TRANSPLANT_PAGES.filter(p => p.slug !== page.slug);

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
      about: { '@type': 'Thing', name: 'Hair transplantation in Istanbul, Turkey' },
      medicalAudience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
      inLanguage: 'en-US',
      isAccessibleForFree: true,
      publishingPrinciples: `${siteUrl}/about`,
      ...(sourceUrls.length ? { citation: sourceUrls, isBasedOn: sourceUrls } : {}),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.sum'] },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canon },
      author: { '@type': 'Organization', name: `${settings.siteName} Research Desk`, url: `${siteUrl}/about` },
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
  let h = htmlHead(title, desc, canon, settings.geos, `${preloadTag}${ldScripts}`, 'article', imgUrl);
  h = h.replace('</head>', `<meta property="article:published_time" content="${esc(page.publishedAt)}"><meta property="article:modified_time" content="${esc(page.updatedAt)}"><meta property="article:section" content="Hair Transplant Turkey"></head>`);
  h += siteHeader(settings.siteName, 'guides') + '<main class="w">';

  const backCrumbs = page.isPillar
    ? [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides' }]
    : [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides' }, { label: 'Hair Transplant Turkey', href: '/hair-transplant-turkey' }];
  h += renderBackBar(backCrumbs, page.isPillar ? 'Hair Transplant Turkey' : page.shortLabel, page.isPillar ? '/guides' : '/hair-transplant-turkey');

  h += `<article class="c" id="${esc(page.slug)}">`;
  h += `<p class="m"><a class="k" href="/hair-transplant-turkey">Istanbul Medical Hub</a> · Permanent Pillar Guide · Reviewed <time datetime="${esc(page.updatedAt)}">${page.updatedAt.slice(0, 10)}</time> · ${readMins} min read</p>`;
  h += `<h1>${esc(page.title)}</h1>`;
  h += `<div class="r"><figure><img src="${esc(page.image)}" alt="${esc(page.imageAlt)}" width="1200" height="675" decoding="async" fetchpriority="high"><figcaption class="m">${esc(page.imageAlt)}</figcaption></figure>`;
  h += `<div class="d"><p class="sum">${esc(page.quickAnswer)}</p><div class="f" style="margin-top:6px"><a class="bt on" href="#ht-calc">Estimate Cost &amp; Grafts &rarr;</a><a class="bt" href="#cluster-guides">Istanbul Guides</a><a class="bt" href="#faq">FAQ</a></div></div></div>`;

  h += `<nav id="toc" class="c" aria-label="Table of contents"><h2>Inside This Research Hub</h2><ul>`;
  h += `<li><a href="#ht-calc">Interactive Istanbul Graft &amp; Cost Estimator</a></li>`;
  for (const sec of page.sections || []) {
    h += `<li><a href="#${esc(sec.id)}">${esc(sec.heading)}</a></li>`;
  }
  if (page.isPillar) h += `<li><a href="#keyword-matrix">Keyword Research &amp; Specialty Niche Finder</a></li>`;
  h += `<li><a href="#cluster-guides">Complete Hair Transplant Turkey Guides</a></li>`;
  h += `<li><a href="#faq">Frequently Asked Questions</a></li>`;
  h += `<li><a href="#sources">Medical Verification References</a></li></ul></nav>`;

  h += renderHairEstimator(page);

  for (const sec of page.sections || []) {
    h += `<section id="${esc(sec.id)}"><h2>${esc(sec.heading)}</h2>`;
    for (const para of sec.paragraphs || []) {
      const linked = para
        .replace('Turkey Hair Transplant Cost Guide', '<a href="/hair-transplant-turkey/cost">Turkey Hair Transplant Cost Guide</a>')
        .replace('Istanbul All-Inclusive Packages Guide', '<a href="/hair-transplant-turkey/istanbul-packages">Istanbul All-Inclusive Packages Guide</a>')
        .replace('Afro Hair Transplant Turkey Guide', '<a href="/hair-transplant-turkey/afro-hair">Afro Hair Transplant Turkey Guide</a>')
        .replace('Crown Hair Transplant Turkey Guide', '<a href="/hair-transplant-turkey/crown">Crown Hair Transplant Turkey Guide</a>')
        .replace('FUE vs. Sapphire FUE & DHI Guide', '<a href="/hair-transplant-turkey/fue-vs-dhi">FUE vs. Sapphire FUE &amp; DHI Guide</a>');
      h += `<p>${linked === para ? esc(para) : linked}</p>`;
    }
    if (sec.table) h += renderGuideTable(sec.table);
    if (sec.bullets?.length) {
      h += '<ul>' + sec.bullets.map(b => {
        const bLinked = b
          .replace('Turkey Hair Transplant Cost Guide', '<a href="/hair-transplant-turkey/cost">Turkey Hair Transplant Cost Guide</a>')
          .replace('Istanbul All-Inclusive Packages Guide', '<a href="/hair-transplant-turkey/istanbul-packages">Istanbul All-Inclusive Packages Guide</a>')
          .replace('Afro Hair Transplant Turkey Guide', '<a href="/hair-transplant-turkey/afro-hair">Afro Hair Transplant Turkey Guide</a>')
          .replace('Crown Hair Transplant Turkey Guide', '<a href="/hair-transplant-turkey/crown">Crown Hair Transplant Turkey Guide</a>')
          .replace('FUE vs. Sapphire FUE & DHI Guide', '<a href="/hair-transplant-turkey/fue-vs-dhi">FUE vs. Sapphire FUE &amp; DHI Guide</a>');
        return `<li>${bLinked === b ? esc(b) : bLinked}</li>`;
      }).join('') + '</ul>';
    }
    h += '</section>';
  }

  if (page.isPillar) {
    const topKws = rankKeywordOpportunities(HAIR_KEYWORD_MATRIX).slice(0, 8);
    h += `<section id="keyword-matrix"><h2>Specialty Treatment Areas Patients Compare Most in Turkey</h2><p>Independent demand data shows patients planning trips to Istanbul rarely just book generic surgery—they research transparent pricing, hotel package exclusions, curved Afro punch mechanics, and spiral crown graft math first:</p>`;
    h += renderGuideTable({
      caption: 'Istanbul Patient Demand Matrix & Dedicated Specialty Hubs',
      headers: ['Topic Focus', 'Monthly Demand', 'Target Specialty Hub', 'Key Decision Trigger'],
      rows: topKws.map(k => [
        k.keyword,
        `${(k.volume / 1000).toFixed(1)}K/mo (${k.priority})`,
        k.targetSlug === 'hair-transplant-turkey' ? '/hair-transplant-turkey' : `/hair-transplant-turkey/${k.targetSlug}`,
        `$${k.cpc.toFixed(2)} commercial benchmark`,
      ]),
    });
    h += '</section>';
  }

  h += `<section id="cluster-guides"><h2>Complete Hair Transplant Turkey Resource Cluster</h2><div class="r g">`;
  for (const s of siblings) {
    h += `<div class="c" style="margin:4px 0"><p class="m">${s.isPillar ? 'Main Hub' : 'Deep-Dive Guide'}</p><p><a href="${esc(s.path)}"><strong>${esc(s.title)}</strong> &rarr;</a></p><p class="m">${esc(s.metaDesc)}</p></div>`;
  }
  h += '</div></section>';

  if (page.faqs?.length) {
    h += '<section id="faq"><h2>Frequently Asked Questions</h2>';
    for (const f of page.faqs) {
      h += `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`;
    }
    h += '</section>';
  }

  if (page.sources?.length) {
    h += '<section id="sources"><h2>Medical Verification &amp; Accreditation Sources</h2><ul>';
    for (const s of page.sources) {
      h += `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`;
    }
    h += '</ul><p class="m">Editorial Disclaimer: This guide is provided for educational and clinic-comparison research only and does not substitute for an in-person medical diagnosis by a licensed dermatologic or plastic surgeon.</p></section>';
  }

  h += '</article>';
  h += `<div class="f">${page.isPillar ? '' : `<a class="bt on" href="/hair-transplant-turkey">&larr; Main Turkey Guide</a>`}<a class="bt" href="/guides">All Guides</a><a class="bt" href="/">Top stories</a></div></main>`;
  return h + htmlFoot(settings.contactEmail).replace('</body>', `<script>${CALC_SCRIPT}</script></body>`);
}

export function inquiryConfirmationPage({ ok, leadId, name, estGrafts, estBudget, message, backUrl = '/hair-transplant-turkey' }, settings, siteUrl) {
  const title = clampTitle(ok ? `Assessment Request Received — ${settings.siteName}` : `Check Form Details — ${settings.siteName}`);
  const desc = clampMeta(`Confirmation status for your Istanbul Hair Transplant cost estimate and accredited clinic verification checklist inquiry on ${settings.siteName}.`);
  return htmlHead(title, desc, `${siteUrl}${backUrl}`, settings.geos, '', 'website', `${siteUrl}/og.png`, true) +
    siteHeader(settings.siteName, 'guides') +
    `<main class="w">` +
    renderBackBar([{ label: 'Home', href: '/' }, { label: 'Hair Transplant Turkey', href: '/hair-transplant-turkey' }], 'Inquiry', backUrl) +
    `<article class="c"><h1>${ok ? `Assessment Request #${esc(leadId)} Received` : 'Unable to Submit Inquiry'}</h1>` +
    `<p class="${ok ? 'sum' : 'u'}">${esc(message)}</p>` +
    (ok && name ? `<p><strong>Name:</strong> ${esc(name)}${estGrafts ? ` &middot; <strong>Estimated:</strong> ${esc(estGrafts)}` : ''}${estBudget ? ` (${esc(estBudget)})` : ''}</p>` : '') +
    `<div class="f" style="margin-top:10px"><a class="bt on" href="${esc(backUrl)}">&larr; Back to Guide</a><a class="bt" href="/hair-transplant-turkey/cost">Cost Guide</a><a class="bt" href="/">Top stories</a></div></article></main>` +
    htmlFoot(settings.contactEmail);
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
