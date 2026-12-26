import { ALL_OUTLINE_GROUPS, outlinePath } from './outlines';
import { DEFAULT_SCHOOL } from './schools/defaultSchool';
import { LESSON_PLACEHOLDER_META } from './placeholders';

const PREFIX = '/specializovana/';

export type SpecializovanaDynamicEntry =
  | {
      kind: 'outline';
      route: string;
      slug: string[];
      title: string;
      chapterId: string;
      itemSlug: string;
      parent?: { title: string; path: string };
    }
  | {
      kind: 'placeholder';
      route: string;
      slug: string[];
      title: string;
      props: {
        title: string;
        subtitle: string;
        hardware: string;
        subjectTitle: string;
        subjectPath: string;
        chapterTitle: string;
        chapterPath: string;
      };
    };

let cachedEntries: SpecializovanaDynamicEntry[] | null = null;
let cachedMap: Map<string, SpecializovanaDynamicEntry> | null = null;

function buildEntries(): SpecializovanaDynamicEntry[] {
  const entries: SpecializovanaDynamicEntry[] = [];
  const seen = new Set<string>();

  // 1. Přehledové osnovy (ChapterOutlinePage) z OSS 1, OSS 2 a OSS 3
  for (const group of ALL_OUTLINE_GROUPS) {
    for (const item of group.items) {
      if (item.implemented) continue;
      const route = group.directParent ? group.chapterPath : outlinePath(group, item);
      if (!route.startsWith(PREFIX) || seen.has(route)) continue;
      seen.add(route);

      entries.push({
        kind: 'outline',
        route,
        slug: route.slice(PREFIX.length).split('/'),
        title: item.title,
        chapterId: group.chapterId,
        itemSlug: item.slug,
        parent: group.directParent,
      });
    }
  }

  // 2. Připravené lekce (LessonPlaceholderShell) — např. Robotika 1 a Robotika 2
  for (const division of DEFAULT_SCHOOL.divisions) {
    for (const grade of division.grades) {
      for (const subject of grade.subjects) {
        for (const chapter of subject.chapters) {
          if (chapter.hidden || chapter.unavailable) continue;
          for (const sub of chapter.subchapters || []) {
            if (sub.hidden || sub.unavailable || !sub.inPreparation) continue;
            const meta = LESSON_PLACEHOLDER_META[sub.route];
            if (!meta || !sub.route.startsWith(PREFIX) || seen.has(sub.route)) continue;
            seen.add(sub.route);

            entries.push({
              kind: 'placeholder',
              route: sub.route,
              slug: sub.route.slice(PREFIX.length).split('/'),
              title: sub.title,
              props: {
                title: sub.title,
                subtitle: meta.subtitle ?? sub.description,
                hardware: meta.hardware,
                subjectTitle: subject.title,
                subjectPath: subject.route,
                chapterTitle: chapter.title,
                chapterPath: chapter.route,
              },
            });
          }
        }
      }
    }
  }

  return entries;
}

/** Všechny dynamicky generované přehledové a placeholder routy pod /specializovana/. */
export function getDynamicSpecializovanaEntries(): SpecializovanaDynamicEntry[] {
  if (!cachedEntries) {
    cachedEntries = buildEntries();
  }
  return cachedEntries;
}

/** Mapa normální routy ("/specializovana/...") -> záznam pro render / CI kontrolu integrity. */
export function getDynamicSpecializovanaRouteMap(): Map<string, SpecializovanaDynamicEntry> {
  if (!cachedMap) {
    cachedMap = new Map(getDynamicSpecializovanaEntries().map((entry) => [entry.route, entry]));
  }
  return cachedMap;
}

/** Seznam parametrů pro Next.js generateStaticParams() v app/specializovana/[...slug]/page.tsx. */
export function getDynamicSpecializovanaParams(): Array<{ slug: string[] }> {
  return getDynamicSpecializovanaEntries().map((entry) => ({ slug: entry.slug }));
}

/** Vyhledá záznam podle segmentů URL z dynamické routy [...slug]. */
export function resolveSpecializovanaDynamicRoute(slug: string[]): SpecializovanaDynamicEntry | undefined {
  if (!slug || slug.length === 0) return undefined;
  return getDynamicSpecializovanaRouteMap().get(`${PREFIX}${slug.join('/')}`);
}
