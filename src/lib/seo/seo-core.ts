import type { CollegeRecord } from '../data/types';
import type { MasterCollegeRecord, CompactCollegeInfo } from '../data/colleges';
import type { ComparisonPageEntry } from './pillars';

const ACRONYMS = new Set(
  `ABIT AICTE AIIMS AIQ ASBM BA BAMS BBA BBM BDS BGU BHMS BJB BNYS BPT BPUT BSE CAT CBSE CEB CGET CGPA CGU CHSE CLAT CMAT COEB
   CPET CUEE CUET CUTM CV DRIEMS DRUET EAST EWS GATE GEC GIET GIETEE GIFT GITA GITAM GPA HSC IAT ICT IGIT IHM IIIT
   IIM IISER IIT IITTM IMI IMIS IMS INC INI ITER JAM JEE KIIT KIITEE KIMS KISS LLB LLM LPA MA MAT MBA MBBS MCA
   MCC MDS MHA NAAC NEET NEST NIRF NISER NIST NIT NSP NTA OBC OJEE OSSP OUAT OUHS OUTR PG PGDM PMEC PPP RCM RIE ROI SAAT
   SAMS SC SCTE&VT SOA ST SUM TAT TFW UG UGC VSSUT XAT XIM XIMB`.split(/\s+/),
);

const MIXED_CASE: Record<string, string> = {
  btech: 'BTech',
  mtech: 'MTech',
  bsc: 'BSc',
  msc: 'MSc',
  bcom: 'BCom',
  mcom: 'MCom',
  bpharm: 'BPharm',
  mpharm: 'MPharm',
  bed: 'B.Ed',
  barch: 'B.Arch',
  josaa: 'JoSAA',
  womens: "Women's",
};

const SMALL_WORDS = new Set(['in', 'of', 'and', 'for', 'the', 'vs', 'to', 'at', 'a', 'an', 'on']);

export function smartTitle(str: string): string {
  let first = true;
  return str.replace(/[A-Za-z0-9+']+/g, (w) => {
    const k = w.toLowerCase();
    let out: string;
    if (MIXED_CASE[k]) out = MIXED_CASE[k];
    else if (ACRONYMS.has(k.toUpperCase())) out = k.toUpperCase();
    else if (!first && SMALL_WORDS.has(k)) out = k;
    else out = k.charAt(0).toUpperCase() + k.slice(1);
    first = false;
    return out;
  });
}

export const slugToTitle = (slug: string): string => smartTitle(slug.replace(/-/g, ' '));

const PLACEHOLDER_RE =
  /^(not yet verified|verify on official portal|verify seat matrix on official portal|check official portal|check placement report|refer to official.*|n\/?a|[-\u2013\u2014]+)$/i;

export function isPlaceholderValue(val: string | number | null | undefined): boolean {
  if (val == null || val === '') return true;
  if (typeof val === 'string') return PLACEHOLDER_RE.test(val.trim());
  return false;
}

const hasReal = (v: string | number | null | undefined): boolean => !isPlaceholderValue(v);

/**
 * Checks whether a college attribute sub-page (/fees/, /cutoff/, /placements/, /courses/)
 * holds enough verified data to justify indexing its own standalone URL.
 */
export function collegeSubPageHasData(
  college: CollegeRecord,
  master: MasterCollegeRecord | undefined,
  section: 'fees' | 'cutoff' | 'placements' | 'courses',
): boolean {
  const courses = college.courses || [];
  const masterCourses = master?.offeredCourses || [];

  switch (section) {
    case 'fees': {
      const masterFeeCount = masterCourses.filter((mc) => hasReal(mc.totalFeesInr)).length;
      const colFeeCount = courses.filter(
        (cr) => hasReal(cr.totalFeeInr?.value) || hasReal(cr.annualFeeInr?.value) || Boolean(cr.totalFeeInr?.notes),
      ).length;
      return Math.max(masterFeeCount, colFeeCount) >= 2;
    }
    case 'courses': {
      const intakeCount = courses.filter((cr) => hasReal(cr.intake?.value)).length;
      return intakeCount >= 2;
    }
    case 'cutoff': {
      // Standalone /cutoff/ sub-pages stay noindexed until >= 3 branch-wise closing ranks exist.
      const structuredCutoffs = (college as CollegeRecord & { cutoffs?: Array<{ closingRank?: unknown }> }).cutoffs;
      if (Array.isArray(structuredCutoffs)) {
        return structuredCutoffs.filter((c) => hasReal(c.closingRank as string | number | null)).length >= 3;
      }
      return false;
    }
    case 'placements': {
      const ps = master?.placementsSummary;
      return (
        hasReal(ps?.average_package_lpa) ||
        hasReal(ps?.median_package_lpa) ||
        hasReal(ps?.internship_stipend) ||
        hasReal(college.placements?.medianSalaryInr?.value) ||
        hasReal(college.placements?.highestSalaryInr?.value)
      );
    }
    default:
      return true;
  }
}

