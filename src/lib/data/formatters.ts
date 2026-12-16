export interface CourseFeeEntry {
  course: string;
  fee: string;
}

export interface PlacementSummaryInput {
  average_package_lpa?: string | null;
  median_package_lpa?: string | null;
  highest_package_lpa?: string | null;
  internship_stipend?: string | null;
}

/**
 * Normalizes dotted degree abbreviations consistently across cards and badges:
 * BTech -> B.Tech, MTech -> M.Tech, BSc -> B.Sc, MSc -> M.Sc, BPharm -> B.Pharm, etc.
 */
export function formatCourseAbbreviation(raw: string): string {
  return raw
    .replace(/\bB\.?\s*Tech\b/gi, 'B.Tech')
    .replace(/\bM\.?\s*Tech\b/gi, 'M.Tech')
    .replace(/\bB\.?\s*Sc\b/gi, 'B.Sc')
    .replace(/\bM\.?\s*Sc\b/gi, 'M.Sc')
    .replace(/\bB\.?\s*Pharm\b/gi, 'B.Pharm')
    .replace(/\bM\.?\s*Pharm\b/gi, 'M.Pharm')
    .replace(/\bD\.?\s*Pharm\b/gi, 'D.Pharm')
    .replace(/\bB\.?\s*Arch\b/gi, 'B.Arch')
    .replace(/\bB\.?\s*Ed\b/gi, 'B.Ed')
    .replace(/\bB\.?\s*Com\b/gi, 'B.Com')
    .replace(/\bLL\.?\s*B\b/gi, 'LL.B')
    .replace(/\bLL\.?\s*M\b/gi, 'LL.M')
    .replace(/\s+/g, ' ')
    .trim();
}

export function compactCourseTag(raw: string): string {
  let s = formatCourseAbbreviation(raw);
  if (/b\.a\.\/b\.b\.a\.\/b\.sc ll\.b/i.test(s)) return 'LL.B (Hons.)';
  if (/ll\.b\s*\/\s*integrated law/i.test(s)) return 'LL.B';
  if (/dual degree \(b\.tech \+ m\.tech\)/i.test(s)) return 'Dual B.Tech';
  if (/b\.tech \/ integrated m\.tech/i.test(s)) return 'B.Tech';
  if (/b\.sc \(hons\.\) nursing/i.test(s)) return 'B.Sc Nursing';
  if (/integrated 5-year m\.sc/i.test(s)) return 'Int. M.Sc';
  s = s
    .replace(/\s*\((?:ITER|PIMS|ULC|SNIL|KIDS|Hons\.|Business Management[^)]*)\)/gi, '')
    .replace(/\s*\([^)]*\)\s*$/g, '')
    .trim();
  return s;
}

export function formatCoursesSummaryList(courses: string[], maxItems = 3): string {
  const deduped = Array.from(new Set(courses.map((c) => compactCourseTag(c)).filter(Boolean)));
  return deduped.slice(0, maxItems).join(', ');
}

export function formatCompactNirf(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const rankMatch = raw.match(/#\s*(\d+)/);
  if (rankMatch) return `NIRF ${rankMatch[1]}`;
  const bandMatch = raw.match(/\(([^)]+)\)/);
  if (bandMatch) return `NIRF ${bandMatch[1].trim()}`;
  return null;
}

export function formatCompactNaac(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const grade = raw
    .replace(/\([^)]*\)/g, '')
    .replace(/^Grade\s+/i, '')
    .trim();
  return grade ? `NAAC ${grade}` : null;
}

export function formatFeeAmountOnly(raw: string | null | undefined): string | null {
  if (!raw) return null;
  return (
    raw
      .replace(/\s*\([^)]*\)\s*/g, '')
      .replace(/\s*Lakhs?\b/gi, 'L')
      .replace(/\s+/g, ' ')
      .trim() || null
  );
}

