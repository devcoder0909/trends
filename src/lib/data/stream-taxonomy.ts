import type { CompactCollegeInfo } from './colleges';

export interface StreamDefinition {
  key: string;
  label: string;
  degrees: string[];
  specializations: string[];
  exams: string[];
  description: string;
}

export const STREAM_TAXONOMY: Record<string, StreamDefinition> = {
  Engineering: {
    key: 'Engineering',
    label: 'Engineering',
    degrees: ['B.Tech', 'M.Tech', 'Polytechnic / Diploma', 'B.Arch'],
    specializations: ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Mining', 'Chemical', 'Metallurgy'],
    exams: ['JEE Main', 'JEE Advanced', 'OJEE', 'GATE', 'KIITEE', 'SAAT'],
    description: 'engineering, B.Tech, M.Tech, B.Arch & Polytechnic institutions',
  },
  Management: {
    key: 'Management',
    label: 'Management',
    degrees: ['MBA', 'PGDM', 'BBA', 'MHA', 'IPM'],
    specializations: ['Finance', 'Marketing', 'HRM', 'Business Analytics', 'Rural Management', 'Operations', 'Hospital Administration'],
    exams: ['CAT', 'XAT', 'CMAT', 'MAT', 'XGMT', 'OJEE', 'KIITEE', 'SAAT'],
    description: 'management, MBA, PGDM, BBA & Hospital Administration schools',
  },
  Medical: {
    key: 'Medical',
    label: 'Medical',
    degrees: ['MBBS', 'MD/MS', 'DM/MCh', 'B.Sc Nursing', 'BDS'],
    specializations: ['General Medicine', 'Surgery', 'Pediatrics', 'Nursing', 'Dental'],
    exams: ['NEET UG', 'NEET PG', 'INI-CET'],
    description: 'NMC-approved medical (MBBS), dental, and nursing institutions',
  },
  'Computer Applications': {
    key: 'Computer Applications',
    label: 'Computer Applications',
    degrees: ['BCA', 'MCA', 'Integrated BCA+MCA'],
    specializations: ['Software Development', 'Data Science', 'Cloud Computing', 'Artificial Intelligence', 'Cyber Security'],
    exams: ['OJEE', 'NIMCET', 'KIITEE', 'SAAT', 'SAMS', 'CUET-PG'],
    description: 'BCA and MCA computing and IT application programs',
  },
  Science: {
    key: 'Science',
    label: 'Science',
    degrees: ['B.Sc', 'M.Sc', 'Integrated M.Sc', 'BS-MS'],
    specializations: ['Computer Science', 'Biotechnology', 'Physics', 'Chemistry', 'Mathematics', 'Data Science', 'Life Sciences'],
    exams: ['NEST', 'IAT', 'CPET', 'SAMS', 'CUET-UG', 'IIT JAM'],
    description: 'pure science, research, B.Sc, M.Sc, and integrated BS-MS universities',
  },
  Law: {
    key: 'Law',
    label: 'Law',
    degrees: ['LLB', 'BA LLB', 'BBA LLB', 'LLM'],
    specializations: ['Constitutional Law', 'Corporate Law', 'Criminal Law', 'Intellectual Property'],
    exams: ['CLAT', 'AILET', 'OJEE', 'KIITEE', 'SAAT'],
    description: 'BCI-approved LLB, 5-year integrated Law, and LLM schools',
  },
  Pharmacy: {
    key: 'Pharmacy',
    label: 'Pharmacy',
    degrees: ['B.Pharm', 'M.Pharm', 'D.Pharm'],
    specializations: ['Pharmaceutics', 'Pharmacology', 'Pharmaceutical Chemistry'],
    exams: ['OJEE', 'GPAT', 'SAAT', 'KIITEE'],
    description: 'PCI-approved B.Pharm, M.Pharm, and D.Pharm institutions',
  },
  'Arts, Commerce & Agriculture': {
    key: 'Arts, Commerce & Agriculture',
    label: 'Arts, Commerce & Agriculture',
    degrees: ['B.Sc Agriculture', 'BA', 'B.Com', 'B.Ed'],
    specializations: ['Agriculture', 'Economics', 'Accountancy', 'English', 'Education', 'Hospitality'],
    exams: ['OUAT Entrance', 'SAMS', 'CPET', 'CUET-UG', 'NCHM JEE'],
    description: 'agriculture, autonomous humanities, commerce, and education colleges',
  },
};

