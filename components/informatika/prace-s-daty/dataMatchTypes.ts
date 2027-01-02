export type ChartKind = 'bar' | 'hbar' | 'line' | 'pie' | 'grouped-bar';
export type TableLayoutKind = 'vertical' | 'horizontal' | 'matrix';
export type DifficultyLevel = 1 | 2 | 3 | 4;

export interface PuzzleSeries {
  name: string;
  color: string;
  values: number[];
}

export interface DataMatchPuzzle {
  id: number;
  title: string;
  difficulty: DifficultyLevel;
  chartType: ChartKind;
  tableLayout: TableLayoutKind;
  /** Pro matrix tabulku: true = řady jsou v řádcích a kategorie ve sloupcích. */
  matrixSeriesAsRows?: boolean;
  /** Střídání pořadí karet: true = graf vlevo, tabulka vpravo. */
  chartFirst?: boolean;
  hint: string;
  categoryHeader: string;
  valueHeader: string;
  unit?: string;
  categories: string[];
  /** Volitelné barvy pro jednotlivé kategorie (používá se u výsečového grafu a vícebarevných grafů). */
  categoryColors?: string[];
  series: PuzzleSeries[];
  /** Maximální hodnota na ose (u koláčového grafu maximální nastavitelná hodnota výseče). */
  maxValue: number;
  /** Krok mřížky i krokování ovládacích tlačítek (+/-). */
  step: number;
  /** Klíče buněk ("seriesIdx:catIdx"), které chybí v tabulce a žák je dopisuje. */
  tableMissing: string[];
  /** Klíče buněk ("seriesIdx:catIdx"), které žák nastavuje v grafu, s jejich výchozí hodnotou. */
  chartEditable: Record<string, number>;
}

export interface PuzzleProgress {
  tableInputs: Record<string, string>;
  chartValues: Record<string, number>;
  solved: boolean;
}

export type AllPuzzlesState = Record<number, PuzzleProgress>;

export const cellKey = (seriesIdx: number, catIdx: number): string => `${seriesIdx}:${catIdx}`;

export const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; badgeClass: string; pillClass: string }
> = {
  1: {
    label: 'Úroveň 1 · Zahřívací',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    pillClass: 'bg-emerald-500',
  },
  2: {
    label: 'Úroveň 2 · Dvojice úprav',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    pillClass: 'bg-sky-500',
  },
  3: {
    label: 'Úroveň 3 · Kombinovaná',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    pillClass: 'bg-amber-500',
  },
  4: {
    label: 'Úroveň 4 · Mistrovská',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    pillClass: 'bg-rose-500',
  },
};
