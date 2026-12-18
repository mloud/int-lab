import { MAIN_SHEET_NAME, SUBROUTINE_RETURN_TEXT } from './flowchartConfig';
import type { FlowProject, FlowSheet } from './flowchartTypes';

export interface FlowchartTemplate {
  id: string;
  name: string;
  description: string;
  create: () => FlowProject;
}

/** Vytvoří nový čistý list podprogramu s oválem hlavičky a oválem NÁVRAT. */
export function createEmptySubroutineSheet(id: string, name: string): FlowSheet {
  const cleanName = name.trim() || 'podprogram';
  const callTitle = cleanName.endsWith(')') ? cleanName : `${cleanName}()`;
  return {
    id,
    name: cleanName,
    isMain: false,
    nodes: [
      { id: `${id}-start`, kind: 'terminal', x: 340, y: 80, text: callTitle },
      { id: `${id}-ret`, kind: 'terminal', x: 340, y: 280, text: SUBROUTINE_RETURN_TEXT },
    ],
    edges: [],
  };
}

/** Vytvoří hlubokou kopii projektu (pro bezpečnou historii i šablony). */
export function cloneProject(project: FlowProject): FlowProject {
  return {
    version: project.version,
    title: project.title,
    activeSheetId: project.activeSheetId,
    sheets: project.sheets.map((s) => ({
      ...s,
      nodes: s.nodes.map((n) => ({ ...n })),
      edges: s.edges.map((e) => ({ ...e })),
    })),
  };
}

export function createBlankProject(): FlowProject {
  return {
    version: 1,
    title: 'Můj vývojový diagram',
    activeSheetId: 'main',
    sheets: [
      {
        id: 'main',
        name: MAIN_SHEET_NAME,
        isMain: true,
        nodes: [
          { id: 'n-start', kind: 'terminal', x: 340, y: 80, text: 'START' },
          { id: 'n-end', kind: 'terminal', x: 340, y: 300, text: 'KONEC' },
        ],
        edges: [],
      },
    ],
  };
}

export function createLoopTemplate(): FlowProject {
  return {
    version: 1,
    title: 'Cyklus — rozsvícení řádku',
    activeSheetId: 'main',
    sheets: [
      {
        id: 'main',
        name: MAIN_SHEET_NAME,
        isMain: true,
        nodes: [
          { id: 'n-start', kind: 'terminal', x: 340, y: 60, text: 'START' },
          { id: 'n-init', kind: 'process', x: 340, y: 140, text: 'i = 0' },
          { id: 'n-cond', kind: 'decision', x: 340, y: 240, text: 'i <= 4 ?' },
          { id: 'n-plot', kind: 'io', x: 340, y: 340, text: 'rozsviť (i, 0)' },
          { id: 'n-inc', kind: 'process', x: 340, y: 420, text: 'i = i + 1' },
          { id: 'n-end', kind: 'terminal', x: 340, y: 520, text: 'KONEC' },
        ],
        edges: [
          { id: 'e-1', from: 'n-start', fromPort: 'bottom', to: 'n-init', toPort: 'top', label: '' },
          { id: 'e-2', from: 'n-init', fromPort: 'bottom', to: 'n-cond', toPort: 'top', label: '' },
          { id: 'e-3', from: 'n-cond', fromPort: 'bottom', to: 'n-plot', toPort: 'top', label: 'ANO' },
          { id: 'e-4', from: 'n-plot', fromPort: 'bottom', to: 'n-inc', toPort: 'top', label: '' },
          { id: 'e-5', from: 'n-inc', fromPort: 'left', to: 'n-cond', toPort: 'left', label: '' },
          { id: 'e-6', from: 'n-cond', fromPort: 'right', to: 'n-end', toPort: 'top', label: 'NE' },
        ],
      },
    ],
  };
}

export function createSubroutineTemplate(): FlowProject {
  return {
    version: 1,
    title: 'Diagram s podprogramem',
    activeSheetId: 'main',
    sheets: [
      {
        id: 'main',
        name: MAIN_SHEET_NAME,
        isMain: true,
        nodes: [
          { id: 'm-start', kind: 'terminal', x: 340, y: 80, text: 'START' },
          { id: 'm-call', kind: 'subroutine', x: 340, y: 180, text: 'nakresli_caru()' },
          { id: 'm-end', kind: 'terminal', x: 340, y: 280, text: 'KONEC' },
        ],
        edges: [
          { id: 'me-1', from: 'm-start', fromPort: 'bottom', to: 'm-call', toPort: 'top', label: '' },
          { id: 'me-2', from: 'm-call', fromPort: 'bottom', to: 'm-end', toPort: 'top', label: '' },
        ],
      },
      {
        id: 'sub-cara',
        name: 'nakresli_caru',
        isMain: false,
        nodes: [
          { id: 's-start', kind: 'terminal', x: 340, y: 60, text: 'nakresli_caru()' },
          { id: 's-init', kind: 'process', x: 340, y: 140, text: 'i = 0' },
          { id: 's-cond', kind: 'decision', x: 340, y: 240, text: 'i <= 4 ?' },
          { id: 's-plot', kind: 'io', x: 340, y: 340, text: 'rozsviť (i, 2)' },
          { id: 's-inc', kind: 'process', x: 340, y: 420, text: 'i = i + 1' },
          { id: 's-ret', kind: 'terminal', x: 340, y: 520, text: SUBROUTINE_RETURN_TEXT },
        ],
        edges: [
          { id: 'se-1', from: 's-start', fromPort: 'bottom', to: 's-init', toPort: 'top', label: '' },
          { id: 'se-2', from: 's-init', fromPort: 'bottom', to: 's-cond', toPort: 'top', label: '' },
          { id: 'se-3', from: 's-cond', fromPort: 'bottom', to: 's-plot', toPort: 'top', label: 'ANO' },
          { id: 'se-4', from: 's-plot', fromPort: 'bottom', to: 's-inc', toPort: 'top', label: '' },
          { id: 'se-5', from: 's-inc', fromPort: 'left', to: 's-cond', toPort: 'left', label: '' },
          { id: 'se-6', from: 's-cond', fromPort: 'right', to: 's-ret', toPort: 'top', label: 'NE' },
        ],
      },
    ],
  };
}

export const FLOWCHART_TEMPLATES: FlowchartTemplate[] = [
  {
    id: 'blank',
    name: 'Prázdný (START / KONEC)',
    description: 'Čisté plátno se značkami START a KONEC',
    create: createBlankProject,
  },
  {
    id: 'loop',
    name: 'Ukázka cyklu',
    description: 'Cyklus s proměnnou i a návratovou šipkou',
    create: createLoopTemplate,
  },
  {
    id: 'subroutine',
    name: 'Ukázka s podprogramem',
    description: 'Hlavní program + samostatný list podprogramu',
    create: createSubroutineTemplate,
  },
];