export function buildCleanDescription(
  sentences: Array<string | null | undefined>,
  max = 155,
  min = 140,
  fallbackPad?: string,
): string {
  const seen = new Set<string>();
  const cleanList = sentences.map((s) => (s || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (fallbackPad) cleanList.push(fallbackPad.replace(/\s+/g, ' ').trim());

  let out = '';
  for (const raw of cleanList) {
    const key = raw.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const s = /[.!?]$/.test(raw) ? raw : `${raw}.`;
    const next = out ? `${out} ${s}` : s;
    if (next.length > max) {
      if (!out) {
        let cut = s.slice(0, max - 1).replace(/[,:;.\s-]+$/, '').replace(/\s+\S*$/, '');
        while (/\s+(?:for|and|or|in|of|with|to|the|on|via|across|by|at|from|as|into|per|a|an|is|are|using|including|between|among|than|that|which)$/i.test(cut)) {
          cut = cut.replace(/\s+\S+$/, '');
        }
        out = cut.replace(/[,:;.\s-]+$/, '') + '.';
      }
      continue;
    }
    out = next;
    if (out.length >= min) break;
  }

  // If still below min, append a single complete India-neutral sentence whose length lands cleanly in [min, max]
  if (out.length < min) {
    const pads = [
      'Check verified approvals, official portals, and schedules across India.',
      'View verified eligibility, approved seats, and official portal links.',
      'Compare verified fees, admissions, and official portals across India.',
      'Check official admission portals, fees, and approved courses.',
      'Verify official portals, fees, and admission guidelines.',
      'Check official admission portals and approved courses.',
      'Verify official portals, eligibility, and fees.',
      'Verify official admission portals and cutoffs.',
      'Check approved intakes and official portals.',
      'Explore verified fees and official portals.',
      'Verify approved courses and official links.',
      'Check verified fees and admission portals.',
      'Explore official admission details online.',
      'Compare verified official college details.',
      'Verify official portal links and fees.',
      'Check official portals and cutoffs.',
      'See verified fees and courses.',
      'Verify official data online.',
      'Check official portal info.',
      'Compare verified options online.',
      'Explore official portal details.',
      'Official verified guide.',
      'Verified details inside.',
      'Check verified fees today.',
      'Official portal guide.',
      'Verified data inside.',
      'Check full details.',
      'See full guide.',
      'View full info.',
      'Check info now.',
      'See more info.',
      'Get full info.',
    ];
    for (const p of pads) {
      const candidate = out ? `${out} ${p}` : p;
      if (candidate.length >= min && candidate.length <= max) {
        out = candidate;
        break;
      }
    }
    // If out was still under min even after longest pad (e.g. very short input), take the longest fitting pad then re-loop
    if (out.length < min) {
      for (const p of pads) {
        const candidate = out ? `${out} ${p}` : p;
        if (candidate.length <= max) {
          out = candidate;
          if (out.length >= min) break;
        }
      }
    }
  }

  return out;
}

export function relatedColleges(
  college: CollegeRecord,
  allCompact: CompactCollegeInfo[],
  n = 4,
): CompactCollegeInfo[] {
  const streams = new Set(college.categorySlugs || []);
  const exams = new Set(college.admission.acceptedExams.value || []);

  return allCompact
    .filter((c) => c.slug !== college.slug)
    .map((c) => {
      let score = 0;
      for (const s of c.streams || []) if (streams.has(s)) score += 2;
      for (const e of c.exams || []) if (exams.has(e)) score += 1;
      if (c.cityName === college.cityName) score += 2;
      if (c.ownership === college.ownership) score += 1;
      return { c, score };
    })
    .sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name))
    .slice(0, n)
    .map((x) => x.c);
}

export function compareLinksFor(
  slug: string,
  comparisons: ComparisonPageEntry[],
): ComparisonPageEntry[] {
  return comparisons.filter((cmp) => cmp.collegeSlugs.includes(slug));
}
