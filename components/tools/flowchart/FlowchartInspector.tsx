'use client';

import React, { useEffect, useState } from 'react';
import { Trash2, ExternalLink, Plus, Spline, Info } from 'lucide-react';
import { EDGE_LABEL_CYCLE, NODE_KINDS } from './flowchartConfig';
import type { EdgeLabel, FlowEdge, FlowNode, FlowSelection, FlowSheet } from './flowchartTypes';

interface FlowchartInspectorProps {
  selection: FlowSelection;
  selectedNode: FlowNode | null;
  selectedEdge: FlowEdge | null;
  subroutines: FlowSheet[];
  connectingActive: boolean;
  onCancelConnect: () => void;
  onUpdateNodeText: (id: string, text: string) => void;
  onSetEdgeLabel: (id: string, label: EdgeLabel) => void;
  onDeleteSelection: () => void;
  onOpenSubroutine: (sheetId: string) => void;
  onCreateSubroutine: (name: string) => void;
}

export const FlowchartInspector: React.FC<FlowchartInspectorProps> = ({
  selection,
  selectedNode,
  selectedEdge,
  subroutines,
  connectingActive,
  onCancelConnect,
  onUpdateNodeText,
  onSetEdgeLabel,
  onDeleteSelection,
  onOpenSubroutine,
  onCreateSubroutine,
}) => {
  const [draftText, setDraftText] = useState(selectedNode?.text ?? '');

  useEffect(() => {
    setDraftText(selectedNode?.text ?? '');
  }, [selectedNode?.id, selectedNode?.text]);

  // Stav: uživatel právě propojuje 2 bloky
  if (connectingActive) {
    return (
      <div className="min-h-[48px] px-4 py-2 bg-indigo-50 border-b border-indigo-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-bold text-indigo-900">
          <Spline className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Klikni na cílovou tečku jiného bloku pro dokončení šipky.</span>
        </div>
        <button
          type="button"
          onClick={onCancelConnect}
          className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
        >
          Zrušit (Esc)
        </button>
      </div>
    );
  }

  // Vybraný blok
  if (selection?.type === 'node' && selectedNode) {
    const cfg = NODE_KINDS[selectedNode.kind];
    const cleanCallName = selectedNode.text.trim().replace(/\(\)$/, '');
    const matchedSub =
      selectedNode.kind === 'subroutine'
        ? subroutines.find((s) => s.name.toLowerCase() === cleanCallName.toLowerCase())
        : undefined;

    return (
      <div className="min-h-[48px] px-4 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
          <span
            className="px-2.5 py-1 rounded-lg font-black text-[11px] uppercase tracking-wider border shrink-0"
            style={{
              backgroundColor: cfg.fill,
              borderColor: cfg.stroke,
              color: cfg.textColor,
            }}
          >
            {cfg.label}
          </span>

          <input
            type="text"
            value={draftText}
            onChange={(e) => {
              setDraftText(e.target.value);
              if (e.target.value.trim()) {
                onUpdateNodeText(selectedNode.id, e.target.value);
              }
            }}
            onBlur={() => {
              if (!draftText.trim()) setDraftText(selectedNode.text);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
            }}
            aria-label="Popisek vybraného bloku"
            placeholder="Text uvnitř bloku…"
            className="px-3 py-1 rounded-xl bg-white border-2 border-slate-200 focus:border-indigo-500 outline-none font-mono font-bold text-xs text-slate-800 w-44 sm:w-56"
          />

          {/* Rychlý výběr nebo přechod do podprogramu */}
          {selectedNode.kind === 'subroutine' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {subroutines.length > 0 && (
                <select
                  aria-label="Vybrat existující podprogram"
                  value={matchedSub?.id ?? ''}
                  onChange={(e) => {
                    const target = subroutines.find((s) => s.id === e.target.value);
                    if (target) onUpdateNodeText(selectedNode.id, `${target.name}()`);
                  }}
                  className="px-2 py-1 rounded-xl bg-white border border-violet-300 text-violet-900 font-mono font-bold text-xs outline-none cursor-pointer"
                >
                  <option value="">— vybrat list —</option>
                  {subroutines.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}()
                    </option>
                  ))}
                </select>
              )}

              {matchedSub ? (
                <button
                  type="button"
                  onClick={() => onOpenSubroutine(matchedSub.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold transition-colors cursor-pointer"
                >
                  <span>Otevřít definici</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              ) : (
                cleanCallName.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onCreateSubroutine(cleanCallName)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-800 border border-violet-300 font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Vytvořit list „{cleanCallName}“</span>
                  </button>
                )
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onDeleteSelection}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 font-bold transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Smazat blok</span>
        </button>
      </div>
    );
  }

  // Vybraná šipka
  if (selection?.type === 'edge' && selectedEdge) {
    return (
      <div className="min-h-[48px] px-4 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-black text-slate-600 uppercase tracking-wider text-[11px]">
            Popisek šipky:
          </span>
          <div className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5 gap-0.5">
            {EDGE_LABEL_CYCLE.map((lbl) => {
              const active = selectedEdge.label === lbl;
              const style =
                lbl === 'ANO'
                  ? active
                    ? 'bg-emerald-600 text-white'
                    : 'text-emerald-700 hover:bg-emerald-50'
                  : lbl === 'NE'
                    ? active
                      ? 'bg-rose-600 text-white'
                      : 'text-rose-700 hover:bg-rose-50'
                    : active
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-600 hover:bg-slate-100';
              return (
                <button
                  key={lbl || 'none'}
                  type="button"
                  onClick={() => onSetEdgeLabel(selectedEdge.id, lbl)}
                  className={`px-3 py-1 rounded-lg font-black text-xs transition-colors cursor-pointer ${style}`}
                >
                  {lbl || 'Bez popisku'}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onDeleteSelection}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 font-bold transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Smazat šipku</span>
        </button>
      </div>
    );
  }

  // Nic nevybráno — klidný stručný tip
  return (
    <div className="min-h-[48px] px-4 py-2 bg-slate-50/70 border-b border-slate-200 flex items-center gap-2 text-xs text-slate-500">
      <Info className="w-4 h-4 text-slate-400 shrink-0" />
      <span>
        Vyber blok pro úpravu nebo přesun · <strong>dvojklikem</strong> přepíšeš text · z{' '}
        <strong>teček na stranách</strong> vyvedeš šipku (tažením nebo 2 kliky).
      </span>
    </div>
  );
};
