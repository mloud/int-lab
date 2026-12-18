'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EDGE_LABEL_CYCLE, FLOWCHART_CONFIG, NODE_KINDS } from './flowchartConfig';
import { parseFlowchartJson } from './flowchartExport';
import { snapToGrid, suggestEdgeLabel } from './flowchartGeometry';
import { cloneProject, createBlankProject, createEmptySubroutineSheet } from './flowchartTemplates';
import type { EdgeLabel, FlowEdge, FlowNode, FlowProject, FlowSelection, FlowSheet, NodeKind, PortSide } from './flowchartTypes';

interface HistoryState {
  past: FlowProject[];
  present: FlowProject;
  future: FlowProject[];
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function updateActiveSheet(project: FlowProject, updater: (sheet: FlowSheet) => FlowSheet): FlowProject {
  return {
    ...project,
    sheets: project.sheets.map((s) => (s.id === project.activeSheetId ? updater(s) : s)),
  };
}

/** Najde čistou volnou pozici na mřížce při přidání bloku kliknutím v paletě. */
function findNextNodePosition(nodes: FlowNode[]): { x: number; y: number } {
  if (nodes.length === 0) return { x: 340, y: 120 };
  let x = 340;
  let y = 180;
  const occupied = (cx: number, cy: number) =>
    nodes.some((n) => Math.abs(n.x - cx) < 30 && Math.abs(n.y - cy) < 30);

  let tries = 0;
  while (occupied(x, y) && tries < 24) {
    y += 80;
    if (y > 620) {
      y = 120;
      x += 200;
    }
    tries++;
  }
  return { x: snapToGrid(x), y: snapToGrid(y) };
}

export function useFlowchartState() {
  const [history, setHistory] = useState<HistoryState>(() => ({
    past: [],
    present: createBlankProject(),
    future: [],
  }));
  const [selection, setSelection] = useState<FlowSelection>(null);
  const [hydrated, setHydrated] = useState(false);

  // Snímek před začátkem přetahování bloku, aby celý drag byl jediný krok pro Ctrl+Z
  const dragSnapshotRef = useRef<FlowProject | null>(null);
  const dragMovedRef = useRef(false);

  // Bezpečné načtení z localStorage až na klientu (zabraňuje React hydration mismatch)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FLOWCHART_CONFIG.storageKey);
      if (saved) {
        const parsed = parseFlowchartJson(saved);
        if (parsed) {
          setHistory({ past: [], present: parsed, future: [] });
        }
      }
    } catch {
      // Ignorovat chyby storage v anonymním režimu
    } finally {
      setHydrated(true);
    }
  }, []);

  // Automatické ukládání projektu do localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(FLOWCHART_CONFIG.storageKey, JSON.stringify(history.present));
    } catch {
      // Ignorovat případné překročení kvóty
    }
  }, [history.present, hydrated]);

  const project = history.present;

  const activeSheet = useMemo(
    () => project.sheets.find((s) => s.id === project.activeSheetId) ?? project.sheets[0],
    [project]
  );

  const subroutines = useMemo(() => project.sheets.filter((s) => !s.isMain), [project.sheets]);

  const commit = useCallback((updater: (prev: FlowProject) => FlowProject) => {
    setHistory((h) => {
      const next = updater(h.present);
      if (next === h.present) return h;
      const past = [...h.past, cloneProject(h.present)].slice(-FLOWCHART_CONFIG.historyLimit);
      return { past, present: next, future: [] };
    });
  }, []);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.past.length === 0) return h;
      const previous = h.past[h.past.length - 1];
      return {
        past: h.past.slice(0, -1),
        present: previous,
        future: [cloneProject(h.present), ...h.future].slice(0, FLOWCHART_CONFIG.historyLimit),
      };
    });
    setSelection(null);
  }, []);

  const redo = useCallback(() => {
    setHistory((h) => {
      if (h.future.length === 0) return h;
      const next = h.future[0];
      return {
        past: [...h.past, cloneProject(h.present)].slice(-FLOWCHART_CONFIG.historyLimit),
        present: next,
        future: h.future.slice(1),
      };
    });
    setSelection(null);
  }, []);

  const setTitle = useCallback(
    (title: string) => {
      commit((p) => (p.title === title ? p : { ...p, title }));
    },
    [commit]
  );

  const setActiveSheet = useCallback((sheetId: string) => {
    setHistory((h) => {
      if (h.present.activeSheetId === sheetId) return h;
      if (!h.present.sheets.some((s) => s.id === sheetId)) return h;
      return { ...h, present: { ...h.present, activeSheetId: sheetId } };
    });
    setSelection(null);
  }, []);

  const addSubroutine = useCallback(
    (rawName: string): string | null => {
      const base = rawName.trim().replace(/\(\)$/, '');
      if (!base) return null;
      const newId = makeId('sub');
      commit((p) => {
        // Ošetření duplicitního názvu
        let uniqueName = base;
        let suffix = 2;
        const existing = new Set(p.sheets.map((s) => s.name.toLowerCase()));
        while (existing.has(uniqueName.toLowerCase())) {
          uniqueName = `${base}_${suffix++}`;
        }
        const newSheet = createEmptySubroutineSheet(newId, uniqueName);
        return {
          ...p,
          sheets: [...p.sheets, newSheet],
          activeSheetId: newId,
        };
      });
      setSelection(null);
      return newId;
    },
    [commit]
  );

  const renameSubroutine = useCallback(
    (sheetId: string, rawName: string) => {
      const clean = rawName.trim().replace(/\(\)$/, '');
      if (!clean) return;
      commit((p) => {
        const target = p.sheets.find((s) => s.id === sheetId);
        if (!target || target.isMain || target.name === clean) return p;
        const oldCall = `${target.name}()`;
        const newCall = `${clean}()`;
        return {
          ...p,
          sheets: p.sheets.map((s) => {
            if (s.id === sheetId) {
              return {
                ...s,
                name: clean,
                nodes: s.nodes.map((n) =>
                  n.kind === 'terminal' && n.text === oldCall ? { ...n, text: newCall } : n
                ),
              };
            }
            // Aktualizovat i bloky volání tohoto podprogramu v ostatních listech
            return {
              ...s,
              nodes: s.nodes.map((n) =>
                n.kind === 'subroutine' && n.text === oldCall ? { ...n, text: newCall } : n
              ),
            };
          }),
        };
      });
    },
    [commit]
  );

  const deleteSubroutine = useCallback(
    (sheetId: string) => {
      commit((p) => {
        const target = p.sheets.find((s) => s.id === sheetId);
        if (!target || target.isMain) return p;
        const remaining = p.sheets.filter((s) => s.id !== sheetId);
        const mainSheet = remaining.find((s) => s.isMain) ?? remaining[0];
        return {
          ...p,
          sheets: remaining,
          activeSheetId: p.activeSheetId === sheetId ? mainSheet.id : p.activeSheetId,
        };
      });
      setSelection(null);
    },
    [commit]
  );

  const findSubroutineByCall = useCallback(
    (callText: string): FlowSheet | undefined => {
      const clean = callText.trim().replace(/\(\)$/, '').toLowerCase();
      return subroutines.find((s) => s.name.toLowerCase() === clean);
    },
    [subroutines]
  );

  const addNode = useCallback(
    (kind: NodeKind, x?: number, y?: number, customText?: string): string => {
      const id = makeId('n');
      commit((p) =>
        updateActiveSheet(p, (sheet) => {
          const pos = x !== undefined && y !== undefined
            ? { x: snapToGrid(x), y: snapToGrid(y) }
            : findNextNodePosition(sheet.nodes);
          const firstSub = p.sheets.find((s) => !s.isMain);
          const defaultText =
            customText ??
            (kind === 'subroutine' && firstSub ? `${firstSub.name}()` : NODE_KINDS[kind].defaultText);
          const node: FlowNode = { id, kind, x: pos.x, y: pos.y, text: defaultText };
          return { ...sheet, nodes: [...sheet.nodes, node] };
        })
      );
      setSelection({ type: 'node', id });
      return id;
    },
    [commit]
  );

  const beginNodeDrag = useCallback(() => {
    dragSnapshotRef.current = cloneProject(history.present);
    dragMovedRef.current = false;
  }, [history.present]);

  const moveNodeTransient = useCallback((id: string, x: number, y: number) => {
    const sx = Math.max(80, Math.min(FLOWCHART_CONFIG.canvasWidth - 80, snapToGrid(x)));
    const sy = Math.max(40, Math.min(FLOWCHART_CONFIG.canvasHeight - 40, snapToGrid(y)));
    setHistory((h) => {
      const sheet = h.present.sheets.find((s) => s.id === h.present.activeSheetId);
      const current = sheet?.nodes.find((n) => n.id === id);
      if (!current || (current.x === sx && current.y === sy)) return h;
      dragMovedRef.current = true;
      return {
        ...h,
        present: updateActiveSheet(h.present, (s) => ({
          ...s,
          nodes: s.nodes.map((n) => (n.id === id ? { ...n, x: sx, y: sy } : n)),
        })),
      };
    });
  }, []);

  const endNodeDrag = useCallback(() => {
    if (dragMovedRef.current && dragSnapshotRef.current) {
      const snap = dragSnapshotRef.current;
      setHistory((h) => ({
        past: [...h.past, snap].slice(-FLOWCHART_CONFIG.historyLimit),
        present: h.present,
        future: [],
      }));
    }
    dragSnapshotRef.current = null;
    dragMovedRef.current = false;
  }, []);

  const updateNodeText = useCallback(
    (id: string, text: string) => {
      const cleaned = text.trim();
      if (!cleaned) return;
      commit((p) => {
        const sheet = p.sheets.find((s) => s.id === p.activeSheetId);
        const node = sheet?.nodes.find((n) => n.id === id);
        if (!node || node.text === cleaned) return p;
        return updateActiveSheet(p, (s) => ({
          ...s,
          nodes: s.nodes.map((n) => (n.id === id ? { ...n, text: cleaned } : n)),
        }));
      });
    },
    [commit]
  );

  const addEdge = useCallback(
    (from: string, fromPort: PortSide, to: string, toPort: PortSide) => {
      if (from === to) return;
      const id = makeId('e');
      commit((p) =>
        updateActiveSheet(p, (sheet) => {
          const dup = sheet.edges.some(
            (e) => e.from === from && e.fromPort === fromPort && e.to === to && e.toPort === toPort
          );
          if (dup) return sheet;
          const fromNode = sheet.nodes.find((n) => n.id === from);
          const label = fromNode ? suggestEdgeLabel(fromNode, fromPort) : '';
          const edge: FlowEdge = { id, from, fromPort, to, toPort, label };
          return { ...sheet, edges: [...sheet.edges, edge] };
        })
      );
      setSelection({ type: 'edge', id });
    },
    [commit]
  );

  const setEdgeLabel = useCallback(
    (id: string, label: EdgeLabel) => {
      commit((p) =>
        updateActiveSheet(p, (sheet) => {
          const edge = sheet.edges.find((e) => e.id === id);
          if (!edge || edge.label === label) return sheet;
          return {
            ...sheet,
            edges: sheet.edges.map((e) => (e.id === id ? { ...e, label } : e)),
          };
        })
      );
    },
    [commit]
  );

  const cycleEdgeLabel = useCallback(
    (id: string) => {
      commit((p) =>
        updateActiveSheet(p, (sheet) => {
          const edge = sheet.edges.find((e) => e.id === id);
          if (!edge) return sheet;
          const idx = EDGE_LABEL_CYCLE.indexOf(edge.label);
          const nextLabel = EDGE_LABEL_CYCLE[(idx + 1) % EDGE_LABEL_CYCLE.length];
          return {
            ...sheet,
            edges: sheet.edges.map((e) => (e.id === id ? { ...e, label: nextLabel } : e)),
          };
        })
      );
    },
    [commit]
  );

  const deleteBySelection = useCallback(
    (target: FlowSelection) => {
      if (!target) return;
      commit((p) =>
        updateActiveSheet(p, (sheet) => {
          if (target.type === 'node') {
            return {
              ...sheet,
              nodes: sheet.nodes.filter((n) => n.id !== target.id),
              edges: sheet.edges.filter((e) => e.from !== target.id && e.to !== target.id),
            };
          }
          return {
            ...sheet,
            edges: sheet.edges.filter((e) => e.id !== target.id),
          };
        })
      );
      setSelection(null);
    },
    [commit]
  );

  const clearActiveSheet = useCallback(() => {
    commit((p) => updateActiveSheet(p, (sheet) => ({ ...sheet, nodes: [], edges: [] })));
    setSelection(null);
  }, [commit]);

  const loadProject = useCallback(
    (nextProject: FlowProject) => {
      commit(() => cloneProject(nextProject));
      setSelection(null);
    },
    [commit]
  );

  return {
    project,
    activeSheet,
    subroutines,
    selection,
    setSelection,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undo,
    redo,
    setTitle,
    setActiveSheet,
    addSubroutine,
    renameSubroutine,
    deleteSubroutine,
    findSubroutineByCall,
    addNode,
    beginNodeDrag,
    moveNodeTransient,
    endNodeDrag,
    updateNodeText,
    addEdge,
    setEdgeLabel,
    cycleEdgeLabel,
    deleteBySelection,
    clearActiveSheet,
    loadProject,
  };
}
