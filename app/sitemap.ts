import fs from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { DEFAULT_SCHOOL } from '@/registry/curriculum/schools/defaultSchool';
import { ZS_SCHOOL } from '@/registry/curriculum/schools/zsSchool';
import { getDynamicSpecializovanaRouteMap } from '@/registry/curriculum/dynamicSpecializovanaRoutes';
import { STANDALONE_TOOLS } from '@/registry/tools';
import { STANDALONE_TEXTBOOKS } from '@/registry/textbooks';

export const dynamic = 'force-static';

const SITE_URL = 'https://mloud.github.io/int-lab';

type ChangeFreq = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

function collectStaticTextbookStudentPages(rootDir: string): string[] {
  const baseDir = path.join(rootDir, 'public', 'ucebnice');
  if (!fs.existsSync(baseDir)) return [];

  const urls: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(path.join(rootDir, 'public'), full).replace(/\\/g, '/');

      if (entry.isDirectory()) {
        // Nikdy neindexovat učitelskou sekci ani interní assets
        if (entry.name === 'ucitel' || entry.name === 'assets' || entry.name === 'pomucky') {
          continue;
        }
        walk(full);
      } else if (entry.name === 'index.html') {
        urls.push(`/${rel}`);
      }
    }
  }

  walk(baseDir);
  return urls.sort();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const rootDir = process.cwd();
  const dynamicRoutes = getDynamicSpecializovanaRouteMap();
  const lastModified = new Date();
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  const hasAppRoute = (route: string): boolean => {
    const clean = route.split('?')[0].replace(/^\/+/, '').replace(/\/+$/, '');
    if (!clean) return true;
    const staticPage = path.join(rootDir, 'app', clean, 'page.tsx');
    return fs.existsSync(staticPage) || dynamicRoutes.has(`/${clean}`);
  };

  const addEntry = (
    routePath: string,
    priority: number,
    changeFrequency: ChangeFreq,
    verifyAppRoute = true
  ) => {
    const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
    if (verifyAppRoute && !hasAppRoute(normalized)) return;

    const fullUrl = normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
    const existing = entries.get(fullUrl);
    if (!existing || (existing.priority ?? 0) < priority) {
      entries.set(fullUrl, {
        url: fullUrl,
        lastModified,
        changeFrequency,
        priority,
      });
    }
  };

  // 1. Hlavní stránka
  addEntry('/', 1.0, 'weekly', false);

  // 2. Kurikulum všech škol (divize, předměty, tematické plány, veřejné kapitoly, podkapitoly, hry)
  for (const school of [DEFAULT_SCHOOL, ZS_SCHOOL]) {
    for (const div of school.divisions) {
      addEntry(div.route, 0.9, 'weekly');

      for (const grade of div.grades) {
        for (const subj of grade.subjects) {
          addEntry(subj.route, 0.85, 'weekly');
          addEntry(`${subj.route.replace(/\/+$/, '')}/tematicky-plan`, 0.7, 'monthly');

          for (const ch of subj.chapters) {
            if (ch.hidden || ch.unavailable || ch.isTest) continue;
            addEntry(ch.route, ch.inPreparation ? 0.45 : 0.8, 'monthly');

            for (const sub of ch.subchapters || []) {
              if (sub.hidden || sub.unavailable || sub.isTest) continue;
              addEntry(sub.route, sub.inPreparation ? 0.4 : 0.75, 'monthly');
            }

            for (const game of ch.practiceGames || []) {
              addEntry(game.route, 0.75, 'monthly');
            }
          }
        }
      }
    }
  }

  // 3. Samostatné nástroje & laboratoře
  for (const tool of STANDALONE_TOOLS) {
    addEntry(tool.route, 0.85, 'monthly');
  }

  // 4. Samostatné interaktivní učebnice (rozcestníky + žákovské lekce, bez učitelských stran)
  for (const book of STANDALONE_TEXTBOOKS) {
    if (book.isStaticHtml) {
      addEntry(book.href, 0.9, 'weekly', false);
    } else {
      addEntry(book.href, 0.9, 'weekly', true);
    }
  }

  for (const studentHtmlRoute of collectStaticTextbookStudentPages(rootDir)) {
    const isHub = studentHtmlRoute.split('/').length === 4; // /ucebnice/<slug>/index.html
    addEntry(studentHtmlRoute, isHub ? 0.9 : 0.8, isHub ? 'weekly' : 'monthly', false);
  }

  return Array.from(entries.values());
}