export const STREAM_LIST = Object.values(STREAM_TAXONOMY);

// Reverse lookup from Degree -> Parent Stream
export const DEGREE_TO_STREAM: Record<string, string> = Object.entries(STREAM_TAXONOMY).reduce(
  (acc, [streamKey, def]) => {
    for (const deg of def.degrees) {
      acc[deg.toLowerCase()] = streamKey;
    }
    return acc;
  },
  {} as Record<string, string>,
);

export type DirectorySortKey = 'merit' | 'nirf' | 'lowest_fee' | 'highest_avg' | 'highest_pkg';
export type DirectoryViewMode = 'cards' | 'table';

export interface FilterState {
  state: string | null;
  stream: string | null;
  degree: string | null;
  specialization: string | null;
  city: string | null;
  ownership: 'Government' | 'Private' | null;
  exam: string | null;
  search: string;
  sortBy: DirectorySortKey;
  savedOnly: boolean;
}

export const DEFAULT_FILTER_STATE: FilterState = {
  state: null,
  stream: null,
  degree: null,
  specialization: null,
  city: null,
  ownership: null,
  exam: null,
  search: '',
  sortBy: 'merit',
  savedOnly: false,
};

export function collegeHaystack(c: CompactCollegeInfo): string {
  const titles = (c as CompactCollegeInfo & { courseTitles?: string[] }).courseTitles || [];
  return [...c.streams, ...c.courses, ...titles].join(' | ').toLowerCase();
}

export function collegeMatchesStream(c: CompactCollegeInfo, stream: string): boolean {
  const hay = collegeHaystack(c);
  switch (stream) {
    case 'Engineering':
      return (
        c.streams.includes('engineering') ||
        c.streams.includes('btech') ||
        c.streams.includes('diploma') ||
        /\bb\.?tech\b|\bm\.?tech\b|\bb\.?arch\b|polytechnic|diploma/.test(hay)
      );
    case 'Management':
      return (
        c.streams.includes('mba') ||
        c.streams.includes('bba') ||
        c.streams.includes('mha') ||
        /\bmba\b|\bpgdm\b|\bbba\b|\bmha\b|\bipm\b/.test(hay)
      );
    case 'Medical':
      return (
        (/\bmbbs\b|\bmd\/?ms\b|\bdm\/?mch\b|\bbds\b/.test(hay) || c.streams.includes('nursing')) &&
        c.slug !== 'kiit-bhubaneswar' &&
        c.slug !== 'soa-university-bhubaneswar'
      );
    case 'Computer Applications':
      return c.streams.includes('bca') || c.streams.includes('mca') || /\bbca\b|\bmca\b/.test(hay);
    case 'Science':
      return c.streams.includes('bsc') || /\bb\.?sc\b|\bm\.?sc\b|bs-ms/.test(hay);
    case 'Law':
      return c.streams.includes('law') || /\bllb\b|\bllm\b|\blaw\b/.test(hay);
    case 'Pharmacy':
      return c.streams.includes('pharmacy') || /\bb\.?pharm\b|\bm\.?pharm\b|\bd\.?pharm\b/.test(hay);
    case 'Arts, Commerce & Agriculture':
      return (
        c.streams.includes('agriculture') ||
        c.streams.includes('general-degree') ||
        /\bagriculture\b|\bb\.?a\b|\bb\.?com\b|\bb\.?ed\b|hotel/.test(hay)
      );
    default:
      return true;
  }
}

