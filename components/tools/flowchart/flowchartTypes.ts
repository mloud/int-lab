/**
 * Datové typy editoru vývojových diagramů.
 * Čistá data bez závislosti na Reactu — sdílí je stav, plátno i export.
 */

/** 5 obecných značek vývojového diagramu (dle ISO 5807). */
export type NodeKind = 'terminal' | 'process' | 'io' | 'decision' | 'subroutine';

/** Strana bloku, na které leží kotevní bod (port) spojnice. */
export type PortSide = 'top' | 'right' | 'bottom' | 'left';

/** Popisek spojnice (typicky u výstupů z podmínky). */
export type EdgeLabel = '' | 'ANO' | 'NE';

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** Blok diagramu. Souřadnice x, y označují STŘED bloku. */
export interface FlowNode {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
  text: string;
}

/** Orientovaná spojnice mezi dvěma porty dvou bloků. */
export interface FlowEdge {
  id: string;
  from: string;
  fromPort: PortSide;
  to: string;
  toPort: PortSide;
  label: EdgeLabel;
}

/** Jeden list (plátno) — hlavní program nebo podprogram. */
export interface FlowSheet {
  id: string;
  name: string;
  isMain: boolean;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

/** Celý projekt uložený do localStorage / JSON souboru. */
export interface FlowProject {
  version: 1;
  title: string;
  sheets: FlowSheet[];
  activeSheetId: string;
}

/** Aktuálně vybraný prvek na plátně. */
export type FlowSelection = { type: 'node'; id: string } | { type: 'edge'; id: string } | null;

/** Vizuální konfigurace jedné značky (viz flowchartConfig.ts). */
export interface NodeKindConfig {
  label: string;
  hint: string;
  defaultText: string;
  minWidth: number;
  height: number;
  /** Vodorovné odsazení textu od okraje tvaru. */
  padX: number;
  fill: string;
  stroke: string;
  textColor: string;
  fontFamily: string;
  fontWeight: number;
}