export function formatCardExamLabel(raw: string): string {
  return raw
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*\/.*$/, '')
    .replace(/\s+Entrance$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatSinglePackage(
  input: PlacementSummaryInput | string | null | undefined,
): { label: 'Median' | 'Avg' | 'Stipend'; value: string } | null {
  if (!input) return null;
  if (typeof input === 'string') {
    const stip = input.match(/(₹[\d,.]+\s*\/mo)/i);
    if (stip) return { label: 'Stipend', value: stip[1].replace(/\s+/g, '') };
    const med = input.match(/Med(?:ian)?\s+(₹[\d.,–-]+\s*LPA)/i);
    if (med) return { label: 'Median', value: med[1].replace(/\s+/g, ' ').replace(' LPA', ' LPA') };
    const avg = input.match(/Avg\s+(₹[\d.,–-]+\s*LPA)/i);
    if (avg) return { label: 'Avg', value: avg[1].replace(/\s+/g, ' ') };
    const first = input.match(/(₹[\d.,–-]+\s*LPA)/i);
    if (first) return { label: 'Avg', value: first[1].replace(/\s+/g, ' ') };
    return null;
  }

  const med = cleanLpaSegment(input.median_package_lpa);
  if (med) return { label: 'Median', value: med };

  const avg = cleanLpaSegment(input.average_package_lpa);
  if (avg) return { label: 'Avg', value: avg };

  if (input.internship_stipend) {
    const stip = input.internship_stipend
      .replace(/~?\bINR\s*/gi, '₹')
      .replace(/\/month\b/gi, '/mo')
      .replace(/\s+/g, '')
      .trim();
    if (stip) return { label: 'Stipend', value: stip };
  }

  return null;
}

/**
 * Formats raw fee text cleanly as: ₹{amount} ({Course})
 * Strips parenthetical conversions like (~INR 5.85 K), (program ref), and total/yr artifacts.
 */
export function formatConciseFee(rawFee: string | null | undefined, courseName?: string | null): string | null {
  if (!rawFee) return null;
  const trimmed = rawFee.trim();
  if (!trimmed || /as per|verify on|refer to|fee schedule|fee structure|official/i.test(trimmed)) {
    return null;
  }

  const hadTotalError = /\btotal\/yr\b/i.test(trimmed);
  const hadExplicitTotal = /\btotal\b/i.test(trimmed);

  // Drop parenthetical noise e.g. "(~INR 5.85 K)", "(tuition + institute charges)", "(program ref)"
  let cleaned = trimmed
    .replace(/\([^)]*\)/g, '')
    .replace(/\btotal\/yr\b/gi, '')
    .replace(/\btotal tuition\b/gi, '')
    .replace(/\btuition\b/gi, '')
    .replace(/\btotal\b/gi, '')
    .replace(/\bapprox\.?\b/gi, '')
    .replace(/~?\bINR\s*/gi, '₹')
    .replace(/\s*\/\s*year\b/gi, '/yr')
    .replace(/\s*\/\s*yr\b/gi, '/yr')
    .replace(/\s+/g, ' ')
    .trim();

  if (!/\d/.test(cleaned)) return null;

  // Preserve "/yr" only if it came from genuine annual phrasing (not "total/yr" error)
  let suffix = '';
  if (!hadTotalError && /\/yr\b/i.test(cleaned)) {
    suffix = '/yr';
    cleaned = cleaned.replace(/\/yr\b/gi, '').trim();
  }

  // Range: ₹7.0 - 11.6 Lakh -> ₹7.0L – ₹11.6L
  const rangeMatch = cleaned.match(
    /₹?\s*([\d,.]+)\s*[-–]\s*₹?\s*([\d,.]+)\s*(Lakhs?|L|K)\b/i,
  );
  let amountStr = '';
  if (rangeMatch) {
    const unit = rangeMatch[3].toLowerCase().startsWith('k') ? 'K' : 'L';
    amountStr = `₹${rangeMatch[1]}${unit} – ₹${rangeMatch[2]}${unit}${suffix}`;
  } else {
    const singleMatch = cleaned.match(/₹?\s*([\d,.]+)\s*(Lakhs?|L|K)?/i);
    if (!singleMatch) return null;
    const num = singleMatch[1].replace(/\.00$/, '');
    const rawUnit = singleMatch[2];
    const unit = rawUnit
      ? rawUnit.toLowerCase().startsWith('k')
        ? 'K'
        : rawUnit.toLowerCase() === 'l'
          ? 'L'
          : ' Lakh'
      : '';
    amountStr = `₹${num}${unit}${suffix}`;
  }

  if (!courseName) return amountStr;
  const courseTag = compactCourseTag(courseName);
  if (hadExplicitTotal && /^mbbs$/i.test(courseTag)) {
    return `${amountStr} (MBBS Total)`;
  }
  return `${amountStr} (${courseTag})`;
}

function cleanLpaSegment(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let s = raw
    .split(';')[0]
    .replace(/\([^)]*\)/g, '')
    .replace(/~?\bINR\s*/gi, '')
    .replace(/\s*-\s*/g, '–')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s || !/\d/.test(s)) return null;
  if (!/lpa\b/i.test(s)) s = `${s} LPA`;
  s = s.replace(/^₹\s*/, '');
  return `₹${s}`;
}

/**
 * Formats placement data concisely on a single line:
 * Avg ₹X–Y LPA · High ₹Z LPA  |  ₹26,300/mo Stipend
 */
export function formatConcisePlacement(input: PlacementSummaryInput | string | null | undefined): string | null {
  if (!input) return null;
  if (typeof input === 'string') {
    const cleaned = input
      .replace(/\((?:reported|domestic|overall|btech|mba)[^)]*\)/gi, '')
      .replace(/~?\bINR\s*/gi, '₹')
      .replace(/\/month\b/gi, '/mo')
      .replace(/\bHighest\b/gi, 'High')
      .replace(/\bMedian\b/gi, 'Med')
      .replace(/\s*-\s*/g, '–')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned || null;
  }

  const avg = cleanLpaSegment(input.average_package_lpa);
  const med = cleanLpaSegment(input.median_package_lpa);
  const high = cleanLpaSegment(input.highest_package_lpa);

  const primary = avg ? `Avg ${avg}` : med ? `Med ${med}` : null;
  if (primary && high) {
    return `${primary} · High ${high}`;
  }
  if (primary) return primary;
  if (high) return `High ${high}`;

  if (input.internship_stipend) {
    const stip = input.internship_stipend
      .replace(/~?\bINR\s*/gi, '₹')
      .replace(/\/month\b/gi, '/mo')
      .replace(/\s+/g, ' ')
      .trim();
    return stip ? `${stip} Stipend` : null;
  }

  return null;
}

export function pickPrimaryFeeForTokens(
  courseFees: CourseFeeEntry[],
  fallbackFee: string | null,
  tokens: string[],
): string | null {
  if (tokens.length > 0 && courseFees.length > 0) {
    const match = courseFees.find((cf) =>
      tokens.some((t) => cf.course.toLowerCase().includes(t.toLowerCase())),
    );
    if (match) return match.fee;
  }
  return courseFees[0]?.fee ?? fallbackFee;
}