export function collegeMatchesDegree(c: CompactCollegeInfo, degree: string): boolean {
  const hay = collegeHaystack(c);
  const d = degree.toLowerCase();
  if (d === 'b.tech' || d === 'btech') return c.streams.includes('btech') || /\bb\.?tech\b/.test(hay);
  if (d === 'm.tech' || d === 'mtech') return /\bm\.?tech\b/.test(hay);
  if (d.includes('polytechnic') || d.includes('diploma')) {
    return c.streams.includes('diploma') || /polytechnic|diploma/.test(hay);
  }
  if (d === 'b.arch') return /\bb\.?arch\b/.test(hay);
  if (d === 'mba') return c.streams.includes('mba') || /\bmba\b/.test(hay);
  if (d === 'pgdm') return /\bpgdm\b/.test(hay);
  if (d === 'bba') return c.streams.includes('bba') || /\bbba\b/.test(hay);
  if (d === 'mha') return c.streams.includes('mha') || /\bmha\b|hospital administration/.test(hay);
  if (d === 'ipm') return /\bipm\b/.test(hay);
  if (d === 'mbbs') {
    return (
      (/\bmbbs\b/.test(hay) || c.streams.includes('medical')) &&
      c.slug !== 'kiit-bhubaneswar' &&
      c.slug !== 'soa-university-bhubaneswar'
    );
  }
  if (d === 'md/ms') return /\bmd\s*\/?\s*ms\b/.test(hay);
  if (d === 'dm/mch') return /\bdm\s*\/?\s*mch\b/.test(hay);
  if (d === 'b.sc nursing') return c.streams.includes('nursing') || /nursing/.test(hay);
  if (d === 'bds') return /\bbds\b|dental/.test(hay);
  if (d === 'bca') return c.streams.includes('bca') || /\bbca\b/.test(hay);
  if (d === 'mca') return c.streams.includes('mca') || /\bmca\b/.test(hay);
  if (d === 'integrated bca+mca') return /bca\s*\+\s*mca/.test(hay) || (/\bbca\b/.test(hay) && /\bmca\b/.test(hay));
  if (d === 'b.sc') return c.streams.includes('bsc') || /\bb\.?sc\b/.test(hay);
  if (d === 'm.sc') return /\bm\.?sc\b/.test(hay);
  if (d === 'integrated m.sc') return /integrated\s+m\.?sc/.test(hay);
  if (d === 'bs-ms') return /bs-ms/.test(hay);
  if (d === 'b.pharm') return c.streams.includes('pharmacy') || /\bb\.?pharm\b/.test(hay);
  if (d === 'b.sc agriculture') return c.streams.includes('agriculture') || /agricult/.test(hay);
  if (d === 'ba') return /\bb\.?a\b/.test(hay) && !/\bm\.?b\.?a\b/.test(hay);
  if (d === 'b.com') return /\bb\.?com\b/.test(hay);
  if (d === 'b.ed') return /\bb\.?ed\b|teacher education/.test(hay);
  return hay.includes(d);
}

export function collegeMatchesSpec(c: CompactCollegeInfo, spec: string): boolean {
  const hay = collegeHaystack(c);
  const s = spec.toLowerCase();
  if (s === 'cse') return /computer science|\bcse\b/.test(hay);
  if (s === 'ece') return /electronics|\bece\b|telecomm/.test(hay);
  if (s === 'eee') return /electrical|\beee\b/.test(hay);
  if (s === 'it') return /information technology|\bit\b/.test(hay);
  return hay.includes(s);
}

