import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_SOURCE = 'C:\\Users\\MSI\\Desktop\\cbse.json';
const OUTPUT_PATH = path.resolve('data/seo/cbse.json');

const cleanSlug = (s) => String(s || '').replace(/^\/+|\/+$/g, '');
const cleanPath = (s) => `/${cleanSlug(s)}/`;

async function main() {
  const sourcePath = process.argv[2] || DEFAULT_SOURCE;
  const raw = await fs.readFile(sourcePath, 'utf8');
  const parsed = JSON.parse(raw);

  const mainPillars = (parsed.cbse_main_pillars || []).map((p) => ({
    id: p.id,
    slug: cleanSlug(p.slug),
    primaryKeyword: p.primary_keyword,
    secondaryKeywords: p.secondary_keywords || [],
    searchIntent: p.search_intent || 'Informational / Hub',
    titleTemplate: p.title_template,
    metaDescriptionTemplate: p.meta_description_template,
    h1Template: p.h1_template,
    keySubjects: p.key_subjects || [],
    keyStreams: p.key_streams || [],
    officialSources: p.official_sources || (p.official_source ? [p.official_source] : ['https://cbseacademic.nic.in', 'https://www.cbse.gov.in']),
    spokeLinks: (p.spoke_links || []).map(cleanPath),
  }));

  const subjectCoursePages = (parsed.cbse_subject_course_pages || []).map((s) => ({
    id: s.id,
    classLevel: s.class_level,
    slug: cleanSlug(s.slug),
    primaryKeyword: s.primary_keyword,
    secondaryKeywords: s.secondary_keywords || [],
    titleTemplate: s.title_template,
    subjectCodes: s.subject_codes || [],
    officialSources: ['https://cbseacademic.nic.in', 'https://www.cbse.gov.in'],
  }));

  const funnelPages = (parsed.stream_and_college_funnel_pages || []).map((f) => ({
    id: f.id,
    slug: cleanSlug(f.slug),
    primaryKeyword: f.primary_keyword,
    secondaryKeywords: f.secondary_keywords || [],
    titleTemplate: f.title_template,
    metaDescriptionTemplate: f.meta_description_template,
    internalCollegeFunnels: (f.internal_college_funnels || []).map(cleanPath),
  }));

  const out = {
    generatedAt: parsed.metadata?.generated_date || '2026-12-14',
    strategy: parsed.metadata?.seo_strategy || '',
    officialSources: parsed.metadata?.official_sources || [],
    mainPillars,
    subjectCoursePages,
    funnelPages,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(
    `Wrote ${OUTPUT_PATH}: ${mainPillars.length} mainPillars, ${subjectCoursePages.length} subjectCoursePages, ${funnelPages.length} funnelPages.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
