import fs from 'node:fs/promises';
import path from 'node:path';

const ALLOWED_STATUSES = new Set(['draft', 'needs_review', 'verified', 'published']);
const ALLOWED_OWNERSHIP = new Set(['Government', 'Government-Aided', 'Private']);
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function isValidIsoDate(str) {
  return typeof str === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(str) && !Number.isNaN(Date.parse(str));
}

function isValidHttpUrl(str) {
  if (typeof str !== 'string') return false;
  try {
    const u = new URL(str);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function daysOld(isoDate, now = new Date()) {
  if (!isValidIsoDate(isoDate)) return null;
  return Math.floor((now.getTime() - Date.parse(isoDate)) / MS_PER_DAY);
}

async function readJsonDir(dirPath) {
  const abs = path.resolve(dirPath);
  const files = (await fs.readdir(abs)).filter((f) => f.endsWith('.json'));
  const items = [];
  for (const file of files) {
    const raw = await fs.readFile(path.join(abs, file), 'utf8');
    items.push({ file, data: JSON.parse(raw) });
  }
  return items;
}

export async function validateAll() {
  const errors = [];
  const warnings = [];

  const states = await readJsonDir('data/states');
  const cities = await readJsonDir('data/cities');
  const categories = await readJsonDir('data/categories');
  const courses = await readJsonDir('data/courses');
  const colleges = await readJsonDir('data/colleges');

  const stateSlugs = new Set(states.map((s) => s.data.slug));
  const citySlugs = new Set(cities.map((c) => c.data.slug));
  const categorySlugs = new Set(categories.map((c) => c.data.slug));
  const courseSlugs = new Set(courses.map((c) => c.data.slug));

  const seenIds = new Map();
  const seenSlugs = new Map();
  const seenDomains = new Map();
  const seenNameCity = new Map();
  const seenAishe = new Map();

  for (const { file, data } of colleges) {
    const prefix = `data/colleges/${file}`;

    if (!data.id || !data.slug || !data.name) {
      errors.push(`${prefix}: missing id, slug, or name.`);
    }

    if (seenIds.has(data.id)) {
      errors.push(`${prefix}: duplicate id "${data.id}" (already in ${seenIds.get(data.id)}).`);
    } else if (data.id) {
      seenIds.set(data.id, file);
    }

    if (seenSlugs.has(data.slug)) {
      errors.push(`${prefix}: duplicate slug "${data.slug}" (already in ${seenSlugs.get(data.slug)}).`);
    } else if (data.slug) {
      seenSlugs.set(data.slug, file);
    }

    if (data.aisheCode) {
      const code = String(data.aisheCode).toUpperCase();
      if (seenAishe.has(code)) {
        errors.push(`${prefix}: duplicate aisheCode "${code}" (already in ${seenAishe.get(code)}).`);
      } else {
        seenAishe.set(code, file);
      }
    }

    const nameCityKey = `${String(data.name || '').trim().toLowerCase()}::${String(data.city || '').toLowerCase()}`;
    if (seenNameCity.has(nameCityKey)) {
      errors.push(`${prefix}: duplicate institution name+city "${nameCityKey}" (already in ${seenNameCity.get(nameCityKey)}).`);
    } else {
      seenNameCity.set(nameCityKey, file);
    }

    if (data.officialWebsite) {
      if (!isValidHttpUrl(data.officialWebsite)) {
        errors.push(`${prefix}: invalid officialWebsite "${data.officialWebsite}".`);
      } else {
        const host = new URL(data.officialWebsite).hostname.replace(/^www\./, '').toLowerCase();
        if (seenDomains.has(host)) {
          warnings.push(`${prefix}: shares officialWebsite host "${host}" with ${seenDomains.get(host)}.`);
        } else {
          seenDomains.set(host, file);
        }
      }
    } else if (!data.officialWebsiteUnavailableReason && data.published) {
      errors.push(`${prefix}: published record missing officialWebsite and officialWebsiteUnavailableReason.`);
    }

    if (!ALLOWED_STATUSES.has(data.dataStatus)) {
      errors.push(`${prefix}: invalid dataStatus "${data.dataStatus}".`);
    }
    if (!ALLOWED_OWNERSHIP.has(data.ownership)) {
      errors.push(`${prefix}: invalid ownership "${data.ownership}".`);
    }
    if (!stateSlugs.has(data.state)) {
      errors.push(`${prefix}: unknown state "${data.state}".`);
    }
    if (!citySlugs.has(data.city)) {
      errors.push(`${prefix}: unknown city "${data.city}".`);
    }

    for (const cat of data.categorySlugs || []) {
      if (!categorySlugs.has(cat)) {
        errors.push(`${prefix}: unknown categorySlug "${cat}".`);
      }
    }

    for (const course of data.courses || []) {
      if (!courseSlugs.has(course.courseSlug)) {
        errors.push(`${prefix}: unknown courseSlug "${course.courseSlug}".`);
      }
      for (const cat of course.categorySlugs || []) {
        if (!categorySlugs.has(cat)) {
          errors.push(`${prefix}: course "${course.courseName}" has unknown categorySlug "${cat}".`);
        }
      }
    }

    if (!isValidIsoDate(data.lastVerified)) {
      errors.push(`${prefix}: invalid lastVerified "${data.lastVerified}".`);
    } else {
      const age = daysOld(data.lastVerified);
      if (age !== null && age > 365) {
        warnings.push(`${prefix}: lastVerified is ${age} days old (>365d).`);
      }
    }

    if (!isValidIsoDate(data.lastSubstantiveUpdate)) {
      errors.push(`${prefix}: invalid lastSubstantiveUpdate "${data.lastSubstantiveUpdate}".`);
    }

    // Strict publication & indexing gate
    if (data.published || data.indexable) {
      if (data.dataStatus !== 'published') {
        errors.push(`${prefix}: published/indexable is true while dataStatus is "${data.dataStatus}".`);
      }
      if (!Array.isArray(data.sourceRecords) || data.sourceRecords.length === 0) {
        errors.push(`${prefix}: published record has no sourceRecords.`);
      }
      if (!data.description || data.description.trim().length < 120) {
        errors.push(`${prefix}: published record description must be >= 120 chars.`);
      }
      if (!Array.isArray(data.courses) || data.courses.length === 0) {
        errors.push(`${prefix}: published record must have at least one course.`);
      }
      if (data.placements?.medianSalaryInr?.value === 0 && !data.placements?.medianSalaryInr?.verifiedAt) {
        errors.push(`${prefix}: placements.medianSalaryInr is 0 without verification.`);
      }
      if (data.fees?.tuitionRangeAnnual?.value?.min === 0 && !data.fees?.tuitionRangeAnnual?.verifiedAt) {
        errors.push(`${prefix}: fees.tuitionRangeAnnual.min is 0 without verification.`);
      }
    }

    for (const src of data.sourceRecords || []) {
      if (!isValidHttpUrl(src.sourceUrl)) {
        errors.push(`${prefix}: invalid sourceRecord URL "${src.sourceUrl}".`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    counts: {
      states: states.length,
      cities: cities.length,
      categories: categories.length,
      courses: courses.length,
      colleges: colleges.length,
      publishedColleges: colleges.filter((c) => c.data.published && c.data.indexable).length,
    },
    errors,
    warnings,
  };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('validate-all.mjs')) {
  const result = await validateAll();
  console.log(
    `Validated ${result.counts.colleges} colleges (${result.counts.publishedColleges} published/indexable), ${result.counts.cities} cities, ${result.counts.categories} categories, ${result.counts.courses} courses.`,
  );
  if (result.warnings.length > 0) {
    console.warn('Warnings:');
    for (const w of result.warnings) console.warn(`  - ${w}`);
  }
  if (!result.ok) {
    console.error('Validation errors:');
    for (const e of result.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('Data validation passed with 0 errors.');
}
