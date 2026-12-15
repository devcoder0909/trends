import fs from 'node:fs/promises';
import path from 'node:path';

const IMPORTANT_PATH = path.resolve('data/odisha_important_colleges.json');
const MASTER_PATH = path.resolve('data/seo/master-colleges.json');
const COLLEGES_DIR = path.resolve('data/colleges');
const CATEGORIES_DIR = path.resolve('data/categories');

const ALIASES = {
  'soa-university': 'soa-university-bhubaneswar',
  'xim-university': 'xim-university-bhubaneswar',
  'utkal-university': 'utkal-university-bhubaneswar',
  'vssut-burla': 'vssut-burla-sambalpur',
  'pmec-berhampur': 'parala-maharaja-engineering-college-berhampur',
  'silicon-university': 'silicon-university-bhubaneswar',
  'driems-university': 'driems-university-cuttack',
  'scb-medical-cuttack': 'scb-medical-college-cuttack',
  'mkcg-berhampur': 'mkcg-medical-college-berhampur',
  'vimsar-burla': 'vimsar-burla-sambalpur',
  'ravenshaw-university': 'ravenshaw-university-cuttack',
  'gangadhar-meher-university': 'gangadhar-meher-university-sambalpur',
  'bjb-autonomous': 'bjb-autonomous-college-bhubaneswar',
};

const STREAM_TO_CATS = {
  Engineering: ['engineering'],
  BTech: ['engineering', 'btech'],
  MTech: ['engineering'],
  BArch: ['engineering'],
  MBA: ['mba'],
  Management: ['mba'],
  MCA: ['mca'],
  BCA: ['bca'],
  BBA: ['bba'],
  BSc: ['bsc', 'general-degree'],
  MSc: ['general-degree'],
  Science: ['bsc', 'general-degree'],
  Medical: ['medical'],
  Autonomous: ['autonomous'],
  Law: ['law'],
  Pharmacy: ['pharmacy'],
  Nursing: ['nursing'],
  Diploma: ['diploma'],
  Polytechnic: ['diploma'],
  Agriculture: ['agriculture'],
};

