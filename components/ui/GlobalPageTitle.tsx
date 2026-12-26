'use client';

import { useEffect, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { useCurriculum } from '@/components/providers/CurriculumContext';
import { STANDALONE_TOOLS } from '@/registry/tools';
import { STANDALONE_TEXTBOOKS } from '@/registry/textbooks';

const DEFAULT_TITLE = 'IntLab | Výukový portál informatiky';

function normalizeRoute(route: string): string {
  const clean = route.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean || '/';
}

/**
 * Automaticky udržuje <title> dokumentu podle aktuální routy ze Single Source of Truth
 * (aktivní kurikulum + dostupné školy + nástroje + učebnice), s bezpečným fallbackem
 * na <h1> nebo nadřazenou sekci u vnořených pomocných stránek.
 */
export default function GlobalPageTitle() {
  const pathname = usePathname();
  const { school, availableSchools } = useCurriculum();

  const routeTitles = useMemo(() => {
    const map = new Map<string, string>();
    const setIfMissing = (route: string | undefined, title: string | undefined) => {
      if (!route || !title) return;
      const key = normalizeRoute(route);
      if (!map.has(key)) {
        map.set(key, title.trim());
      }
    };

    const orderedSchools = [
      school,
      ...availableSchools.filter((s) => s.id !== school.id),
    ];

    for (const s of orderedSchools) {
      for (const div of s.divisions) {
        setIfMissing(div.route, div.title);
        for (const grade of div.grades) {
          for (const subj of grade.subjects) {
            setIfMissing(subj.route, subj.title);
            setIfMissing(
              `${normalizeRoute(subj.route)}/tematicky-plan`,
              `Tematický plán – ${subj.title}`
            );
            for (const ch of subj.chapters) {
              setIfMissing(ch.route, ch.title);
              for (const sub of ch.subchapters || []) {
                setIfMissing(sub.route, sub.title);
              }
              for (const game of ch.practiceGames || []) {
                setIfMissing(game.route, game.title);
              }
            }
          }
        }
      }
    }

    for (const tool of STANDALONE_TOOLS) {
      setIfMissing(tool.route, tool.title);
    }

    for (const book of STANDALONE_TEXTBOOKS) {
      setIfMissing(`/ucebnice/${book.id}`, book.title);
      setIfMissing(book.href, book.title);
    }

    return map;
  }, [school, availableSchools]);

  useEffect(() => {
    const normalized = normalizeRoute(pathname || '/');
    if (normalized === '/') {
      document.title = DEFAULT_TITLE;
      return;
    }

    let pageTitle = routeTitles.get(normalized);

    if (!pageTitle) {
      const h1Text = document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim();
      if (h1Text && h1Text.length >= 2 && h1Text.length <= 90) {
        pageTitle = h1Text;
      }
    }

    if (!pageTitle) {
      const segments = normalized.split('/').filter(Boolean);
      while (segments.length > 0 && !pageTitle) {
        segments.pop();
        const parent = segments.length > 0 ? `/${segments.join('/')}` : '';
        if (parent) {
          pageTitle = routeTitles.get(parent);
        }
      }
    }

    document.title = pageTitle ? `${pageTitle} | IntLab` : DEFAULT_TITLE;
  }, [pathname, routeTitles]);

  return null;
}