export function sortExamsForFilter(
  exams: string[],
  stream: string | null,
  degree: string | null,
): string[] {
  const list = [...exams];
  const d = (degree || '').toLowerCase();
  const inferredStream = stream || (d ? DEGREE_TO_STREAM[d] || null : null);

  let priorityTokens: string[] = [];
  if (d === 'mbbs' || d === 'md/ms' || d === 'dm/mch' || d === 'bds' || inferredStream === 'Medical') {
    priorityTokens = ['neet', 'ini-cet', 'ojee', 'mcc'];
  } else if (d === 'b.sc nursing') {
    priorityTokens = ['neet', 'aiims', 'sams', 'ojee'];
  } else if (d === 'b.tech' || d === 'm.tech' || inferredStream === 'Engineering') {
    priorityTokens = ['jee', 'ojee', 'gate', 'kiitee', 'saat'];
  } else if (d === 'mba' || d === 'pgdm' || d === 'bba' || inferredStream === 'Management') {
    priorityTokens = ['cat', 'xat', 'cmat', 'xgmt', 'mat', 'ojee', 'kiitee', 'saat'];
  } else if (d === 'mca' || d === 'bca' || inferredStream === 'Computer Applications') {
    priorityTokens = ['ojee', 'nimcet', 'cuet', 'kiitee', 'saat', 'sams'];
  } else if (inferredStream && STREAM_TAXONOMY[inferredStream]) {
    priorityTokens = STREAM_TAXONOMY[inferredStream].exams.map((e) => e.toLowerCase());
  }

  if (priorityTokens.length === 0) return list;

  return list.sort((a, b) => {
    const al = a.toLowerCase();
    const bl = b.toLowerCase();
    const ai = priorityTokens.findIndex((tok) => al.includes(tok));
    const bi = priorityTokens.findIndex((tok) => bl.includes(tok));
    const aRank = ai === -1 ? 999 : ai;
    const bRank = bi === -1 ? 999 : bi;
    return aRank - bRank;
  });
}

export function collegeMatchesExam(c: CompactCollegeInfo, exam: string): boolean {
  const joined = c.exams.join(' | ').toUpperCase();
  const target = exam.toUpperCase();
  if (target === 'JEE MAIN') return /JEE\s*MAIN|JEE/.test(joined);
  if (target === 'JEE ADVANCED') return /JEE\s*ADV/.test(joined);
  if (target === 'NEET UG' || target === 'NEET') return /NEET[\s-]*UG|NEET/.test(joined);
  if (target === 'SAMS') return /SAMS/.test(joined);
  return joined.includes(target);
}

