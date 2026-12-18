import type { EdgeLabel, NodeKind, NodeKindConfig } from './flowchartTypes';

/**
 * Centrální konfigurace editoru vývojových diagramů.
 * Barvy, rozměry, popisky značek a limity se mění POUZE zde.
 */
export const FLOWCHART_CONFIG = {
  /** Krok mřížky pro přichytávání bloků (px). */
  grid: 20,
  /** Velikost pracovní plochy (px). */
  canvasWidth: 2400,
  canvasHeight: 1800,
  /** Písmo textů uvnitř bloků — monospace kvůli předvídatelné šířce. */
  fontSize: 13,
  /** Odhad šířky jednoho znaku pro automatickou šířku bloku. */
  charWidth: 7.9,
  /** Délka rovného „výběhu“ šipky z portu před zalomením. */
  edgeStub: 20,
  /** Bezpečný odstup trasy šipky od cizích bloků. */
  edgeClearance: 10,
  /** Poloměr kotevních bodů (portů). */
  portRadius: 6,
  /** Tolerance zásahu portu při spojování (px). */
  portHitRadius: 16,
  /** Zkosení kosodélníku (Vstup / Výstup). */
  ioSkew: 14,
  /** Šířka svislých linek podprogramu. */
  subroutineInset: 10,
  /** Limity přiblížení. */
  zoomMin: 0.5,
  zoomMax: 1.6,
  zoomStep: 0.1,
  /** Maximální délka historie Zpět / Znovu. */
  historyLimit: 100,
  /** Klíč automatického ukládání v prohlížeči. */
  storageKey: 'intlab_flowchart_project_v1',
  /** Mezera mezi listy při exportu celého projektu. */
  exportSheetGap: 80,
  exportPadding: 40,
} as const;

/** Vzhled a popisky 5 obecných značek. */
export const NODE_KINDS: Record<NodeKind, NodeKindConfig> = {
  terminal: {
    label: 'Start / Konec',
    hint: 'START, KONEC, NÁVRAT',
    defaultText: 'START',
    minWidth: 120,
    height: 40,
    padX: 28,
    fill: '#1e293b',
    stroke: '#1e293b',
    textColor: '#ffffff',
    fontFamily: 'sans-serif',
    fontWeight: 800,
  },
  process: {
    label: 'Příkaz / výpočet',
    hint: 'i = 0,  x = x + 1',
    defaultText: 'i = 0',
    minWidth: 130,
    height: 40,
    padX: 18,
    fill: '#eff6ff',
    stroke: '#3b82f6',
    textColor: '#1e3a8a',
    fontFamily: 'monospace',
    fontWeight: 700,
  },
  io: {
    label: 'Vstup / Výstup',
    hint: 'načti x,  vypiš x,  rozsviť (0, i)',
    defaultText: 'vypiš i',
    minWidth: 150,
    height: 40,
    padX: 30,
    fill: '#ecfdf5',
    stroke: '#10b981',
    textColor: '#065f46',
    fontFamily: 'monospace',
    fontWeight: 700,
  },
  decision: {
    label: 'Podmínka',
    hint: 'i <= 4 ?   (ANO / NE)',
    defaultText: 'i <= 4 ?',
    minWidth: 150,
    height: 60,
    padX: 44,
    fill: '#fffbeb',
    stroke: '#f59e0b',
    textColor: '#92400e',
    fontFamily: 'monospace',
    fontWeight: 800,
  },
  subroutine: {
    label: 'Podprogram',
    hint: 'volání: nakresli_caru()',
    defaultText: 'podprogram()',
    minWidth: 150,
    height: 40,
    padX: 26,
    fill: '#f5f3ff',
    stroke: '#8b5cf6',
    textColor: '#5b21b6',
    fontFamily: 'monospace',
    fontWeight: 700,
  },
};

/** Pořadí značek v paletě. */
export const PALETTE_ORDER: NodeKind[] = ['terminal', 'process', 'io', 'decision', 'subroutine'];

/** Pořadí přepínání popisku spojnice jedním klikem. */
export const EDGE_LABEL_CYCLE: EdgeLabel[] = ['', 'ANO', 'NE'];

/** Barvy spojnic a popisků. */
export const EDGE_COLORS = {
  line: '#475569',
  selected: '#4f46e5',
  preview: '#6366f1',
  ano: '#059669',
  ne: '#e11d48',
} as const;

/** Barvy plátna a výběru. */
export const CANVAS_COLORS = {
  background: '#ffffff',
  gridDot: '#cbd5e1',
  selection: '#6366f1',
  port: '#6366f1',
  portActive: '#f59e0b',
} as const;

/** Výchozí texty nových listů podprogramů. */
export const SUBROUTINE_RETURN_TEXT = 'NÁVRAT';
export const MAIN_SHEET_NAME = 'Hlavní program';
