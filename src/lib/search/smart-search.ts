export type SearchItemType =
  | 'college'
  | 'exam'
  | 'course'
  | 'board'
  | 'news'
  | 'scholarship'
  | 'tool'
  | 'compare'
  | 'guide';

export type SearchDisplayGroup = 'Colleges' | 'Courses' | 'Exams' | 'Articles / Updates';

export interface SearchIndexItem {
  /** Display title */
  t: string;
  /** Canonical pathname */
  u: string;
  /** Entity type */
  k: SearchItemType;
  /** Concise subtitle (for colleges: "City, State · Type") */
  s?: string;
  /** Extra searchable keywords (lowercase) */
  q?: string;
  /** Verified aliases / common short names / abbreviations */
  a?: string[];
  /** College short name for monogram fallback */
  sn?: string;
  /** Verified official logo path (only on college items) */
  lg?: string;
  /** Ownership string for monogram styling */
  ow?: string;
  /** Priority hub / flagship marker */
  r?: boolean;
  /** Parent entity slug (e.g. college slug on sub-pages or related exam) */
  p?: string;
}

export interface SearchResultEntry {
  item: SearchIndexItem;
  score: number;
  group: SearchDisplayGroup;
}

/** Verified college aliases mapped by college slug. */
export const COLLEGE_ALIASES_BY_SLUG: Record<string, string[]> = {
  'kiit-bhubaneswar': ['kiit', 'kiit university', 'kiit bhubaneswar', 'kalinga institute', 'kalinga university'],
  'bjb-autonomous-college-bhubaneswar': [
    'bjb',
    'bjb college',
    'bjb autonomous',
    'bjb autonomous college',
    'buxi jagabandhu',
    'buxi jagabandhu bidyadhar',
  ],
  'soa-university-bhubaneswar': [
    'soa',
    'soa university',
    'siksha o anusandhan',
    'iter',
    'iter bhubaneswar',
    'iter soa',
    'institute of technical education and research',
  ],
  'outr-bhubaneswar': [
    'outr',
    'cet',
    'cet bhubaneswar',
    'outr bhubaneswar',
    'college of engineering and technology bhubaneswar',
  ],
  'vssut-burla-sambalpur': ['vssut', 'vssut burla', 'uce', 'uce burla'],
  'nit-rourkela': ['nit rkl', 'nitr', 'nit rourkela', 'national institute of technology rourkela'],
  'iit-bhubaneswar': ['iit bbs', 'iit bbsr', 'iit bhubaneswar'],
  'iiit-bhubaneswar': ['iiit bbsr', 'iiit bhubaneswar'],
  'aiims-bhubaneswar': ['aiims bbsr', 'aiims bhubaneswar', 'aiims'],
  'iim-sambalpur': ['iim sambalpur', 'iims'],
  'xim-university-bhubaneswar': ['ximb', 'xim', 'xim university', 'xavier institute of management'],
  'imi-bhubaneswar': ['imi', 'imi bbsr', 'imi bhubaneswar'],
  'scb-medical-college-cuttack': ['scb', 'scb medical', 'scb cuttack', 'scbmch'],
  'mkcg-medical-college-berhampur': ['mkcg', 'mkcg medical', 'mkcg berhampur'],
  'vimsar-burla-sambalpur': ['vimsar', 'vimsar burla', 'vss medical'],
  'kims-bhubaneswar': ['kims', 'kims bhubaneswar', 'kalinga institute of medical sciences'],
  'ims-and-sum-hospital-bhubaneswar': ['ims sum', 'sum hospital', 'ims and sum', 'soa medical'],
  'ravenshaw-university-cuttack': ['ravenshaw', 'ravenshaw university', 'ravenshaw college'],
  'utkal-university-bhubaneswar': ['utkal', 'utkal university', 'vani vihar'],
  'gangadhar-meher-university-sambalpur': ['gmu', 'gm university', 'gangadhar meher'],
  'rama-devi-university': ['rdwu', 'rama devi', 'rama devi womens university'],
  'cv-raman-global': ['cgu', 'cv raman', 'cv raman global university', 'cvrce'],
  'igit-sarang': ['igit', 'igit sarang'],
  'parala-maharaja-engineering-college-berhampur': ['pmec', 'pmec berhampur'],
  'silicon-university-bhubaneswar': ['silicon', 'silicon university', 'silicon institute'],
  'nluo-cuttack': ['nluo', 'nlu odisha', 'national law university odisha'],
  'niser-bhubaneswar': ['niser', 'niser bhubaneswar'],
  'iiser-berhampur': ['iiser', 'iiser berhampur'],
  'ouat-bhubaneswar': ['ouat', 'ouat bhubaneswar'],
};