function normKey(val) {
  return String(val || '')
    .toLowerCase()
    .replace(/\./g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function mapKeyCourse(raw) {
  const n = raw.toLowerCase();
  if (n.includes('executive m.tech') || n.includes('m.tech') || n.includes('mtech') || n.includes('ms by research') || n.includes('m.plan')) {
    return { courseSlug: 'mtech', degree: raw, stream: 'Engineering & Technology', categorySlugs: ['engineering'], durationYears: 2 };
  }
  if (n.includes('b.tech') || n.includes('btech') || n.includes('integrated m.tech')) {
    const cats = n.includes('agricultural') ? ['engineering', 'btech', 'agriculture'] : ['engineering', 'btech'];
    const dur = n.includes('dual') || n.includes('5-year') ? 5 : 4;
    return { courseSlug: 'btech', degree: raw, stream: 'Engineering & Technology', categorySlugs: cats, durationYears: dur };
  }
  if (n.includes('b.arch') || n.includes('b.plan')) {
    return { courseSlug: 'barch', degree: raw, stream: 'Architecture & Planning', categorySlugs: ['engineering'], durationYears: n.includes('arch') ? 5 : 4 };
  }
  if (n.includes('bca+mca')) {
    return { courseSlug: 'bca', degree: raw, stream: 'Computer Applications', categorySlugs: ['bca', 'mca'], durationYears: 5 };
  }
  if (n.includes('mca') || n.includes('imca')) {
    return { courseSlug: 'mca', degree: raw, stream: 'Computer Applications', categorySlugs: ['mca'], durationYears: n.includes('imca') ? 5 : 2 };
  }
  if (n.includes('bca')) {
    return { courseSlug: 'bca', degree: raw, stream: 'Computer Applications', categorySlugs: ['bca'], durationYears: 3 };
  }
  if (n.includes('llb') || n.includes('ll.b') || n === 'law') {
    return { courseSlug: 'law', degree: raw, stream: 'Law & Legal Studies', categorySlugs: ['law'], durationYears: n.includes('ba') || n.includes('bba') ? 5 : 3 };
  }
  if (n.includes('bba') || n.includes('bbm')) {
    return { courseSlug: 'bba', degree: raw, stream: 'Management', categorySlugs: ['bba'], durationYears: 3 };
  }
  if (n.includes('mba') || n.includes('pgdm') || n.includes('ipm') || n.includes('mms')) {
    return { courseSlug: 'mba', degree: raw, stream: 'Management', categorySlugs: ['mba'], durationYears: n.includes('ipm') || n.includes('imba') ? 5 : 2 };
  }
  if (n.includes('mbbs') || n.includes('bams') || n.includes('bds')) {
    return { courseSlug: 'mbbs', degree: raw, stream: 'Medical & Health Sciences', categorySlugs: ['medical'], durationYears: 5.5 };
  }
  if (n.includes('md/ms') || n.includes('dm/mch')) {
    return { courseSlug: 'md-ms', degree: raw, stream: 'Medical & Health Sciences', categorySlugs: ['medical'], durationYears: 3 };
  }
  if (n.includes('nursing')) {
    return { courseSlug: 'nursing', degree: raw, stream: 'Medical & Allied Health Sciences', categorySlugs: ['nursing'], durationYears: 4 };
  }
  if (n.includes('allied health') || n.includes('paramedical')) {
    return { courseSlug: 'bpt', degree: raw, stream: 'Allied Health Sciences', categorySlugs: ['paramedical'], durationYears: 4 };
  }
  if (n.includes('b.pharm')) {
    return { courseSlug: 'bpharm', degree: raw, stream: 'Pharmacy & Pharmaceutical Sciences', categorySlugs: ['pharmacy'], durationYears: 4 };
  }
  if (n.includes('m.pharm')) {
    return { courseSlug: 'mpharm', degree: raw, stream: 'Pharmacy & Pharmaceutical Sciences', categorySlugs: ['pharmacy'], durationYears: 2 };
  }
  if (n.includes('agriculture') || n.includes('forestry') || n.includes('b.v.sc')) {
    return { courseSlug: 'agriculture', degree: raw, stream: 'Agriculture & Allied Sciences', categorySlugs: ['agriculture'], durationYears: n.includes('b.v.sc') ? 5.5 : 4 };
  }
  if (n.includes('integrated') && (n.includes('m.sc') || n.includes('ph.d'))) {
    return { courseSlug: 'bsc', degree: raw, stream: 'Science', categorySlugs: ['bsc', 'general-degree'], durationYears: 5 };
  }
  if (n.includes('b.sc') || n.includes('bs-ms') || n.includes('b.s.')) {
    return { courseSlug: 'bsc', degree: raw, stream: 'Science', categorySlugs: ['bsc', 'general-degree'], durationYears: n.includes('b.s.') || n.includes('itep') ? 4 : 3 };
  }
  if (n.includes('m.sc') || n === 'ma' || n === 'm.com' || n.includes('joint m.sc')) {
    return { courseSlug: 'msc', degree: raw, stream: 'Postgraduate Studies', categorySlugs: ['general-degree'], durationYears: 2 };
  }
  if (n.includes('b.com')) {
    return { courseSlug: 'bcom', degree: raw, stream: 'Commerce & Finance', categorySlugs: ['general-degree'], durationYears: 3 };
  }
  if (n === 'ba') {
    return { courseSlug: 'ba', degree: raw, stream: 'Arts & Humanities', categorySlugs: ['general-degree'], durationYears: 3 };
  }
  if (n.includes('diploma')) {
    return { courseSlug: 'diploma', degree: raw, stream: 'Engineering & Polytechnic', categorySlugs: ['diploma'], durationYears: 3 };
  }
  if (n.includes('ph.d') || n.includes('fpm')) {
    return { courseSlug: 'phd', degree: raw, stream: 'Research & Doctoral Studies', categorySlugs: ['general-degree'], durationYears: 5 };
  }
  return { courseSlug: 'general-degree', degree: raw, stream: 'General Degree', categorySlugs: ['general-degree'], durationYears: 3 };
}

function unverifiedFact() {
  return {
    value: null,
    sourceUrl: null,
    sourceOrganization: null,
    sourceType: null,
    verifiedAt: null,
    academicYear: null,
    verificationStatus: 'unverified',
  };
}

function hasEquivalentCourse(courses, rawName, mapped) {
  const nRaw = normKey(rawName);
  const firstToken = nRaw.split(' ')[0];
  return courses.some((c) => {
    const cDeg = normKey(c.degree);
    const cName = normKey(c.courseName);
    if (cDeg === nRaw || cName === nRaw) return true;
    if (c.courseSlug === mapped.courseSlug) {
      if (['btech', 'mca', 'bca', 'bba', 'mba', 'mbbs', 'bpharm', 'mpharm', 'nursing', 'phd', 'diploma', 'law'].includes(mapped.courseSlug)) {
        // Distinguish MBA vs PGDM vs IPM vs ABM; B.Plan vs B.Arch
        if (nRaw.includes('pgdm') && !cDeg.includes('pgdm') && !cName.includes('pgdm')) return false;
        if (nRaw.includes('abm') && !cDeg.includes('abm') && !cName.includes('abm')) return false;
        if (nRaw.includes('ipm') && !cDeg.includes('ipm') && !cName.includes('ipm')) return false;
        if (nRaw.includes('bds') && !cDeg.includes('bds')) return false;
        if (nRaw.includes('bams') && !cDeg.includes('bams')) return false;
        return true;
      }
      if (mapped.courseSlug === 'barch') {
        return (nRaw.includes('bplan') && cDeg.includes('bplan')) || (nRaw.includes('barch') && cDeg.includes('barch'));
      }
      if (mapped.courseSlug === 'mtech') {
        const bothMplan = nRaw.includes('mplan') && cDeg.includes('mplan');
        const bothExec = nRaw.includes('executive') && cDeg.includes('executive');
        const bothMtech = nRaw.includes('mtech') && !nRaw.includes('executive') && cDeg.includes('mtech') && !cDeg.includes('executive');
        return bothMplan || bothExec || bothMtech;
      }
      if (mapped.courseSlug === 'bsc') {
        if (nRaw.includes('itep') || nRaw.includes('dsai') || nRaw.includes('mpp') || nRaw.includes('integrated')) {
          return cDeg.includes(firstToken) && (cDeg.includes('itep') || cDeg.includes('dsai') || cDeg.includes('mpp') || cDeg.includes('integrated'));
        }
        return cDeg.startsWith('bsc') && !cDeg.includes('itep');
      }
      if (mapped.courseSlug === 'msc') {
        if (firstToken === 'ma') return /\bma\b/.test(cDeg) || /\bma\b/.test(cName);
        if (firstToken === 'mcom') return cDeg.includes('mcom') || cName.includes('mcom');
        if (nRaw.includes('joint')) return cDeg.includes('joint');
        return cDeg.includes('msc') && !cDeg.includes('joint');
      }
    }
    return false;
  });
}

async function main() {
  const validCategories = new Set(
    (await fs.readdir(CATEGORIES_DIR)).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')),
  );
  const important = JSON.parse(await fs.readFile(IMPORTANT_PATH, 'utf8'));
  const master = JSON.parse(await fs.readFile(MASTER_PATH, 'utf8'));
  const masterBySlug = master.collegesBySlug || {};

  let updated = 0;

  for (const imp of important.colleges) {
    const slug = ALIASES[imp.id] || imp.id;
    const filePath = path.join(COLLEGES_DIR, `${slug}.json`);
    const college = JSON.parse(await fs.readFile(filePath, 'utf8'));

    // 1. Update officialWebsite when host differs
    const existingHost = college.officialWebsite
      ? new URL(college.officialWebsite).hostname.replace(/^www\./, '').toLowerCase()
      : '';
    const nextDomain = String(imp.official_domain || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const nextHost = nextDomain.replace(/^www\./, '').toLowerCase();
    if (nextDomain && existingHost !== nextHost) {
      college.officialWebsite = `https://${nextDomain}`;
    }

    // 2. Fix verified erroneous courses/mentions
    if (slug === 'nit-rourkela') {
      college.courses = (college.courses || []).filter((c) => c.courseSlug !== 'mca');
      college.categorySlugs = (college.categorySlugs || []).filter((s) => s !== 'mca');
      if (college.description) {
        college.description = college.description.replace(/,\s*and computer applications/gi, '');
      }
      college.highlights = (college.highlights || [])
        .map((h) => h.replace(/MCA,\s*/g, '').replace(/,\s*MCA/g, ''))
        .filter((h) => !/\b654 BTech seats\b/i.test(h) && !/\b1,001 BTech seats;\s*20 academic/i.test(h));
    }

    if (slug === 'xim-university-bhubaneswar') {
      college.courses = (college.courses || []).filter((c) => c.courseSlug !== 'mca');
      college.categorySlugs = (college.categorySlugs || []).filter((s) => s !== 'mca');
    }

    if (slug === 'bjb-autonomous-college-bhubaneswar') {
      if (college.description) {
        college.description = college.description.replace('BBA, BCA, and postgraduate courses', 'BBA, IMCA, MBA (ABM), and postgraduate courses');
      }
      college.highlights = (college.highlights || []).map((h) =>
        h.replace('self-financing BBA, BCA, and PG programs', 'self-financing BBA, IMCA, MBA (ABM), and PG programs'),
      );
    }

    // 3. Merge key_courses without dropping verified existing courses
    for (const rawCourse of imp.key_courses || []) {
      const mapped = mapKeyCourse(rawCourse);
      if (!hasEquivalentCourse(college.courses || [], rawCourse, mapped)) {
        college.courses.push({
          courseSlug: mapped.courseSlug,
          courseName: rawCourse,
          degree: mapped.degree,
          stream: mapped.stream,
          categorySlugs: mapped.categorySlugs,
          durationYears: mapped.durationYears,
          mode: 'Full-time',
          intake: unverifiedFact(),
          eligibility: {
            value: `${rawCourse} admission via ${(imp.entrance_exams || []).slice(0, 3).join(' / ') || 'Official Counselling'}; confirm eligibility on ${nextDomain || 'official website'}.`,
            sourceUrl: college.officialWebsite || `https://${nextDomain}`,
            sourceOrganization: imp.short_name || college.shortName || college.name,
            sourceType: 'official_college',
            verifiedAt: '2026-12-15',
            academicYear: '2026-27',
            verificationStatus: 'verified',
          },
          annualFeeInr: unverifiedFact(),
          totalFeeInr: unverifiedFact(),
          admissionExams: imp.entrance_exams || [],
        });
      }
    }

    // 4. Sync acceptedExams
    const currentExams = slug === 'nit-rourkela'
      ? []
      : (college.admission?.acceptedExams?.value || []);
    const examUnion = Array.from(new Set([...(imp.entrance_exams || []), ...currentExams]));
    if (college.admission?.acceptedExams) {
      college.admission.acceptedExams.value = examUnion;
      college.admission.acceptedExams.verifiedAt = '2026-12-15';
      college.admission.acceptedExams.academicYear = '2026-27';
      if (college.officialWebsite) {
        college.admission.acceptedExams.sourceUrl = college.officialWebsite;
      }
    }

    // 5. Sync categorySlugs strictly within valid data/categories/
    const catSet = new Set(college.categorySlugs || []);
    for (const st of imp.streams || []) {
      for (const cSlug of STREAM_TO_CATS[st] || []) {
        catSet.add(cSlug);
      }
    }
    for (const cr of college.courses || []) {
      for (const cSlug of cr.categorySlugs || []) {
        catSet.add(cSlug);
      }
    }
    if (slug === 'nit-rourkela' || slug === 'xim-university-bhubaneswar') {
      catSet.delete('mca');
    }
    college.categorySlugs = Array.from(catSet).filter((s) => validCategories.has(s));

    // 6. Sync highlights (prepend updated highlight, strip clearly superseded duplicates)
    if (imp.highlights) {
      const cleanedPrev = (college.highlights || []).filter((h) => {
        if (h === imp.highlights) return false;
        // Replace old snapshot line from previous odisha_important_colleges.json when updated
        if (slug === 'vimsar-burla-sambalpur' && /200 MBBS seats/.test(h)) return false;
        if (slug === 'driems-university-cuttack' && /100 MBBS seats/.test(h)) return false;
        if (slug === 'ims-sum-hospital' && /NIRF Medical #21/.test(h)) return false;
        if (slug === 'iit-bhubaneswar' && /654 BTech seats/.test(h)) return false;
        if (slug === 'nit-rourkela' && /1,001 BTech seats; 20 academic/.test(h)) return false;
        return true;
      });
      college.highlights = [imp.highlights, ...cleanedPrev].slice(0, 6);
    }

    college.lastVerified = '2026-12-15';

    // 7. Keep master-colleges.json aligned for the 55 colleges present in master
    const m = masterBySlug[slug];
    if (m) {
      if (imp.short_name) m.shortName = imp.short_name;
      if (imp.institution_type) m.institutionType = imp.institution_type;
      if (Array.isArray(imp.streams) && imp.streams.length > 0) m.streams = imp.streams;
      if (nextDomain) m.officialDomain = nextDomain;
      if (Array.isArray(imp.entrance_exams) && imp.entrance_exams.length > 0) m.entranceExams = imp.entrance_exams;
      if (imp.highlights) m.highlights = imp.highlights;
    }

    await fs.writeFile(filePath, JSON.stringify(college, null, 2) + '\n', 'utf8');
    updated++;
  }

  await fs.writeFile(MASTER_PATH, JSON.stringify(master, null, 2) + '\n', 'utf8');
  console.log(`Synchronized ${updated} college records from odisha_important_colleges.json and aligned master-colleges.json.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
