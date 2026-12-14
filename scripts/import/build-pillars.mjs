import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_SOURCE = 'C:\\Users\\MSI\\Desktop\\data.json';
const OUTPUT_PATH = path.resolve('data/seo/pillars.json');

const ALIASES = {
  'soa-university': 'soa-university-bhubaneswar',
  'xim-university': 'xim-university-bhubaneswar',
  'utkal-university': 'utkal-university-bhubaneswar',
  'vssut-burla': 'vssut-burla-sambalpur',
  'pmec-berhampur': 'parala-maharaja-engineering-college-berhampur',
  'silicon-university': 'silicon-university-bhubaneswar',
  'driems-university': 'driems-university-cuttack',
  'scb-medical-cuttack': 'scb-medical-college-cuttack',
  'mkcg-berhampur': 'mkcg-medical-college-berhampur',
  'vimsar-burla': 'vimsar-burla-sambalpur',
  'ravenshaw-university': 'ravenshaw-university-cuttack',
  'gangadhar-meher-university': 'gangadhar-meher-university-sambalpur',
  'bjb-autonomous': 'bjb-autonomous-college-bhubaneswar',
};

function parseConcatenatedJsonObjects(raw) {
  const blocks = [];
  let depth = 0;
  let inStr = false;
  let esc = false;
  let start = -1;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inStr) {
      if (esc) {
        esc = false;
        continue;
      }
      if (ch === '\\') {
        esc = true;
        continue;
      }
      if (ch === '"') {
        inStr = false;
      }
      continue;
    }
    if (ch === '"') {
      inStr = true;
      continue;
    }
    if (ch === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && start !== -1) {
        blocks.push(JSON.parse(raw.slice(start, i + 1)));
        start = -1;
      }
    }
  }
  return blocks;
}

const cleanSlug = (s) => String(s || '').replace(/^\/+|\/+$/g, '');
const resolveId = (id) => ALIASES[id] || id;
const normalizeParentPillar = (p) => {
  if (!p) return null;
  if (p === '/pillar-odisha-btech-cutoff/') return '/odisha-btech-cutoff-jee-main/';
  return `/${cleanSlug(p)}/`;
};