export function filterCollegesByState(
  colleges: CompactCollegeInfo[],
  f: FilterState,
  shortlistedSlugs: string[] = [],
  skipField?: keyof FilterState,
): CompactCollegeInfo[] {
  const q = f.search.trim().toLowerCase();
  return colleges.filter((c) => {
    if (f.savedOnly && skipField !== 'savedOnly' && !shortlistedSlugs.includes(c.slug)) return false;
    if (f.state && skipField !== 'state') {
      const colState = (c as CompactCollegeInfo & { stateName?: string }).stateName || 'Odisha';
      if (colState.toLowerCase() !== f.state.toLowerCase()) return false;
    }
    if (f.stream && skipField !== 'stream' && !collegeMatchesStream(c, f.stream)) return false;
    if (f.degree && skipField !== 'degree' && !collegeMatchesDegree(c, f.degree)) return false;
    if (f.specialization && skipField !== 'specialization' && !collegeMatchesSpec(c, f.specialization)) {
      return false;
    }
    if (f.city && skipField !== 'city' && c.cityName.toLowerCase() !== f.city.toLowerCase()) return false;
    if (f.ownership && skipField !== 'ownership') {
      const isGovt = c.ownership === 'Government' || c.ownership === 'Government-Aided';
      if (f.ownership === 'Government' && !isGovt) return false;
      if (f.ownership === 'Private' && c.ownership !== 'Private') return false;
    }
    if (f.exam && skipField !== 'exam' && !collegeMatchesExam(c, f.exam)) return false;
    if (q) {
      const hay = `${c.name} ${c.shortName} ${c.cityName} ${c.district} ${collegeHaystack(c)} ${c.exams.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/**
 * Cascading Stream -> Degree -> Specialization -> Exam transition handler.
 */
export function handleStreamChange(nextStream: string | null, prev: FilterState): FilterState {
  if (!nextStream) {
    return {
      ...prev,
      stream: null,
      degree: null,
      specialization: null,
    };
  }
  const def = STREAM_TAXONOMY[nextStream];
  const validDegrees = def?.degrees ?? [];
  const validSpecs = def?.specializations ?? [];
  const validExams = def?.exams ?? [];

  const keepDegree = prev.degree && validDegrees.includes(prev.degree) ? prev.degree : null;
  const keepSpec = prev.specialization && validSpecs.includes(prev.specialization) ? prev.specialization : null;
  const keepExam =
    prev.exam && (validExams.length === 0 || validExams.some((e) => e.toLowerCase() === prev.exam?.toLowerCase()))
      ? prev.exam
      : null;

  return {
    ...prev,
    stream: nextStream,
    degree: keepDegree,
    specialization: keepSpec,
    exam: keepExam,
  };
}

/**
 * Cascading Degree selector: automatically infers and activates parent Stream.
 */
export function handleDegreeChange(nextDegree: string | null, prev: FilterState): FilterState {
  if (!nextDegree) {
    return { ...prev, degree: null };
  }
  const inferredStream = DEGREE_TO_STREAM[nextDegree.toLowerCase()] ?? prev.stream;
  const def = inferredStream ? STREAM_TAXONOMY[inferredStream] : undefined;
  const keepSpec =
    prev.specialization && def?.specializations.includes(prev.specialization) ? prev.specialization : null;

  return {
    ...prev,
    stream: inferredStream ?? null,
    degree: nextDegree,
    specialization: keepSpec,
  };
}

/**
 * Maps canonical SEO routes to pre-hydrated FilterState presets for <CollegeDirectory />.
 */
export function getPresetForSlug(slug: string, lockCity?: string): Partial<FilterState> {
  const s = slug.toLowerCase();
  const base: Partial<FilterState> = {
    state: s === 'colleges' ? null : 'Odisha',
    ...(lockCity ? { city: lockCity } : {}),
  };

  if (s === 'engineering' || s === 'engineering-colleges-odisha' || s.startsWith('engineering-colleges-')) {
    return { ...base, stream: 'Engineering' };
  }
  if (s === 'btech' || s === 'btech-colleges-odisha' || s === 'btech-colleges-bhubaneswar' || s === 'btech-colleges-odisha-low-fees' || s === 'ojee-engineering-colleges-odisha' || s === 'top-cse-colleges-in-bhubaneswar') {
    return {
      ...base,
      stream: 'Engineering',
      degree: 'B.Tech',
      ...(s.includes('low-fees') ? { sortBy: 'lowest_fee' } : {}),
      ...(s.startsWith('ojee-') ? { exam: 'OJEE' } : {}),
    };
  }
  if (s === 'private-engineering-colleges-odisha') {
    return { ...base, stream: 'Engineering', ownership: 'Private' };
  }
  if (s === 'government-engineering-colleges-odisha') {
    return { ...base, stream: 'Engineering', ownership: 'Government' };
  }
  if (s === 'mtech' || s === 'top-mtech-colleges-in-odisha') {
    return { ...base, stream: 'Engineering', degree: 'M.Tech' };
  }
  if (s === 'polytechnic' || s === 'polytechnic-colleges-in-odisha' || s === 'top-diploma-colleges-in-odisha' || s === 'top-diploma-colleges-in-bhubaneswar') {
    return { ...base, stream: 'Engineering', degree: 'Polytechnic / Diploma' };
  }
  if (s === 'barch-colleges-in-odisha') {
    return { ...base, stream: 'Engineering', degree: 'B.Arch' };
  }
  if (s === 'management') {
    return { ...base, stream: 'Management' };
  }
  if (s === 'mba' || s === 'mba-colleges-odisha' || s === 'mba-colleges-bhubaneswar' || s === 'mba-colleges-odisha-low-fees' || s === 'ojee-mba-colleges-odisha') {
    return {
      ...base,
      stream: 'Management',
      degree: 'MBA',
      ...(s.includes('low-fees') ? { sortBy: 'lowest_fee' } : {}),
      ...(s.startsWith('ojee-') ? { exam: 'OJEE' } : {}),
    };
  }
  if (s === 'bba' || s === 'top-bba-colleges-in-odisha') {
    return { ...base, stream: 'Management', degree: 'BBA' };
  }
  if (s === 'mha') {
    return { ...base, stream: 'Management', degree: 'MHA' };
  }
  if (s === 'medical' || s === 'medical-colleges-odisha' || s === 'odisha-mbbs-seat-matrix') {
    return {
      ...base,
      stream: 'Medical',
      degree: 'MBBS',
      ...(s === 'odisha-mbbs-seat-matrix' ? { exam: 'NEET UG' } : {}),
    };
  }
  if (s === 'government-medical-colleges-odisha') {
    return { ...base, stream: 'Medical', degree: 'MBBS', ownership: 'Government' };
  }
  if (s === 'private-medical-colleges-odisha') {
    return { ...base, stream: 'Medical', degree: 'MBBS', ownership: 'Private' };
  }
  if (s === 'bsc-nursing-colleges-in-odisha') {
    return { ...base, stream: 'Medical', degree: 'B.Sc Nursing' };
  }
  if (s === 'dental-colleges-in-odisha') {
    return { ...base };
  }
  if (s === 'bca' || s === 'bca-colleges-odisha' || s === 'bca-colleges-bhubaneswar') {
    return { ...base, stream: 'Computer Applications', degree: 'BCA' };
  }
  if (s === 'mca' || s === 'mca-colleges-odisha' || s === 'mca-colleges-bhubaneswar') {
    return { ...base, stream: 'Computer Applications', degree: 'MCA' };
  }
  if (s === 'science') {
    return { ...base, stream: 'Science' };
  }
  if (s === 'bsc' || s === 'bsc-colleges-odisha') {
    return { ...base, stream: 'Science', degree: 'B.Sc' };
  }
  if (s === 'msc') {
    return { ...base, stream: 'Science', degree: 'M.Sc' };
  }
  if (s === 'law-colleges-in-odisha') {
    return { ...base, stream: 'Law' };
  }
  if (s === 'bpharm-colleges-in-odisha') {
    return { ...base, stream: 'Pharmacy', degree: 'B.Pharm' };
  }
  if (s === 'agriculture-colleges-in-odisha') {
    return { ...base, stream: 'Arts, Commerce & Agriculture', degree: 'B.Sc Agriculture' };
  }
  if (s === 'top-ba-colleges-in-odisha' || s === 'top-bcom-colleges-in-odisha' || s === 'bed-colleges-in-odisha') {
    return { ...base };
  }
  if (s === 'government-degree-colleges-odisha') {
    return { ...base, ownership: 'Government' };
  }
  if (s === 'top-government-universities-in-odisha') {
    return { ...base, ownership: 'Government' };
  }
  if (s === 'top-private-universities-in-odisha') {
    return { ...base, ownership: 'Private' };
  }
  if (s === 'private-colleges-odisha') {
    return { ...base, ownership: 'Private' };
  }
  if (s === 'government-colleges-odisha') {
    return { ...base, ownership: 'Government' };
  }
  return base;
}

export function buildDynamicDirectoryHeading(
  f: FilterState,
  year: number,
  fallbackTitle?: string,
): { h1: string; subtitle: string } {
  const geo = f.city || f.state || 'India';
  const subject = f.degree
    ? f.degree
    : f.stream
      ? f.stream
      : '';
  const ownershipPrefix = f.ownership === 'Government' ? 'Government ' : f.ownership === 'Private' ? 'Private ' : '';

  if (
    fallbackTitle &&
    !f.specialization &&
    !f.exam &&
    !f.search.trim()
  ) {
    // Only keep fallback SSR H1 when filters match the initial page state
  }

  const h1Subject = subject ? `${ownershipPrefix}${subject} Colleges` : `${ownershipPrefix}Colleges`;
  const specSuffix = f.specialization ? ` (${f.specialization})` : '';
  const h1 = `Top ${h1Subject}${specSuffix} in ${geo} ${year}: Fees, Rankings & Admission`;

  const streamDesc = f.stream ? STREAM_TAXONOMY[f.stream]?.description : null;
  const subtitle = streamDesc
    ? `Compare verified ${streamDesc} in ${geo} by NIRF standing, total fees, entrance exams, and placements.`
    : `Discover verified government and private colleges in ${geo} with transparent fees, rankings, entrance exams, and course details.`;

  return { h1, subtitle };
}
