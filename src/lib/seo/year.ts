export interface SeoYearInfo {
  currentYear: number;
  academicSession: string;
  admissionYear: number;
  lastUpdatedDisplay: string;
  lastUpdatedIso: string;
}

/**
 * Centralized dynamic SEO year & admission cycle helper.
 * - currentYear: calendar year (e.g. 2026)
 * - academicSession: rolls over in July (month >= 6), e.g. "2026-27"
 * - admissionYear: rolls over in October (month >= 9) for upcoming admission/cutoff searches (e.g. 2027)
 * Never include year strings inside URL slugs so backlinks remain evergreen.
 */
export function getSeoYear(now = new Date()): SeoYearInfo {
  const currentYear = now.getFullYear();
  const month = now.getMonth(); // 0-indexed (6 = July, 9 = October)

  const academicSession =
    month >= 6
      ? `${currentYear}-${String(currentYear + 1).slice(-2)}`
      : `${currentYear - 1}-${String(currentYear).slice(-2)}`;

  const admissionYear = month >= 9 ? currentYear + 1 : currentYear;

  const lastUpdatedDisplay = now.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const lastUpdatedIso = now.toISOString().slice(0, 10);

  return {
    currentYear,
    academicSession,
    admissionYear,
    lastUpdatedDisplay,
    lastUpdatedIso,
  };
}
