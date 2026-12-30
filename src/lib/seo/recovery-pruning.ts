/**
 * Centralized, reversible Selective Pruning configuration for Google Search recovery.
 *
 * Background (verified via live GSC API on 2026-12-28):
 * After the Dec 2026 domain pivot from an unrelated blog, Googlebot crawled core pages
 * cleanly (fetch=SUCCESSFUL, robots=ALLOWED, valid canonical) but held them in
 * "Crawled - currently not indexed" alongside 122 overlapping lists and ~95 thin stubs (<600w).
 *
 * While RECOVERY_PRUNING_ENABLED = true, non-core / overlapping / thinner pages keep
 * `noindex, follow` (remaining 100% live, crawlable, and passing internal link equity)
 * and are automatically excluded from XML sitemaps by scripts/build/generate-sitemaps.mjs.
 *
 * Flip RECOVERY_PRUNING_ENABLED to false once core hubs pass GSC URL Inspection indexing.
 */
export const RECOVERY_PRUNING_ENABLED = true;

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
}

/**
 * Exact allowlist of highest-value, non-overlapping indexable routes (~135-150 URLs)
 * kept as `index, follow` and submitted in XML sitemaps during recovery.
 */
export const RECOVERY_INDEX_ALLOWLIST: ReadonlySet<string> = new Set([
  // Core site & trust pages
  '/',
  '/about/',
  '/editorial-policy-and-data-sources/',

  // Core directory & city hubs
  '/colleges/',
  '/colleges/odisha/',
  '/colleges-odisha/',
  '/colleges-bhubaneswar/',
  '/colleges-cuttack/',
  '/colleges-rourkela/',
  '/colleges-sambalpur/',
  '/colleges-berhampur/',
  '/government-colleges-odisha/',
  '/private-colleges-odisha/',
  '/autonomous-colleges-odisha/',
  '/universities-odisha/',
  '/top-10-colleges-in-odisha/',
  '/best-placement-colleges-in-odisha/',
  '/nirf-ranked-colleges-in-odisha/',

  // Engineering, BTech, CSE, MTech & Diploma money hubs
  '/engineering-colleges-odisha/',
  '/btech-colleges-odisha/',
  '/top-10-engineering-colleges-in-odisha/',
  '/top-cse-colleges-in-bhubaneswar/',
  '/top-mtech-colleges-in-odisha/',
  '/top-diploma-colleges-in-odisha/',
  '/top-diploma-colleges-in-bhubaneswar/',
  '/polytechnic-colleges-in-odisha/',
  '/government-engineering-colleges-odisha/',
  '/private-engineering-colleges-odisha/',
  '/btech-colleges-odisha-low-fees/',
  '/ojee-engineering-colleges-odisha/',
  '/engineering/bhubaneswar/',
  '/btech/bhubaneswar/',
  '/mtech/bhubaneswar/',
  '/mba/bhubaneswar/',

  // Medical, Management, Computing & +3 core hubs
  '/medical-colleges-odisha/',
  '/odisha-mbbs-seat-matrix/',
  '/government-medical-colleges-odisha/',
  '/private-medical-colleges-odisha/',
  '/mba-colleges-odisha/',
  '/mca-colleges-odisha/',
  '/bca-colleges-odisha/',
  '/bsc-colleges-odisha/',
  '/law-colleges-in-odisha/',
  '/bpharm-colleges-in-odisha/',
  '/bsc-nursing-colleges-in-odisha/',

  // Counselling & Scholarship pillar guides
  '/ojee-counselling-odisha/',
  '/sams-odisha-plus-3-admission/',
  '/ossp-odisha-scholarship-portal/',
  '/national-scholarship-portal/',
  '/schemes/',
  '/subhadra-yojana-odisha/',
  '/cm-kisan-odisha/',
  '/odisha-btech-cutoff-jee-main/',
  '/odisha-neet-ug-counselling/',

  // All-India Boards & Odisha Board flagship hubs
  '/boards/',
  '/boards/cbse/',
  '/boards/icse/',
  '/boards/isc/',
  '/boards/nios/',
  '/boards/odisha/',
  '/cbse-board/',
  '/cbse-class-10/',
  '/cbse-class-12/',
  '/cbse-board-date-sheet-class-10-12/',
  '/cbse-sample-papers-class-10-12/',
  '/cbse-class-10-two-phase-exam/',
  '/cbse-practical-exam-admit-card/',
  '/cbse-10th-12th-percentage-calculator/',
  '/cbse-bhubaneswar-region-odisha/',
  '/chse-board/',
  '/chse-odisha-plus-2/',
  '/chse-odisha-plus-2-syllabus-question-papers/',
  '/bse-odisha-10th/',
  '/bse-odisha-10th-syllabus-question-papers/',
  '/bse-chse-odisha-percentage-calculator/',

  // Entrance exams & high-intent tools
  '/exams/',
  '/exams/jee-main-2027/',
  '/exams/jee-advanced-2027/',
  '/exams/neet-ug-2027/',
  '/exams/cuet-ug-2027/',
  '/exams/gate-2027/',
  '/exams/ojee-2027/',
  '/exams/kiitee-2027/',
  '/exams/saat-2027/',
  '/exams/cbse-board-2027/',
  '/exams/ojee/',
  '/exams/jee-main-odisha/',
  '/exams/neet-ug-odisha/',
  '/tools/ojee-rank-college-predictor/',
  '/tools/odisha-neet-85-quota-cutoff-checker/',
  '/tools/sams-odisha-plus-3-cutoff-checker/',
  '/tools/marks-percentile-estimator/',
  '/tools/board-percentage-calculator/',

  // News index & flagship articles
  '/news/',

  // Top head-to-head college battles
  '/compare/',
  '/compare/kiit-vs-soa-university/',
  '/compare/nit-rourkela-vs-iit-bhubaneswar/',
  '/compare/outr-vs-vssut/',

  // Flagship & richest verified college profiles (20 flagships + ITER + Trident + Govt Poly + top autonomous/medical)
  '/colleges/iit-bhubaneswar/',
  '/colleges/nit-rourkela/',
  '/colleges/aiims-bhubaneswar/',
  '/colleges/iim-sambalpur/',
  '/colleges/kiit-bhubaneswar/',
  '/colleges/soa-university-bhubaneswar/',
  '/colleges/soa-university-iter-bhubaneswar/',
  '/colleges/xim-university-bhubaneswar/',
  '/colleges/utkal-university-bhubaneswar/',
  '/colleges/outr-bhubaneswar/',
  '/colleges/vssut-burla-sambalpur/',
  '/colleges/iiit-bhubaneswar/',
  '/colleges/cv-raman-global/',
  '/colleges/silicon-university-bhubaneswar/',
  '/colleges/scb-medical-college-cuttack/',
  '/colleges/ravenshaw-university-cuttack/',
  '/colleges/igit-sarang/',
  '/colleges/parala-maharaja-engineering-college-berhampur/',
  '/colleges/imi-bhubaneswar/',
  '/colleges/niser-bhubaneswar/',
  '/colleges/iiser-berhampur/',
  '/colleges/trident-academy/',
  '/colleges/government-polytechnic-bhubaneswar/',
  '/colleges/gita-autonomous/',
  '/colleges/gift-autonomous/',
  '/colleges/gec-autonomous/',
  '/colleges/kims-bhubaneswar/',
  '/colleges/ims-sum-hospital/',
  '/colleges/mkcg-medical-college-berhampur/',
  '/colleges/vimsar-burla-sambalpur/',
  '/colleges/bjb-autonomous-college-bhubaneswar/',
  '/colleges/gangadhar-meher-university-sambalpur/',
  '/colleges/rama-devi-university/',
  '/colleges/ouat-bhubaneswar/',
  '/colleges/nluo-cuttack/',
  '/colleges/centurion-university/',
]);

/**
 * Returns true if the given route should carry `noindex, follow` during recovery.
 * Note: /news/* articles are always kept indexable when fresh.
 */
export function shouldNoindexForRecovery(pathname: string): boolean {
  if (!RECOVERY_PRUNING_ENABLED) return false;
  const norm = normalizePath(pathname);
  if (norm.startsWith('/news/')) return false;
  return !RECOVERY_INDEX_ALLOWLIST.has(norm);
}