/** Verified aliases for primary exam, course, board, and scholarship hubs. */
export const ROUTE_ALIASES_BY_URL: Record<string, string[]> = {
  '/exams/ojee/': ['ojee', 'odisha jee', 'odisha joint entrance examination', 'ojee exam'],
  '/exams/jee-main-2027/': ['jee', 'jee main', 'jee mains', 'jeemain', 'nta jee', 'joint entrance examination'],
  '/exams/neet-ug-2027/': ['neet', 'neet ug', 'neetug', 'nta neet', 'medical entrance'],
  '/exams/cuet-ug-2027/': ['cuet', 'cuet ug', 'cuetug', 'common university entrance test'],
  '/exams/gate-2027/': ['gate', 'gate 2027', 'gate exam'],
  '/exams/clat-2027/': ['clat', 'clat 2027', 'law entrance'],
  '/exams/kiitee/': ['kiitee', 'kiit entrance', 'kiit exam'],
  '/exams/saat/': ['saat', 'soa entrance', 'iter entrance', 'soa saat'],
  '/exams/cbse-board-2027/': ['cbse exam', 'cbse 2027 exam'],
  '/cbse-board/': [
    'cbse',
    'cbse board',
    'cbse 2027',
    'cbse 10 12',
    'cbse class 10 12',
    'cbse 10th 12th',
    'central board of secondary education',
  ],
  '/cbse-class-10/': ['cbse 10', 'cbse 10th', 'cbse class 10', 'class 10 cbse'],
  '/cbse-class-12/': ['cbse 12', 'cbse 12th', 'cbse class 12', 'class 12 cbse'],
  '/chse-board/': [
    'chse',
    'chse odisha',
    'chse 10 12',
    'chse 10th 12th',
    'plus two',
    'odisha +2',
    'bse odisha',
    'hsc odisha',
  ],
  '/bse-odisha-10th/': ['bse odisha', 'bse 10', 'bse 10th', 'odisha 10th', 'odisha matric', 'chse 10', 'chse 10th', 'hsc odisha'],
  '/chse-odisha-plus-2/': ['chse 12', 'chse 12th', 'chse plus 2', 'chse +2', 'odisha 12th', 'plus 2 odisha'],
  '/ossp-odisha-scholarship-portal/': ['ossp', 'ossp portal', 'ossp odisha', 'e-medhabruti', 'odisha scholarship'],
  '/national-scholarship-portal/': ['nsp', 'national scholarship portal', 'nsp scholarship', 'nsp otr'],
  '/btech/': ['btech', 'b tech', 'be', 'engineering', 'bachelor of technology'],
  '/mtech/': ['mtech', 'm tech', 'me', 'master of technology'],
  '/mba/': ['mba', 'pgdm', 'management', 'mba course', 'master of business administration'],
  '/bba/': ['bba', 'bachelor of business administration'],
  '/bca/': ['bca', 'bachelor of computer applications'],
  '/mca/': ['mca', 'master of computer applications'],
  '/bsc/': ['bsc', 'b sc', 'bachelor of science'],
  '/msc/': ['msc', 'm sc', 'master of science'],
  '/bcom/': ['bcom', 'b com', 'bachelor of commerce'],
  '/ba/': ['ba', 'bachelor of arts'],
  '/bpharm/': ['bpharm', 'b pharm', 'pharmacy'],
  '/diploma/': ['diploma', 'polytechnic', 'diploma engineering'],
  '/medical-colleges-odisha/': ['mbbs', 'medical', 'medical colleges'],
};

/** Stopwords stripped when evaluating multi-token entity intent (e.g. "bjb college" -> "bjb"). */
const QUERY_STOPWORDS = new Set([
  'college',
  'colleges',
  'clg',
  'colge',
  'collge',
  'university',
  'univ',
  'institute',
  'exam',
  'exams',
  'course',
  'courses',
  'in',
  'of',
  'the',
  'for',
  'and',
]);

