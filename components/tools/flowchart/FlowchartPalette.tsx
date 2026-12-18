'use client';

import React from 'react';
import { Keyboard } from 'lucide-react';
import { NODE_KINDS, PALETTE_ORDER } from './flowchartConfig';
import type { NodeKind } from './flowchartTypes';

interface FlowchartPaletteProps {
  onAddNode: (kind: NodeKind) => void;
}

function ShapePreview({ kind }: { kind: NodeKind }) {
  const cfg = NODE_KINDS[kind];
  return (
    <svg viewBox="0 0 88 38" className="w-16 h-7 shrink-0 select-none" aria-hidden="true">
      {kind === 'terminal' && (
        <rect x="6" y="6" width="76" height="26" rx="13" fill={cfg.fill} stroke={cfg.stroke} strokeWidth="2" />
      )}
      {kind === 'process' && (
        <rect x="6" y="6" width="76" height="26" rx="4" fill={cfg.fill} stroke={cfg.stroke} strokeWidth="2" />
      )}
      {kind === 'io' && (
        <polygon points="16,6 82,6 72,32 6,32" fill={cfg.fill} stroke={cfg.stroke} strokeWidth="2" />
      )}
      {kind === 'decision' && (
        <polygon points="44,3 83,19 44,35 5,19" fill={cfg.fill} stroke={cfg.stroke} strokeWidth="2" />
      )}
      {kind === 'subroutine' && (
        <>
          <rect x="6" y="6" width="76" height="26" rx="4" fill={cfg.fill} stroke={cfg.stroke} strokeWidth="2" />
          <line x1="15" y1="6" x2="15" y2="32" stroke={cfg.stroke} strokeWidth="2" />
          <line x1="73" y1="6" x2="73" y2="32" stroke={cfg.stroke} strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

export const FlowchartPalette: React.FC<FlowchartPaletteProps> = ({ onAddNode }) => {
  return (
    <aside className="w-full lg:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-3.5 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="px-1">
          <div className="text-[11px] font-black uppercase tracking-widest text-slate-400">
            Značky diagramu
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Klikni nebo přetáhni blok na plátno
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
          {PALETTE_ORDER.map((kind) => {
            const cfg = NODE_KINDS[kind];
            return (
              <button
                key={kind}
                type="button"
                draggable
                onClick={() => onAddNode(kind)}
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/x-flowchart-kind', kind);
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                className="group w-full flex items-center gap-2.5 p-2.5 rounded-2xl border-2 border-slate-100 hover:border-indigo-300 hover:bg-indigo-50/40 bg-slate-50/60 text-left transition-all cursor-grab active:cursor-grabbing"
              >
                <ShapePreview kind={kind} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-black text-slate-800 group-hover:text-indigo-900 leading-tight">
                    {cfg.label}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono truncate mt-0.5">
                    {cfg.hint}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stručná nápověda ovládání */}
      <div className="hidden lg:block p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5 font-black text-slate-700 uppercase tracking-wider text-[10px]">
          <Keyboard className="w-3.5 h-3.5 text-indigo-500" />
          <span>Ovládání</span>
        </div>
        <ul className="space-y-1 leading-snug">
          <li><strong>Dvojklik na blok:</strong> upravit text</li>
          <li><strong>Tečky na bloku:</strong> táhni nebo 2× klikni pro šipku</li>
          <li><strong>Dvojklik na šipku:</strong> přepnout <span className="text-emerald-700 font-bold">ANO</span> / <span className="text-rose-700 font-bold">NE</span></li>
          <li><strong>Delete:</strong> smazat vybrané · <strong>Ctrl+Z:</strong> zpět</li>
        </ul>
      </div>
    </aside>
  );
};
