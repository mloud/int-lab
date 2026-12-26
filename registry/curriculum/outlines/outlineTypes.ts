import type { ChapterConfig, SubchapterConfig } from '../types';

/**
 * Jedna podkapitola v „přehledovém“ stavu – zatím jen stručná teorie o tom, co se v ní bude učit.
 * Zdroj pravdy pro: kartu podkapitoly v kurikulu i přehledovou stránku (ChapterOutlinePage).
 * Jakmile podkapitola dostane plný obsah, stačí přepsat její page.tsx.
 */
export interface OutlineItem {
  /** Poslední část routy (např. 'terminal') */
  slug: string;
  /** Štítek na kartě (např. 'LX2') */
  tag: string;
  title: string;
  /** Jedna věta – popis na kartě podkapitoly */
  subtitle: string;
  /** Orientační časová dotace (např. '3 h') */
  hours?: string;
  /** 1–2 věty: o čem podkapitola je */
  intro: string;
  /** Co se žák naučí (3–5 bodů) */
  topics: string[];
  /** Simulace a praxe (v pořadí teorie → simulace → praxe) */
  practice: string[];
  /** Na co navazuje (předchozí kapitoly) */
  builds?: string;
  /** Přepsání pořadového čísla na kartě (např. 3 pro BZ3) */
  order?: number | string;
  /** Přepsání ikony skupiny */
  icon?: string;
  /** True, pokud už má tato podkapitola plnohodnotnou interaktivní stránku místo osnovy. */
  implemented?: boolean;
}

/** Skupina podkapitol patřící do jedné kapitoly předmětu. */
export interface OutlineGroup {
  chapterId: string;
  chapterTitle: string;
  chapterDescription: string;
  chapterTag: string;
  chapterPath: string;
  subjectTitle: string;
  grade: number;
  gradeLabel: string;
  thematicBlock: string;
  icon: string;
  gradient: string;
  /** U jednopoložkové přímé lekce (bez podkapitol) určuje nadřazený předmět a trasování přímo na chapterPath. */
  directParent?: { title: string; path: string };
  items: OutlineItem[];
}

export function outlinePath(group: OutlineGroup, item: OutlineItem): string {
  return `${group.chapterPath}/${item.slug}`;
}

/** Karty podkapitol pro DynamicSubchapterHub. */
export function outlineToSubchapters(group: OutlineGroup): SubchapterConfig[] {
  return group.items.map((item, idx) => ({
    id: `${group.chapterId}-${item.slug}`,
    title: item.title,
    description: item.subtitle,
    tag: item.tag,
    icon: item.icon ?? group.icon,
    gradient: group.gradient,
    route: outlinePath(group, item),
    orderNumber: item.order ?? idx + 1,
    actionLabel: item.implemented ? 'Otevřít kapitolu' : 'Otevřít osnovu',
    inPreparation: !item.implemented,
  }));
}

/** Karta nové kapitoly (s podkapitolami) pro DynamicSubjectHub. */
export function outlineToChapter(group: OutlineGroup): ChapterConfig {
  const subchapters = outlineToSubchapters(group);
  return {
    id: group.chapterId,
    title: group.chapterTitle,
    description: group.chapterDescription,
    tag: group.chapterTag,
    icon: group.icon,
    gradient: group.gradient,
    route: group.chapterPath,
    hasSubchapters: true,
    subchapters,
    inPreparation: subchapters.length > 0 && subchapters.every((s) => s.inPreparation),
  };
}
