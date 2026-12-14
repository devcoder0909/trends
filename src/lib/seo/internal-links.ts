import type { CategoryRecord, CityRecord, CollegeRecord, CourseRecord, StateRecord } from '../data/types';

export interface InternalLink {
  label: string;
  href: string;
  meta?: string;
}

export function getStateDirectoryLinks(
  state: StateRecord,
  cities: CityRecord[],
  categories: CategoryRecord[],
  colleges: CollegeRecord[],
): { cityLinks: InternalLink[]; categoryLinks: InternalLink[] } {
  const stateColleges = colleges.filter((c) => c.state === state.slug);

  const cityLinks = cities
    .filter((city) => city.stateSlug === state.slug && stateColleges.some((c) => c.city === city.slug))
    .map((city) => {
      const count = stateColleges.filter((c) => c.city === city.slug).length;
      return {
        label: `Colleges in ${city.name}`,
        href: `/colleges/${state.slug}/${city.slug}/`,
        meta: `${count} verified`,
      };
    });

  const categoryLinks: InternalLink[] = [];
  for (const cat of categories) {
    if (cat.routePattern === 'directory-filter') continue;
    const count = stateColleges.filter((c) => c.categorySlugs.includes(cat.slug)).length;
    if (count > 0) {
      categoryLinks.push({
        label: `${cat.name} in ${state.name}`,
        href: `/${cat.slug}-colleges/${state.slug}/`,
        meta: `${count} verified`,
      });
    }
    if (cat.routePattern === 'state-and-city') {
      for (const citySlug of cat.enabledCitySlugs) {
        const city = cities.find((ct) => ct.slug === citySlug);
        const cityCount = stateColleges.filter(
          (c) => c.city === citySlug && c.categorySlugs.includes(cat.slug),
        ).length;
        if (city && cityCount > 0) {
          categoryLinks.push({
            label: `${cat.name} in ${city.name}`,
            href: `/${cat.slug}-colleges/${city.slug}/`,
            meta: `${cityCount} verified`,
          });
        }
      }
    }
  }

  // Add curated high-intent Odisha discovery hubs
  categoryLinks.push(
    { label: `Universities in ${state.name}`, href: `/universities/${state.slug}/`, meta: 'State, Deemed & Private' },
    { label: `Government Colleges in ${state.name}`, href: `/government-colleges/${state.slug}/`, meta: 'Public & Autonomous' },
    { label: `NIRF Ranked Colleges in ${state.name}`, href: `/colleges/${state.slug}/nirf-ranked/`, meta: 'Official NIRF' },
    { label: `Autonomous Colleges in ${state.name}`, href: `/colleges/${state.slug}/autonomous/`, meta: 'SAMS +3' },
    { label: `OJEE Engineering Colleges (${state.name})`, href: `/engineering-colleges/${state.slug}/ojee/`, meta: 'Counseling' },
    { label: `BTech Lateral Entry (${state.name})`, href: `/btech-colleges/${state.slug}/lateral-entry/`, meta: 'OJEE LE-Tech' },
    { label: `MBA Colleges Accepting OJEE`, href: `/mba-colleges/${state.slug}/ojee/`, meta: 'State MBA' },
  );

  return { cityLinks, categoryLinks };
}

export function getCollegeInternalLinks(
  college: CollegeRecord,
  allColleges: CollegeRecord[],
  categories: CategoryRecord[],
  courses: CourseRecord[],
): {
  directoryLinks: InternalLink[];
  courseLinks: InternalLink[];
  relatedColleges: CollegeRecord[];
} {
  const directoryLinks: InternalLink[] = [
    {
      label: `All verified colleges in ${college.cityName}`,
      href: `/colleges/${college.state}/${college.city}/`,
    },
    {
      label: `All verified colleges in ${college.stateName}`,
      href: `/colleges/${college.state}/`,
    },
  ];

  for (const catSlug of college.categorySlugs) {
    const cat = categories.find((c) => c.slug === catSlug);
    if (!cat || cat.routePattern === 'directory-filter') continue;
    directoryLinks.push({
      label: `${cat.name} in ${college.stateName}`,
      href: `/${cat.slug}-colleges/${college.state}/`,
    });
    if (cat.routePattern === 'state-and-city' && cat.enabledCitySlugs.includes(college.city)) {
      directoryLinks.push({
        label: `${cat.name} in ${college.cityName}`,
        href: `/${cat.slug}-colleges/${college.city}/`,
      });
    }
  }

  const courseLinks = college.courses
    .map((offering) => {
      const course = courses.find((c) => c.slug === offering.courseSlug);
      if (!course) return null;
      return {
        label: course.name,
        href: `/courses/${course.slug}/`,
        meta: `${offering.durationYears ?? course.typicalDurationYears} yrs`,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedColleges = allColleges
    .filter((other) => other.slug !== college.slug)
    .map((other) => {
      let score = 0;
      if (other.city === college.city) score += 3;
      const sharedCats = other.categorySlugs.filter((c) => college.categorySlugs.includes(c)).length;
      score += sharedCats * 2;
      if (other.ownership === college.ownership) score += 1;
      return { college: other, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.college.name.localeCompare(b.college.name))
    .slice(0, 4)
    .map((entry) => entry.college);

  return { directoryLinks, courseLinks, relatedColleges };
}
