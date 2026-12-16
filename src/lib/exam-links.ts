/**
 * Pure client-safe mapper from college entrance exam badge labels
 * to live /exams/[slug]/ routes. Zero Node.js imports.
 */
export function resolveExamHref(rawExam: string): string | null {
  const token = rawExam.toLowerCase();
  if (token.includes('jee main') || token.includes('jee adv') || /\bjee\b/.test(token)) {
    return '/exams/jee-main-2027/';
  }
  if (token.includes('neet')) {
    return '/exams/neet-ug-2027/';
  }
  if (token.includes('cuet')) {
    return '/exams/cuet-ug-2027/';
  }
  if (token.includes('gate')) {
    return '/exams/gate-2027/';
  }
  if (token.includes('clat')) {
    return '/exams/clat-2027/';
  }
  if (token.includes('cbse')) {
    return '/exams/cbse-board-2027/';
  }
  if (token.includes('ojee')) {
    return '/exams/ojee/';
  }
  if (token.includes('kiitee')) {
    return '/exams/kiitee/';
  }
  if (token.includes('saat')) {
    return '/exams/saat/';
  }
  if (token.includes('ouat')) {
    return '/exams/ouat-entrance/';
  }
  if (/\bcat\b|\bxat\b|\bxgmt\b/.test(token)) {
    return '/exams/xgmt-cat-xat-odisha/';
  }
  return null;
}
