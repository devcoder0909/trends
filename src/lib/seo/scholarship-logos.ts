/**
 * Verified external logo URLs for national (NSP) and state (OSSP Odisha) scholarships.
 * All URLs are served over HTTPS from upload.wikimedia.org and verified HTTP 200 image/*.
 * Keep CSP img-src in public/_headers synced with https://upload.wikimedia.org.
 */

const WIKI_SCHOLARSHIP_LOGOS = {
  nsp: 'https://upload.wikimedia.org/wikipedia/en/9/93/National_Scholarship_Portal_logo.svg',
  aicte: 'https://upload.wikimedia.org/wikipedia/en/e/eb/All_India_Council_for_Technical_Education_logo.png',
  ugc: 'https://upload.wikimedia.org/wikipedia/en/4/4e/UGC_India_Logo.png',
  indiaEmblem: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg',
  odishaSeal: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Seal_of_Odisha.svg',
} as const;

export const SCHOLARSHIP_LOGO_URLS: Record<string, string> = {
  // Portals
  nsp: WIKI_SCHOLARSHIP_LOGOS.nsp,
  ossp: WIKI_SCHOLARSHIP_LOGOS.odishaSeal,

  // 9 National Scholarship Portal (NSP) schemes
  'pm-usp-csss': WIKI_SCHOLARSHIP_LOGOS.indiaEmblem,
  'aicte-pragati': WIKI_SCHOLARSHIP_LOGOS.aicte,
  'aicte-saksham': WIKI_SCHOLARSHIP_LOGOS.aicte,
  'aicte-swanath': WIKI_SCHOLARSHIP_LOGOS.aicte,
  'ugc-ishan-uday': WIKI_SCHOLARSHIP_LOGOS.ugc,
  'nmms-school': WIKI_SCHOLARSHIP_LOGOS.indiaEmblem,
  'pm-yasasvi-obc': WIKI_SCHOLARSHIP_LOGOS.indiaEmblem,
  'top-class-sc-st': WIKI_SCHOLARSHIP_LOGOS.indiaEmblem,
  'minority-pre-post-mcm': WIKI_SCHOLARSHIP_LOGOS.indiaEmblem,

  // 13 Odisha State Scholarship Portal (OSSP) schemes
  'e-medhabruti-ug': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'e-medhabruti-pg': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'e-medhabruti-tech': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'post-matric-sc-st-obc': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'pre-matric-sc-st-obc': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'junior-merit-pathani-samanta': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'shahid-madho-singh-haath-kharcha': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'gopabandhu-sikhya-sahayata': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'nirman-shramik-kalyan': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'green-passage-odisha': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'krishi-vidya-nidhi': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'banishree-odisha': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
  'godabarisha-laptop-vyasakabi': WIKI_SCHOLARSHIP_LOGOS.odishaSeal,
};

export function getScholarshipLogoUrl(id: string): string | null {
  return SCHOLARSHIP_LOGO_URLS[id.toLowerCase()] ?? null;
}
