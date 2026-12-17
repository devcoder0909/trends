/**
 * Verified external logo URLs for national & state entrance exams (Wikimedia Commons / Wikipedia).
 * All URLs are served over HTTPS from upload.wikimedia.org and verified HTTP 200 image/*.
 * Keep CSP img-src in public/_headers synced with https://upload.wikimedia.org.
 */

const WIKI_EXAM_LOGOS = {
  nta: 'https://upload.wikimedia.org/wikipedia/en/b/b0/National_Testing_Agency_logo.png',
  jeeAdvanced: 'https://upload.wikimedia.org/wikipedia/en/2/27/JEE_Adv_2027_logo.png',
  gate: 'https://upload.wikimedia.org/wikipedia/en/d/d4/GATE_current_logo.png',
  bits: 'https://upload.wikimedia.org/wikipedia/en/d/d3/BITS_Pilani-Logo.svg',
  clat: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Consortium_of_NLUs_logo.png',
  cbse: 'https://upload.wikimedia.org/wikipedia/en/9/95/CBSE_new_logo.svg',
  kiit: 'https://upload.wikimedia.org/wikipedia/en/e/ef/KIIT_logo.svg',
  soa: 'https://upload.wikimedia.org/wikipedia/en/c/c5/Siksha_%E2%80%98O%E2%80%99_Anusandhan.png',
  odishaSeal: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Seal_of_Odisha.svg',
  indiaEmblem: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg',
} as const;

export const EXAM_LOGO_URLS: Record<string, string> = {
  'jee-main-2027': WIKI_EXAM_LOGOS.nta,
  'jee-main': WIKI_EXAM_LOGOS.nta,
  'jee-main-odisha': WIKI_EXAM_LOGOS.nta,
  'neet-ug-2027': WIKI_EXAM_LOGOS.nta,
  'neet-ug': WIKI_EXAM_LOGOS.nta,
  'neet-ug-odisha': WIKI_EXAM_LOGOS.nta,
  'cuet-ug-2027': WIKI_EXAM_LOGOS.nta,
  'cuet-ug': WIKI_EXAM_LOGOS.nta,
  'cuet-pg-2027': WIKI_EXAM_LOGOS.nta,
  'cuet-pg': WIKI_EXAM_LOGOS.nta,
  'jee-advanced-2027': WIKI_EXAM_LOGOS.jeeAdvanced,
  'jee-advanced': WIKI_EXAM_LOGOS.jeeAdvanced,
  'gate-2027': WIKI_EXAM_LOGOS.gate,
  gate: WIKI_EXAM_LOGOS.gate,
  'bitsat-2027': WIKI_EXAM_LOGOS.bits,
  bitsat: WIKI_EXAM_LOGOS.bits,
  'clat-2027': WIKI_EXAM_LOGOS.clat,
  clat: WIKI_EXAM_LOGOS.clat,
  'clat-odisha': WIKI_EXAM_LOGOS.clat,
  'cbse-board-2027': WIKI_EXAM_LOGOS.cbse,
  'cbse-board': WIKI_EXAM_LOGOS.cbse,
  'kiitee-2027': WIKI_EXAM_LOGOS.kiit,
  kiitee: WIKI_EXAM_LOGOS.kiit,
  'saat-2027': WIKI_EXAM_LOGOS.soa,
  saat: WIKI_EXAM_LOGOS.soa,
  'ojee-2027': WIKI_EXAM_LOGOS.odishaSeal,
  ojee: WIKI_EXAM_LOGOS.odishaSeal,
  'ouat-entrance': WIKI_EXAM_LOGOS.odishaSeal,
  'cat-2027': WIKI_EXAM_LOGOS.indiaEmblem,
  cat: WIKI_EXAM_LOGOS.indiaEmblem,
  'xgmt-cat-xat-odisha': WIKI_EXAM_LOGOS.indiaEmblem,
  'nimcet-2027': WIKI_EXAM_LOGOS.indiaEmblem,
  nimcet: WIKI_EXAM_LOGOS.indiaEmblem,
};

export function getExamLogoUrl(slug: string): string | null {
  return EXAM_LOGO_URLS[slug.toLowerCase()] ?? null;
}