async function main() {
  const sourcePath = process.argv[2] || DEFAULT_SOURCE;
  const raw = await fs.readFile(sourcePath, 'utf8');
  const blocks = parseConcatenatedJsonObjects(raw);

  if (blocks.length !== 5) {
    throw new Error(`Expected 5 JSON blocks in ${sourcePath}, found ${blocks.length}`);
  }

  const collegeFiles = (await fs.readdir(path.resolve('data/colleges')))
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''));
  const knownCollegeSlugs = new Set(collegeFiles);

  const checkSlug = (id) => {
    const resolved = resolveId(id);
    if (!knownCollegeSlugs.has(resolved)) {
      throw new Error(`Unknown college slug referenced: "${id}" -> "${resolved}"`);
    }
    return resolved;
  };

  const keywordPages = (blocks[0].keyword_pages || []).map((p) => ({
    slug: cleanSlug(p.slug),
    priority: p.priority,
    primaryKeyword: p.primary_keyword,
    titleTemplate: p.title_template,
    metaTemplate: p.meta_template,
    rankedColleges: (p.ranked_colleges || []).map((c) => ({
      rank: c.rank,
      slug: checkSlug(c.id),
      rawId: c.id,
      name: c.name,
      ownership: c.ownership,
    })),
  }));

  const longtailDirectoryPages = (blocks[1].longtail_directory_pages || []).map((p) => ({
    slug: cleanSlug(p.slug),
    priority: p.priority,
    primaryKeyword: p.primary_keyword,
    searchIntent: p.search_intent || null,
    titleTemplate: p.title_template,
    metaTemplate: p.meta_template,
    editorialNote: p.why_it_ranks_fast || null,
    rankedColleges: (p.ranked_colleges || []).map((c, idx) =>
      typeof c === 'string'
        ? { rank: idx + 1, slug: checkSlug(c), rawId: c, name: null, ownership: null }
        : { rank: c.rank ?? idx + 1, slug: checkSlug(c.id), rawId: c.id, name: c.name, ownership: c.ownership },
    ),
  }));

  const flagshipCollegeHubs = (blocks[1].flagship_college_hubs || []).map((f) => ({
    slug: checkSlug(f.college_id),
    rawId: f.college_id,
    mainSlug: f.main_slug,
    mainTitle: f.main_title,
    subpages: f.subpages || [],
  }));

  const pillarPages = (blocks[2].pillar_pages || []).map((p) => ({
    id: p.id,
    slug: cleanSlug(p.slug),
    primaryKeyword: p.primary_keyword,
    secondaryKeywords: p.secondary_keywords || [],
    searchIntent: p.search_intent || null,
    titleTemplate: p.title_template,
    metaDescriptionTemplate: p.meta_description_template,
    h1Template: p.h1_template || null,
    editorialNote: p.why_this_beats_aggregators || null,
    keyGroundedFacts: p.key_grounded_facts || {},
    featuredCollegeSlugs: (p.featured_college_ids || []).map(checkSlug),
    spokeLinks: (p.spoke_links || []).map((l) => `/${cleanSlug(l)}/`),
    schemaTypes: p.schema_types || ['Article', 'FAQPage', 'ItemList', 'BreadcrumbList'],
  }));

  const comparisonPages = (blocks[2].comparison_pages || []).map((c) => ({
    id: c.id,
    slug: cleanSlug(c.slug).replace(/^compare\//, ''),
    fullSlug: `/${cleanSlug(c.slug)}/`,
    primaryKeyword: c.primary_keyword,
    secondaryKeywords: c.secondary_keywords || [],
    titleTemplate: c.title_template,
    metaDescriptionTemplate: c.meta_description_template,
    collegeSlugs: (c.college_ids || []).map(checkSlug),
    comparisonAxes: c.comparison_axes || [],
    parentPillar: normalizeParentPillar(c.parent_pillar),
  }));

  const cityMultiStreamHubs = (blocks[2].city_multi_stream_hubs || []).map((h) => ({
    id: h.id,
    slug: cleanSlug(h.slug),
    primaryKeyword: h.primary_keyword,
    secondaryKeywords: h.secondary_keywords || [],
    titleTemplate: h.title_template,
    metaDescriptionTemplate: h.meta_description_template,
    collegeSlugs: (h.college_ids || h.ranked_college_ids || []).map(checkSlug),
  }));

  const topCollegePillarLists = (blocks[3].top_college_pillar_lists || []).map((t) => ({
    id: t.id,
    slug: cleanSlug(t.slug),
    primaryKeyword: t.primary_keyword,
    secondaryKeywords: t.secondary_keywords || [],
    searchIntent: t.search_intent || null,
    titleTemplate: t.title_template,
    metaDescriptionTemplate: t.meta_description_template,
    h1Template: t.h1_template || null,
    rankedCollegeSlugs: (t.ranked_college_ids || t.college_ids || []).map(checkSlug),
  }));

  const courseWisePages = (blocks[4].course_wise_pages || []).map((cw) => ({
    id: cw.id,
    course: cw.course,
    slug: cleanSlug(cw.slug),
    primaryKeyword: cw.primary_keyword,
    secondaryKeywords: cw.secondary_keywords || [],
    titleTemplate: cw.title_template,
    metaDescriptionTemplate: cw.meta_description_template,
    h1Template: cw.h1_template || null,
    entranceExams: cw.entrance_exams || [],
    rankedCollegeSlugs: (cw.ranked_college_ids || []).map(checkSlug),
  }));

  const out = {
    generatedAt: '2026-12-14',
    sourceSummary: 'Normalized 5-phase Odisha College Directory SEO & pillar dataset',
    aliases: ALIASES,
    keywordPages,
    longtailDirectoryPages,
    pillarPages,
    comparisonPages,
    cityMultiStreamHubs,
    topCollegePillarLists,
    courseWisePages,
    flagshipCollegeHubs,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(
    `Wrote ${OUTPUT_PATH}: ${keywordPages.length} keywordPages, ${longtailDirectoryPages.length} longtail, ${pillarPages.length} pillars, ${comparisonPages.length} comparisons, ${cityMultiStreamHubs.length} cityHubs, ${topCollegePillarLists.length} topLists, ${courseWisePages.length} courseWisePages.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
