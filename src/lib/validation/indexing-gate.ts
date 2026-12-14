import type { CollegeRecord } from '../data/types';

export interface FieldExpiryRule {
  fieldGroup: string;
  maxAgeDays: number;
  warnWithinDays: number;
}

export const FIELD_EXPIRY_RULES: FieldExpiryRule[] = [
  { fieldGroup: 'identity', maxAgeDays: 365, warnWithinDays: 45 },
  { fieldGroup: 'accreditation', maxAgeDays: 365, warnWithinDays: 45 },
  { fieldGroup: 'rankings', maxAgeDays: 365, warnWithinDays: 45 },
  { fieldGroup: 'admissions', maxAgeDays: 180, warnWithinDays: 30 },
  { fieldGroup: 'fees', maxAgeDays: 180, warnWithinDays: 30 },
  { fieldGroup: 'placements', maxAgeDays: 365, warnWithinDays: 45 },
];

export interface IndexingEvaluation {
  eligibleForPublish: boolean;
  indexable: boolean;
  reasons: string[];
  warnings: string[];
  expiredFields: string[];
  expiringSoonFields: string[];
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function daysBetween(isoDate: string | null | undefined, referenceDate = new Date()): number | null {
  if (!isoDate) return null;
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return null;
  return Math.floor((referenceDate.getTime() - parsed) / MS_PER_DAY);
}

function checkDateExpiry(
  label: string,
  isoDate: string | null | undefined,
  maxAgeDays: number,
  warnWithinDays: number,
  refDate: Date,
  expired: string[],
  expiringSoon: string[],
): void {
  const age = daysBetween(isoDate, refDate);
  if (age === null) return;
  if (age > maxAgeDays) {
    expired.push(`${label} (${age}d old > ${maxAgeDays}d limit)`);
  } else if (maxAgeDays - age <= warnWithinDays) {
    expiringSoon.push(`${label} (expires in ${maxAgeDays - age}d)`);
  }
}

export function evaluateCollegeEligibility(
  college: CollegeRecord,
  options?: {
    referenceDate?: Date;
    validStateSlugs?: Set<string>;
    validCitySlugs?: Set<string>;
  },
): IndexingEvaluation {
  const refDate = options?.referenceDate ?? new Date();
  const reasons: string[] = [];
  const warnings: string[] = [];
  const expiredFields: string[] = [];
  const expiringSoonFields: string[] = [];

  if (!college.id || !college.slug || !college.name) {
    reasons.push('Missing required identity fields (id, slug, or name).');
  }

  if (!college.state || !college.city || !college.address) {
    reasons.push('Missing required location fields (state, city, or address).');
  }

  if (options?.validStateSlugs && !options.validStateSlugs.has(college.state)) {
    reasons.push(`State "${college.state}" is not a registered state taxonomy record.`);
  }

  if (options?.validCitySlugs && !options.validCitySlugs.has(college.city)) {
    reasons.push(`City "${college.city}" is not a registered city taxonomy record.`);
  }

  if (!college.institutionType) {
    reasons.push('Missing institutionType.');
  }

  if (!college.officialWebsite && !college.officialWebsiteUnavailableReason) {
    reasons.push('Missing officialWebsite without a documented officialWebsiteUnavailableReason.');
  }

  if (!college.sourceRecords || college.sourceRecords.length === 0) {
    reasons.push('No sourceRecords attached; unverified records cannot be published.');
  }

  if (!college.description || college.description.trim().length < 120) {
    reasons.push('Description is missing or too thin (< 120 characters of factual summary).');
  }

  if (!college.courses || college.courses.length === 0) {
    reasons.push('At least one verified course offering is required for publication.');
  } else {
    const invalidCourse = college.courses.find((c) => !c.courseSlug || !c.courseName || !c.degree);
    if (invalidCourse) {
      reasons.push('One or more course offerings are missing required courseSlug, courseName, or degree.');
    }
  }

  // Expiry checks
  checkDateExpiry('identity:lastVerified', college.lastVerified, 365, 45, refDate, expiredFields, expiringSoonFields);

  if (college.admission?.acceptedExams?.verifiedAt) {
    checkDateExpiry(
      'admissions:acceptedExams',
      college.admission.acceptedExams.verifiedAt,
      180,
      30,
      refDate,
      expiredFields,
      expiringSoonFields,
    );
  }

  if (college.admission?.applicationWindow?.verifiedAt) {
    checkDateExpiry(
      'admissions:applicationWindow',
      college.admission.applicationWindow.verifiedAt,
      180,
      30,
      refDate,
      expiredFields,
      expiringSoonFields,
    );
  }

  if (college.fees?.tuitionRangeAnnual?.verifiedAt) {
    checkDateExpiry(
      'fees:tuitionRangeAnnual',
      college.fees.tuitionRangeAnnual.verifiedAt,
      180,
      30,
      refDate,
      expiredFields,
      expiringSoonFields,
    );
  }

  if (college.placements?.medianSalaryInr?.verifiedAt) {
    checkDateExpiry(
      'placements:medianSalaryInr',
      college.placements.medianSalaryInr.verifiedAt,
      365,
      45,
      refDate,
      expiredFields,
      expiringSoonFields,
    );
  }

  if (expiredFields.length > 0) {
    warnings.push(`Expired verification fields detected: ${expiredFields.join('; ')}`);
  }

  if (college.dataStatus !== 'published') {
    reasons.push(`dataStatus is "${college.dataStatus}" (must be "published" to index).`);
  }

  if (!college.published) {
    reasons.push('published flag is false.');
  }

  const eligibleForPublish = reasons.length === 0;
  const indexable = eligibleForPublish && college.indexable === true;

  return {
    eligibleForPublish,
    indexable,
    reasons,
    warnings,
    expiredFields,
    expiringSoonFields,
  };
}
