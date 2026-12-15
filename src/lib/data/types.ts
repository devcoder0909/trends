export type DataStatus = 'draft' | 'needs_review' | 'verified' | 'published';

export type VerificationStatus =
  | 'verified'
  | 'unverified'
  | 'needs_review'
  | 'expired'
  | 'unavailable';

export type SourceType =
  | 'aishe'
  | 'ugc'
  | 'nirf'
  | 'aicte'
  | 'state_authority'
  | 'official_university'
  | 'official_college'
  | 'csv_import';

export type InstitutionType =
  | 'Central Institute (INI)'
  | 'Central Autonomous Institute'
  | 'Central University'
  | 'State Public University'
  | 'State Government College'
  | 'Deemed University'
  | 'Private University'
  | 'Government-Aided College'
  | 'Private Unaided College'
  | 'Autonomous Government College';

export type OwnershipType = 'Government' | 'Government-Aided' | 'Private';

export interface VerifiedFact<T> {
  value: T | null;
  sourceUrl: string | null;
  sourceOrganization: string | null;
  sourceType: SourceType | null;
  verifiedAt: string | null; // ISO YYYY-MM-DD
  academicYear: string | null; // e.g. "2025-26" or "2024"
  verificationStatus: VerificationStatus;
  notes?: string | null;
}

export interface SourceRecord {
  sourceId: string;
  sourceName: string;
  sourceOrganization: string;
  sourceType: SourceType;
  sourceUrl: string;
  verifiedAt: string; // ISO YYYY-MM-DD
  academicYear: string | null;
  fieldsCovered: string[];
  notes?: string | null;
}

export interface CollegeCourseOffering {
  courseSlug: string;
  courseName: string;
  degree: string;
  stream: string;
  categorySlugs: string[];
  durationYears: number | null;
  mode: string | null;
  intake: VerifiedFact<number>;
  eligibility: VerifiedFact<string>;
  annualFeeInr: VerifiedFact<number>;
  totalFeeInr: VerifiedFact<number>;
  admissionExams: string[];
}

export interface CollegeFeeSummary {
  currency: 'INR';
  tuitionRangeAnnual: VerifiedFact<{ min: number | null; max: number | null; label: string | null }>;
  hostelFeeAnnual: VerifiedFact<{ min: number | null; max: number | null; label: string | null }>;
  feeNotes: string | null;
}

export interface CollegeAdmissionInfo {
  admissionAuthority: VerifiedFact<string>;
  acceptedExams: VerifiedFact<string[]>;
  applicationWindow: VerifiedFact<string>;
  selectionProcess: VerifiedFact<string>;
  officialAdmissionUrl: string | null;
}

export interface CollegePlacementInfo {
  medianSalaryInr: VerifiedFact<number>;
  highestSalaryInr: VerifiedFact<number>;
  placementRatePercent: VerifiedFact<number>;
  reportingNote: string | null;
}

export interface CollegeRankingEntry {
  framework: string; // e.g., "NIRF"
  category: string; // e.g., "Engineering", "Overall", "Management"
  rank: number | null;
  rankBand: string | null; // e.g., "101-150"
  year: number;
  sourceUrl: string;
  sourceOrganization: string;
  sourceType: SourceType;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
}

export interface CollegeAccreditation {
  body: string; // e.g., "NAAC", "NBA"
  gradeOrStatus: string;
  cycleOrScope: string | null;
  validUntil: string | null;
  sourceUrl: string;
  sourceOrganization: string;
  sourceType: SourceType;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
}

export interface CollegeApproval {
  body: string; // e.g., "UGC", "AICTE", "MoE", "BCI"
  status: string;
  sourceUrl: string;
  sourceOrganization: string;
  sourceType: SourceType;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
}

export interface CollegeAffiliation {
  universityName: string;
  affiliationType: string; // e.g., "Autonomous Constituent", "Affiliated", "University Campus"
  sourceUrl: string;
  sourceOrganization: string;
  sourceType: SourceType;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
}

export interface CollegeRecord {
  id: string;
  aisheCode: string | null;
  slug: string;
  name: string;
  shortName: string | null;
  establishedYear: number | null;
  description: string;
  highlights: string[];
  state: string; // state slug e.g. "odisha"
  stateName: string; // "Odisha"
  city: string; // city slug e.g. "bhubaneswar"
  cityName: string; // "Bhubaneswar"
  district: string | null;
  address: string;
  pincode: string | null;
  institutionType: InstitutionType;
  ownership: OwnershipType;
  officialWebsite: string | null;
  officialWebsiteUnavailableReason: string | null;
  affiliation: CollegeAffiliation[];
  approvals: CollegeApproval[];
  accreditations: CollegeAccreditation[];
  categorySlugs: string[];
  courses: CollegeCourseOffering[];
  facilities: VerifiedFact<string[]>;
  admission: CollegeAdmissionInfo;
  fees: CollegeFeeSummary;
  placements: CollegePlacementInfo;
  rankings: CollegeRankingEntry[];
  sourceRecords: SourceRecord[];
  dataStatus: DataStatus;
  lastVerified: string; // ISO YYYY-MM-DD
  lastSubstantiveUpdate: string; // ISO YYYY-MM-DD
  published: boolean;
  indexable: boolean;
}

export interface StateRecord {
  slug: string;
  name: string;
  code: string;
  country: string;
  capitalCitySlug: string;
  overview: string;
  higherEducationAuthorities: Array<{
    name: string;
    role: string;
    url: string;
  }>;
  published: boolean;
  lastUpdated: string;
}

export interface CityRecord {
  slug: string;
  name: string;
  stateSlug: string;
  stateName: string;
  district: string;
  overview: string;
  keyEducationStrengths: string[];
  published: boolean;
  lastUpdated: string;
}

export interface CategoryRecord {
  slug: string;
  name: string;
  shortLabel: string;
  stream: string;
  degreeLevel: 'Undergraduate' | 'Postgraduate' | 'Multi-level';
  routePattern: 'state-and-city' | 'state-only' | 'directory-filter';
  enabledCitySlugs: string[];
  overview: string;
  typicalEntranceExams: string[];
  published: boolean;
  lastUpdated: string;
}

export interface CourseRecord {
  slug: string;
  name: string;
  shortName: string;
  level: 'Undergraduate' | 'Postgraduate';
  stream: string;
  categorySlug: string;
  typicalDurationYears: number;
  overview: string;
  typicalEligibility: string;
  commonEntranceExams: string[];
  careerPathways: string[];
  published: boolean;
  lastUpdated: string;
}

export interface SourceRegistryEntry {
  id: string;
  name: string;
  organization: string;
  type: SourceType;
  baseUrl: string;
  collectionMode: 'automated_adapter' | 'dataset_download' | 'csv_manual_import' | 'official_reference';
  robotsChecked: boolean;
  termsSummary: string;
  refreshCadenceDays: number;
  notes: string;
}
