'use client';

import React, { useRef, useState } from 'react';
import {
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Download,
  Upload,
  Image as ImageIcon,
  FileCode2,
  FileJson,
  Trash2,
  Plus,
  X,
  LayoutTemplate,
  Layers,
  Check,
  Pencil,
} from 'lucide-react';
import { FLOWCHART_CONFIG } from './flowchartConfig';
import { FLOWCHART_TEMPLATES } from './flowchartTemplates';
import type { ExportScope } from './flowchartExport';
import type { FlowProject, FlowSheet } from './flowchartTypes';
import { ConfirmDialogHost, ConfirmDialogRequest } from '@/components/ui/ConfirmDialog';

interface FlowchartToolbarProps {
  project: FlowProject;
  activeSheet: FlowSheet;
  zoom: number;
  canUndo: boolean;
  canRedo: boolean;
  onTitleChange: (title: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onZoomChange: (nextZoom: number) => void;
  onSelectSheet: (sheetId: string) => void;
  onAddSubroutine: (name: string) => void;
  onRenameSubroutine: (sheetId: string, name: string) => void;
  onDeleteSubroutine: (sheetId: string) => void;
  onLoadTemplate: (project: FlowProject) => void;
  onClearSheet: () => void;
  onExportPng: (scope: ExportScope) => void;
  onExportSvg: (scope: ExportScope) => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => void;
}

export const FlowchartToolbar: React.FC<FlowchartToolbarProps> = ({
  project,
  activeSheet,
  zoom,
  canUndo,
  canRedo,
  onTitleChange,
  onUndo,
  onRedo,
  onZoomChange,
  onSelectSheet,
  onAddSubroutine,
  onRenameSubroutine,
  onDeleteSubroutine,
  onLoadTemplate,
  onClearSheet,
  onExportPng,
  onExportSvg,
  onExportJson,
  onImportJson,
}) => {
  const [openMenu, setOpenMenu] = useState<'templates' | 'export' | null>(null);
  const [addingSub, setAddingSub] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [dialog, setDialog] = useState<ConfirmDialogRequest | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasSubroutines = project.sheets.length > 1;

  const handleCreateSub = () => {
    const clean = newSubName.trim();
    if (clean) {
      onAddSubroutine(clean);
    }
    setNewSubName('');
    setAddingSub(false);
  };

  const handleConfirmRename = () => {
    if (renamingId && renameValue.trim()) {
      onRenameSubroutine(renamingId, renameValue.trim());
    }
    setRenamingId(null);
    setRenameValue('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="bg-white border-b border-slate-200 select-none">
      {/* Řádek 1: Název projektu + hlavní akce */}
      <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100">
        {/* Název diagramu */}
        <div className="flex items-center gap-2 min-w-0">
          <input
            type="text"
            value={project.title}
            onChange={(e) => onTitleChange(e.target.value)}
            aria-label="Název vývojového diagramu"
            className="text-sm font-black text-slate-800 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-transparent focus:border-indigo-400 rounded-xl px-2.5 py-1.5 outline-none transition-colors w-48 sm:w-64 truncate"
          />
        </div>

        {/* Akční lišta */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Undo / Redo */}
          <div className="inline-flex items-center rounded-xl bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Zpět (Ctrl+Z)"
              className="p-1.5 rounded-lg text-slate-700 hover:bg-white disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="Znovu (Ctrl+Y)"
              className="p-1.5 rounded-lg text-slate-700 hover:bg-white disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* Zoom */}
          <div className="inline-flex items-center rounded-xl bg-slate-100 p-0.5 text-xs font-bold text-slate-700">
            <button
              type="button"
              onClick={() => onZoomChange(Math.max(FLOWCHART_CONFIG.zoomMin, +(zoom - FLOWCHART_CONFIG.zoomStep).toFixed(2)))}
              title="Oddálit"
              className="p-1.5 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onZoomChange(1)}
              title="Obnovit 100 %"
              className="px-2 py-1 rounded-lg hover:bg-white font-mono text-[11px] cursor-pointer"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => onZoomChange(Math.min(FLOWCHART_CONFIG.zoomMax, +(zoom + FLOWCHART_CONFIG.zoomStep).toFixed(2)))}
              title="Přiblížit"
              className="p-1.5 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Šablony */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'templates' ? null : 'templates')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <LayoutTemplate className="w-3.5 h-3.5 text-indigo-600" />
              <span>Šablony</span>
            </button>
            {openMenu === 'templates' && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setOpenMenu(null)} />
                <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-2xl border-2 border-slate-200 shadow-xl p-1.5 z-40 space-y-1">
                  {FLOWCHART_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        onLoadTemplate(tpl.create());
                        setOpenMenu(null);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-indigo-50 transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-black text-slate-800">{tpl.name}</div>
                      <div className="text-[11px] text-slate-500">{tpl.description}</div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Export / Soubor */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'export' ? null : 'export')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export / Soubor</span>
            </button>
            {openMenu === 'export' && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setOpenMenu(null)} />
                <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-2xl border-2 border-slate-200 shadow-xl p-1.5 z-40 space-y-1">
                  <div className="px-2.5 pt-1 pb-0.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Obrázek pro odevzdání
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onExportPng('all');
                      setOpenMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-indigo-50 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{hasSubroutines ? 'PNG — celý projekt (všechny listy)' : 'Stáhnout jako PNG'}</span>
                  </button>
                  {hasSubroutines && (
                    <button
                      type="button"
                      onClick={() => {
                        onExportPng('active');
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-indigo-50 text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>PNG — jen aktuální list</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onExportSvg('all');
                      setOpenMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-indigo-50 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <FileCode2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{hasSubroutines ? 'SVG — celý projekt (vektor)' : 'Stáhnout jako SVG (vektor)'}</span>
                  </button>

                  <div className="border-t border-slate-100 my-1" />
                  <div className="px-2.5 pt-0.5 pb-0.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Projekt (.json)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onExportJson();
                      setOpenMenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-indigo-50 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <FileJson className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Uložit projekt (.json)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      fileInputRef.current?.click();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-indigo-50 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Otevřít projekt (.json)</span>
                  </button>
                </div>
              </>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Vyčistit aktuální list */}
          <button
            type="button"
            onClick={() => {
              if (activeSheet.nodes.length === 0) return;
              setDialog({
                title: 'Vymazat bloky na listu?',
                message: `Opravdu vymazat všechny bloky na listu „${activeSheet.name}“? (Lze vrátit přes Ctrl+Z.)`,
                confirmLabel: 'Vymazat list',
                tone: 'danger',
                onConfirm: onClearSheet,
              });
            }}
            title="Vymazat aktuální list"
            className="p-1.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Řádek 2: Záložky Hlavní program + Podprogramy */}
      <div className="px-3.5 py-2 bg-slate-50/80 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-slate-400 mr-1">
          <Layers className="w-3.5 h-3.5" />
          Listy:
        </span>

        {project.sheets.map((sheet) => {
          const isActive = sheet.id === activeSheet.id;
          const isRenaming = renamingId === sheet.id;

          if (isRenaming) {
            return (
              <div
                key={sheet.id}
                className="inline-flex items-center gap-1 bg-white border-2 border-indigo-400 rounded-xl px-2 py-0.5"
              >
                <input
                  type="text"
                  autoFocus
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleConfirmRename();
                    if (e.key === 'Escape') setRenamingId(null);
                  }}
                  className="text-xs font-mono font-bold text-slate-800 outline-none w-32"
                />
                <button
                  type="button"
                  onClick={handleConfirmRename}
                  className="p-0.5 text-emerald-600 hover:text-emerald-700 cursor-pointer"
                  title="Potvrdit"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          }

          return (
            <div
              key={sheet.id}
              className={`inline-flex items-center rounded-xl border text-xs font-bold transition-all ${
                isActive
                  ? sheet.isMain
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-violet-600 text-white border-violet-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectSheet(sheet.id)}
                className="px-3 py-1 cursor-pointer flex items-center gap-1.5"
              >
                <span className={sheet.isMain ? '' : 'font-mono'}>
                  {sheet.isMain ? sheet.name : `${sheet.name}()`}
                </span>
              </button>
              {!sheet.isMain && (
                <div className="flex items-center pr-1.5 gap-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setRenamingId(sheet.id);
                      setRenameValue(sheet.name);
                    }}
                    title="Přejmenovat podprogram"
                    className={`p-0.5 rounded transition-colors cursor-pointer ${
                      isActive ? 'text-violet-200 hover:text-white' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDialog({
                        title: 'Odstranit podprogram?',
                        message: `Opravdu chcete odstranit podprogram „${sheet.name}“?`,
                        confirmLabel: 'Odstranit',
                        tone: 'danger',
                        onConfirm: () => onDeleteSubroutine(sheet.id),
                      });
                    }}
                    title="Smazat podprogram"
                    className={`p-0.5 rounded transition-colors cursor-pointer ${
                      isActive ? 'text-violet-200 hover:text-white' : 'text-slate-400 hover:text-rose-600'
                    }`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {/* Vytvoření nového podprogramu */}
        {addingSub ? (
          <div className="inline-flex items-center gap-1 bg-white border-2 border-violet-400 rounded-xl px-2 py-0.5">
            <input
              type="text"
              autoFocus
              placeholder="nazev_podprogramu"
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateSub();
                if (e.key === 'Escape') {
                  setAddingSub(false);
                  setNewSubName('');
                }
              }}
              className="text-xs font-mono font-bold text-slate-800 outline-none w-36"
            />
            <button
              type="button"
              onClick={handleCreateSub}
              className="p-0.5 text-emerald-600 hover:text-emerald-700 cursor-pointer"
              title="Vytvořit podprogram"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setAddingSub(false);
                setNewSubName('');
              }}
              className="p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              title="Zrušit"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAddingSub(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-dashed border-violet-300 bg-violet-50/70 hover:bg-violet-100 text-violet-700 text-xs font-black transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nový podprogram</span>
          </button>
        )}
      </div>

      <ConfirmDialogHost request={dialog} onClose={() => setDialog(null)} />
    </div>
  );
};
