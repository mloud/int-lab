'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  downloadFlowchartJson,
  downloadFlowchartPng,
  downloadFlowchartSvg,
  parseFlowchartJson,
  type ExportScope,
} from './flowchartExport';
import { FlowchartCanvas, type ConnectingState } from './FlowchartCanvas';
import { FlowchartInspector } from './FlowchartInspector';
import { FlowchartPalette } from './FlowchartPalette';
import { FlowchartToolbar } from './FlowchartToolbar';
import { useFlowchartState } from './useFlowchartState';

/**
 * Samostatný, 100 % nezávislý editor vývojových diagramů.
 * Orchestruje paletu, horní lištu, kontextový inspektor a interaktivní SVG plátno.
 */
export default function FlowchartEditor() {
  const state = useFlowchartState();
  const [zoom, setZoom] = useState(1);
  const [connecting, setConnecting] = useState<ConnectingState | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const selectedNode = useMemo(
    () =>
      state.selection?.type === 'node'
        ? state.activeSheet.nodes.find((n) => n.id === state.selection?.id) ?? null
        : null,
    [state.selection, state.activeSheet.nodes]
  );

  const selectedEdge = useMemo(
    () =>
      state.selection?.type === 'edge'
        ? state.activeSheet.edges.find((e) => e.id === state.selection?.id) ?? null
        : null,
    [state.selection, state.activeSheet.edges]
  );

  // Globální klávesové zkratky (Ctrl+Z, Ctrl+Y, Delete, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        setConnecting(null);
        if (!inInput) state.setSelection(null);
        return;
      }

      if (inInput) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) state.redo();
        else state.undo();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        state.redo();
        return;
      }

      if ((e.key === 'Delete' || e.key === 'Backspace') && state.selection) {
        e.preventDefault();
        state.deleteBySelection(state.selection);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state]);

  const handleExportPng = async (scope: ExportScope) => {
    try {
      await downloadFlowchartPng(state.project, scope);
      showToast('Obrázek PNG byl stažen.');
    } catch {
      showToast('Export do PNG se nezdařil.');
    }
  };

  const handleExportSvg = (scope: ExportScope) => {
    downloadFlowchartSvg(state.project, scope);
    showToast('Vektorový obrázek SVG byl stažen.');
  };

  const handleExportJson = () => {
    downloadFlowchartJson(state.project);
    showToast('Projekt (.json) byl uložen.');
  };

  const handleImportJson = (raw: string) => {
    const parsed = parseFlowchartJson(raw);
    if (!parsed) {
      showToast('Soubor nemá platný formát projektu vývojového diagramu.');
      return;
    }
    state.loadProject(parsed);
    setConnecting(null);
    showToast(`Projekt „${parsed.title}“ byl načten.`);
  };

  return (
    <div className="relative flex flex-col w-full h-[calc(100vh-5.5rem)] min-h-[620px] bg-white rounded-3xl border-2 border-slate-200 shadow-xl overflow-hidden">
      <FlowchartToolbar
        project={state.project}
        activeSheet={state.activeSheet}
        zoom={zoom}
        canUndo={state.canUndo}
        canRedo={state.canRedo}
        onTitleChange={state.setTitle}
        onUndo={state.undo}
        onRedo={state.redo}
        onZoomChange={setZoom}
        onSelectSheet={(id) => {
          setConnecting(null);
          state.setActiveSheet(id);
        }}
        onAddSubroutine={(name) => {
          setConnecting(null);
          state.addSubroutine(name);
        }}
        onRenameSubroutine={state.renameSubroutine}
        onDeleteSubroutine={(id) => {
          setConnecting(null);
          state.deleteSubroutine(id);
        }}
        onLoadTemplate={(tpl) => {
          setConnecting(null);
          state.loadProject(tpl);
        }}
        onClearSheet={() => {
          setConnecting(null);
          state.clearActiveSheet();
        }}
        onExportPng={handleExportPng}
        onExportSvg={handleExportSvg}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      <div className="flex flex-col lg:flex-row flex-1 min-h-0">
        <FlowchartPalette onAddNode={(kind) => state.addNode(kind)} />

        <div className="flex flex-col flex-1 min-w-0 min-h-0">
          <FlowchartInspector
            selection={state.selection}
            selectedNode={selectedNode}
            selectedEdge={selectedEdge}
            subroutines={state.subroutines}
            connectingActive={Boolean(connecting)}
            onCancelConnect={() => setConnecting(null)}
            onUpdateNodeText={state.updateNodeText}
            onSetEdgeLabel={state.setEdgeLabel}
            onDeleteSelection={() => state.deleteBySelection(state.selection)}
            onOpenSubroutine={(sheetId) => {
              setConnecting(null);
              state.setActiveSheet(sheetId);
            }}
            onCreateSubroutine={(name) => {
              setConnecting(null);
              state.addSubroutine(name);
            }}
          />

          <FlowchartCanvas
            nodes={state.activeSheet.nodes}
            edges={state.activeSheet.edges}
            zoom={zoom}
            selection={state.selection}
            connecting={connecting}
            onConnectingChange={setConnecting}
            onSelect={state.setSelection}
            onAddNodeAt={(kind, x, y) => state.addNode(kind, x, y)}
            onBeginDrag={state.beginNodeDrag}
            onMoveNode={state.moveNodeTransient}
            onEndDrag={state.endNodeDrag}
            onUpdateNodeText={state.updateNodeText}
            onAddEdge={state.addEdge}
            onCycleEdgeLabel={state.cycleEdgeLabel}
          />
        </div>
      </div>

      {/* Diskrétní notifikace po exportu / načtení */}
      {toast && (
        <div className="absolute bottom-4 right-4 z-50 px-4 py-2 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-lg animate-in fade-in duration-200">
          {toast}
        </div>
      )}
    </div>
  );
}
