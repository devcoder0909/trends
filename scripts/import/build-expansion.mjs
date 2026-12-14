import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_SOURCE = 'C:\\Users\\MSI\\Desktop\\new piller content.json';
const OUTPUT_PATH = path.resolve('data/seo/expansion.json');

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

const cleanSlug = (s) => String(s || '').replace(/^\/+|\/+$/g, '');
const cleanPath = (s) => `/${cleanSlug(s)}/`;

async function main() {
  const sourcePath = process.argv[2] || DEFAULT_SOURCE;
  const raw = await fs.readFile(sourcePath, 'utf8');
  const parsed = JSON.parse(raw);

  const collegeFiles = (await fs.readdir(path.resolve('data/colleges')))
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''));
  const knownCollegeSlugs = new Set(collegeFiles);

  const resolveSlug = (id) => {
    const slug = ALIASES[id] || id;
    if (!knownCollegeSlugs.has(slug)) {
      throw new Error(`Unknown college id "${id}" -> "${slug}"`);
    }
    return slug;
  };

  const chseBseBoardPillars = (parsed.chse_bse_odisha_board_pillars || []).map((p) => ({
    id: p.id,
    slug: cleanSlug(p.slug),
    primaryKeyword: p.primary_keyword,
    secondaryKeywords: p.secondary_keywords || [],
    titleTemplate: p.title_template,
    metaDescriptionTemplate: p.meta_description_template,
    officialPortal: p.official_portal,
    funnelLinks: (p.funnel_links || []).map(cleanPath),
  }));

  const entranceExamHubs = (parsed.entrance_exam_hubs || []).map((e) => ({
    id: e.id,
    slug: cleanSlug(e.slug).replace(/^exams\//, ''),
    fullSlug: cleanPath(e.slug),
    primaryKeyword: e.primary_keyword,
    secondaryKeywords: e.secondary_keywords || [],
    titleTemplate: e.title_template,
    metaDescriptionTemplate: e.meta_description_template,
    officialPortal: e.official_portal,
    acceptingCollegeSlugs: (e.accepting_college_ids || []).map(resolveSlug),
  }));

  const interactiveTools = (parsed.interactive_tools_pages || []).map((t) => ({
    id: t.id,
    slug: cleanSlug(t.slug).replace(/^tools\//, ''),
    fullSlug: cleanPath(t.slug),
    primaryKeyword: t.primary_keyword,
    titleTemplate: t.title_template,
    metaDescriptionTemplate: t.meta_description_template,
    toolInputs: t.tool_inputs || [],
  }));

  const trustPages = (parsed.eeat_and_trust_pages || []).map((t) => ({
    id: t.id,
    slug: cleanSlug(t.slug),
    fullSlug: cleanPath(t.slug),
    titleTemplate: t.title_template,
    metaDescriptionTemplate: t.meta_description_template,
    verifiedOfficialSources: t.verified_official_sources || [],
  }));

  const out = {
    generatedAt: parsed.metadata?.generated_date || '2026-12-14',
    project: parsed.metadata?.project || 'Phase 7 Expansion',
    chseBseBoardPillars,
    entranceExamHubs,
    interactiveTools,
    trustPages,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(
    `Wrote ${OUTPUT_PATH}: ${chseBseBoardPillars.length} chseBseBoardPillars, ${entranceExamHubs.length} entranceExamHubs, ${interactiveTools.length} interactiveTools, ${trustPages.length} trustPages.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