const SYNONYM_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bb\s*\.?\s*tech\b/g, 'btech'],
  [/\bm\s*\.?\s*tech\b/g, 'mtech'],
  [/\bb\s*\.?\s*sc\b/g, 'bsc'],
  [/\bm\s*\.?\s*sc\b/g, 'msc'],
  [/\bb\s*\.?\s*com\b/g, 'bcom'],
  [/\bb\s*\.?\s*pharm\b/g, 'bpharm'],
  [/\bm\s*\.?\s*pharm\b/g, 'mpharm'],
  [/\bll\s*\.?\s*b\b/g, 'llb'],
  [/\bll\s*\.?\s*m\b/g, 'llm'],
  [/\bjee\s+mains\b/g, 'jee main'],
  [/\bjeemain\b/g, 'jee main'],
  [/\bneetug\b/g, 'neet ug'],
  [/\bcuetug\b/g, 'cuet ug'],
  [/\bbbsr\b/g, 'bhubaneswar'],
  [/\brkl\b/g, 'rourkela'],
];

export function normalizeSearchText(input: string): string {
  let s = input
    .toLowerCase()
    .replace(/['’‘"`]/g, '')
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  for (const [pattern, replacement] of SYNONYM_REPLACEMENTS) {
    s = s.replace(pattern, replacement);
  }
  return s.replace(/\s+/g, ' ').trim();
}

export function mapTypeToDisplayGroup(k: SearchItemType): SearchDisplayGroup {
  if (k === 'college') return 'Colleges';
  if (k === 'course') return 'Courses';
  if (k === 'exam') return 'Exams';
  return 'Articles / Updates';
}

const DISPLAY_GROUP_ORDER: SearchDisplayGroup[] = [
  'Colleges',
  'Courses',
  'Exams',
  'Articles / Updates',
];

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWordPrefix(text: string, token: string): boolean {
  if (!text || !token) return false;
  const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(token)}`);
  return re.test(text);
}

/** Lightweight bounded Levenshtein distance for minor typo tolerance. */
function isMinorTypo(a: string, b: string): boolean {
  if (a === b) return false;
  const minLen = Math.min(a.length, b.length);
  const maxDist = minLen >= 6 ? 2 : 1;
  if (Math.abs(a.length - b.length) > maxDist) return false;
  if (minLen < 4) return false;
  // Require matching first character for 4-char tokens so "kiit" never matches "iiit"
  if (minLen <= 4 && a[0] !== b[0]) return false;
  if (minLen > 4 && a[0] !== b[0] && a[1] !== b[0]) return false;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > maxDist) return false;
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length] <= maxDist;
}

function isQueryStopword(tok: string): boolean {
  if (QUERY_STOPWORDS.has(tok)) return true;
  if (tok.length >= 4) {
    for (const sw of QUERY_STOPWORDS) {
      if (sw.length >= 5 && isMinorTypo(tok, sw)) return true;
    }
  }
  return false;
}

function wordsContainFuzzy(words: string[], token: string): boolean {
  if (token.length < 4) return false;
  for (const w of words) {
    if (w.length >= 4 && isMinorTypo(token, w)) return true;
  }
  return false;
}

function scoreSingleItem(
  item: SearchIndexItem,
  normQuery: string,
  tokens: string[],
  coreTokens: string[],
  wantsCompare: boolean,
  matchedParentSlugs: Set<string>,
): number {
  const normTitle = normalizeSearchText(item.t);
  const normShort = item.sn ? normalizeSearchText(item.sn) : '';
  const normUrl = normalizeSearchText(item.u);
  const normKw = item.q ? normalizeSearchText(item.q) : '';
  const normSub = item.s ? normalizeSearchText(item.s) : '';
  const normAliases = (item.a || []).map(normalizeSearchText).filter(Boolean);

  const primaryText = `${normTitle} ${normShort} ${normAliases.join(' ')}`.trim();
  const primaryWords = primaryText.split(' ').filter(Boolean);
  const titleWords = normTitle.split(' ').filter(Boolean);
  const isCollege = item.k === 'college';
  const isExam = item.k === 'exam';
  const isCourse = item.k === 'course';
  const isBoard = item.k === 'board';
  const isCompare = item.k === 'compare';
  const isMainHub = item.u.split('/').filter(Boolean).length === 1;
  const isNationalExamHub =
    isExam && item.u.startsWith('/exams/') && item.u.split('/').filter(Boolean).length === 2;

  const coreQuery = coreTokens.join(' ');
  const exactAliasMatch = normAliases.some((al) => al === normQuery || (coreQuery && al === coreQuery));
  const aliasPrefixMatch = normAliases.some(
    (al) => al.startsWith(normQuery) || (coreQuery.length >= 2 && al.startsWith(coreQuery)),
  );
  const exactTitleOrShort =
    normTitle === normQuery ||
    normShort === normQuery ||
    (Boolean(coreQuery) && (normShort === coreQuery || normTitle === coreQuery));

  // Detect strong token/phrase matching (word-boundary first, avoiding "iter" -> "literature")
  let tokenScore = 0;
  let primaryHitCount = 0;
  let fuzzyOnlyHits = 0;

  const exactMatchNonFuzzy = exactAliasMatch || exactTitleOrShort;
  const isMatchedParentCollege = Boolean(item.p && matchedParentSlugs.has(item.p));

  for (const tok of tokens) {
    if (normAliases.some((al) => hasWordPrefix(al, tok))) {
      tokenScore += 45;
      primaryHitCount++;
    } else if (normShort && hasWordPrefix(normShort, tok)) {
      tokenScore += 40;
      primaryHitCount++;
    } else if (hasWordPrefix(normTitle, tok)) {
      tokenScore += 36;
      primaryHitCount++;
    } else if (hasWordPrefix(normUrl, tok)) {
      tokenScore += 22;
    } else if (hasWordPrefix(normKw, tok)) {
      tokenScore += 14;
    } else if (hasWordPrefix(normSub, tok)) {
      tokenScore += 10;
    } else if (wordsContainFuzzy(primaryWords, tok)) {
      tokenScore += 24;
      primaryHitCount++;
      fuzzyOnlyHits++;
    } else if (tok.length >= 5 && wordsContainFuzzy(titleWords, tok)) {
      tokenScore += 18;
      fuzzyOnlyHits++;
    } else if (isQueryStopword(tok) && isMatchedParentCollege) {
      tokenScore += 6;
    } else {
      return 0;
    }
  }

  let score = tokenScore;

  // Entity exact / alias / prefix boosts
  if (exactMatchNonFuzzy) {
    if (isCollege) score += 500;
    else if (isNationalExamHub) score += 450;
    else if (isCourse && isMainHub) score += 440;
    else if (isBoard && isMainHub) score += 440;
    else if (item.k === 'scholarship' && isMainHub) score += 420;
    else score += 260;
  } else if (aliasPrefixMatch || normTitle.startsWith(normQuery) || (normShort && normShort.startsWith(normQuery))) {
    if (isCollege) score += 320;
    else if (isNationalExamHub) score += 290;
    else if (isCourse && isMainHub) score += 270;
    else if (isBoard && isMainHub) score += 260;
    else score += 140;
  } else if (
    hasWordPrefix(normTitle, normQuery) ||
    (normShort && hasWordPrefix(normShort, normQuery))
  ) {
    score += isCollege ? 190 : 100;
  }

  // Fuzzy-matched college profile always beats its sub-pages and related exams
  if (isCollege && isMatchedParentCollege && !exactMatchNonFuzzy) {
    score += 280;
  }

  // Flagship sub-page & related exam boosts (capped cleanly below the parent college profile)
  if (isMatchedParentCollege && !isCollege) {
    if (isExam && exactMatchNonFuzzy) {
      // User explicitly typed "KIITEE" or "SAAT"
      score += 200;
    } else if (isExam) {
      score = Math.min(score + 180, 390);
    } else if (item.u.startsWith('/colleges/')) {
      score = Math.min(score + 170, 370);
    } else {
      score = Math.min(score + 80, 260);
    }
  }

  // Intent prioritization: colleges beat compare/generic lists unless user asked for comparison
  if (isCompare && !wantsCompare) {
    score = Math.min(score, 120);
  }
  if (item.r && (isCollege || isNationalExamHub || isCourse || isBoard)) {
    score += 24;
  }
  if (isCourse && isMainHub && primaryHitCount === tokens.length) {
    score += 65;
  }
  if (isNationalExamHub && primaryHitCount === tokens.length) {
    score += 75;
  }
  if (isBoard && item.u === '/cbse-board/' && normQuery.includes('cbse')) {
    score += 90;
  }
  if (isBoard && item.u === '/chse-board/' && normQuery.includes('chse')) {
    score += 90;
  }

  // Demote generic keyword-only mentions (not in title, shortName, alias, or URL)
  if (primaryHitCount === 0 && !exactMatchNonFuzzy && !aliasPrefixMatch) {
    if (!hasWordPrefix(normUrl, coreTokens[0] || tokens[0])) {
      score = Math.min(score, 32);
    }
  }

  // Light penalty for pure fuzzy matches so exact matches always win
  if (fuzzyOnlyHits > 0 && !isCollege) {
    score -= fuzzyOnlyHits * 10;
  }

  return score;
}

export function runSmartSearch(
  pool: SearchIndexItem[],
  rawQuery: string,
  options?: { limit?: number; minScore?: number },
): SearchResultEntry[] {
  const limit = options?.limit ?? 8;
  const minScore = options?.minScore ?? 35;
  const normQuery = normalizeSearchText(rawQuery);
  if (!normQuery) return [];

  const tokens = normQuery.split(' ').filter(Boolean);
  const coreTokens = tokens.filter((t) => !isQueryStopword(t));
  const effectiveCore = coreTokens.length > 0 ? coreTokens : tokens;
  const wantsCompare = /\bvs\b|\bversus\b|\bcompare\b/.test(normQuery);

  // Pass 1: find directly matching college slugs so their sub-pages & entrance exams elevate cleanly
  const matchedCollegeSlugs = new Set<string>();
  for (const item of pool) {
    if (item.k !== 'college') continue;
    const normTitle = normalizeSearchText(item.t);
    const normShort = item.sn ? normalizeSearchText(item.sn) : '';
    const normAliases = (item.a || []).map(normalizeSearchText);
    const matchesAllCore = effectiveCore.every(
      (tok) =>
        normAliases.some((al) => hasWordPrefix(al, tok)) ||
        (normShort && hasWordPrefix(normShort, tok)) ||
        hasWordPrefix(normTitle, tok) ||
        wordsContainFuzzy(`${normTitle} ${normShort} ${normAliases.join(' ')}`.split(' '), tok),
    );
    if (matchesAllCore && item.p) {
      matchedCollegeSlugs.add(item.p);
    }
  }

  // Pass 2: score and deduplicate by canonical URL
  const byUrl = new Map<string, SearchResultEntry>();
  for (const item of pool) {
    const score = scoreSingleItem(
      item,
      normQuery,
      tokens,
      effectiveCore,
      wantsCompare,
      matchedCollegeSlugs,
    );
    if (score < minScore) continue;
    const existing = byUrl.get(item.u);
    if (!existing || score > existing.score) {
      byUrl.set(item.u, {
        item,
        score,
        group: mapTypeToDisplayGroup(item.k),
      });
    }
  }

  const ranked = Array.from(byUrl.values()).sort(
    (a, b) => b.score - a.score || a.item.t.localeCompare(b.item.t),
  );

  if (ranked.length === 0) return [];

  // Dynamic relevance cutoff: when a strong entity match exists (>= 250), drop weak unrelated tail (< 95)
  const topScore = ranked[0].score;
  const cutoff = topScore >= 250 ? Math.max(minScore, 95) : minScore;
  return ranked.filter((r) => r.score >= cutoff).slice(0, limit);
}

export function groupSearchResults(
  entries: SearchResultEntry[],
): Array<{ label: SearchDisplayGroup; entries: SearchResultEntry[] }> {
  if (entries.length === 0) return [];
  // Keep display group order anchored by highest-scoring match first, then canonical order
  const firstSeenOrder: SearchDisplayGroup[] = [];
  for (const e of entries) {
    if (!firstSeenOrder.includes(e.group)) firstSeenOrder.push(e.group);
  }
  const order = [...firstSeenOrder, ...DISPLAY_GROUP_ORDER.filter((g) => !firstSeenOrder.includes(g))];
  return order
    .map((label) => ({
      label,
      entries: entries.filter((e) => e.group === label),
    }))
    .filter((g) => g.entries.length > 0);
}
