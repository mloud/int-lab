'use client';

import React, { useState } from 'react';
import {
  Search,
  Layers,
  Folder,
  FileText,
  Terminal,
  Trash2,
  Monitor,
  Wifi,
  Volume2,
  BatteryCharging,
  ChevronUp,
  Cpu,
  Keyboard,
  Lightbulb,
  AlertTriangle,
  RotateCcw,
  Eye,
  CheckCircle2,
  Globe,
  Minus,
  Square,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { DESKTOP_HOTSPOTS, DesktopHotspot, HotspotId } from './guiEnvironmentData';

export default function GuiDesktopSimulatorTab() {
  const [selectedId, setSelectedId] = useState<HotspotId>('start');
  const [explored, setExplored] = useState<HotspotId[]>(['start']);
  const [explorerCrashed, setExplorerCrashed] = useState(false);
  const [showGuides, setShowGuides] = useState(false);

  const selected: DesktopHotspot =
    DESKTOP_HOTSPOTS.find((h) => h.id === selectedId) ?? DESKTOP_HOTSPOTS[0];

  const handleSelect = (id: HotspotId, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedId(id);
    if (!explored.includes(id)) {
      setExplored((prev) => [...prev, id]);
    }
  };

  const handleToggleCrash = () => {
    setExplorerCrashed((prev) => {
      const next = !prev;
      if (next) {
        setSelectedId('window');
        if (!explored.includes('window')) {
          setExplored((e) => [...e, 'window']);
        }
      }
      return next;
    });
  };

  const zoneRing = (id: HotspotId) => {
    if (selectedId === id) {
      return 'ring-2 ring-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.55)] z-20';
    }
    if (showGuides) {
      return 'ring-2 ring-dashed ring-cyan-300/80 bg-cyan-400/10';
    }
    return 'hover:ring-2 hover:ring-white/70';
  };

  const progressPct = Math.round((explored.length / DESKTOP_HOTSPOTS.length) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HORNÍ OVLÁDACÍ LIŠTA */}
      <div className="p-4 sm:p-5 bg-slate-50 rounded-3xl border-2 border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="space-y-1.5 flex-1 w-full">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
              Prozkoumáno {explored.length} / {DESKTOP_HOTSPOTS.length} částí
            </span>
            <span className="text-xs font-medium text-slate-500">
              Klikni na libovolnou část plochy nebo hlavního panelu na monitoru níže.
            </span>
          </div>
          <div className="w-full max-w-md h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowGuides((v) => !v)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              showGuides
                ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showGuides ? 'Skrýt obrysy zón' : 'Zvýraznit všechny zóny'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleCrash}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all shadow-sm cursor-pointer ${
              explorerCrashed
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-rose-600 hover:bg-rose-700 text-white'
            }`}
          >
            {explorerCrashed ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restartovat explorer.exe</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Simulovat pád explorer.exe</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* HLAVNÍ PRACOVNÍ PLOCHA: SIMULÁTOR VLEVO + INSPEKTOR VPRAVO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* MONITOR S PLOCHOU WINDOWS 11 (VLEVO) */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-slate-900 p-2.5 sm:p-3 rounded-[1.75rem] shadow-2xl border-4 border-slate-800 h-full flex flex-col">
            {/* OBRAZOVKA */}
            <div
              onClick={() => !explorerCrashed && handleSelect('desktop')}
              className={`relative w-full h-[380px] sm:h-[430px] lg:flex-1 lg:min-h-[430px] rounded-2xl overflow-hidden select-none transition-all duration-500 ${
                explorerCrashed
                  ? 'bg-slate-950'
                  : 'bg-gradient-to-br from-[#0f2b66] via-[#1b56b3] to-[#38bdf8] cursor-pointer'
              } ${!explorerCrashed && selectedId === 'desktop' ? 'ring-2 ring-inset ring-amber-400' : ''}`}
            >
            {/* Bloom dekorace tapety Windows 11 */}
            {!explorerCrashed && (
              <>
                <div className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-sky-300/30 blur-3xl" />
                <div className="pointer-events-none absolute top-1/3 left-1/3 w-72 h-72 rounded-full bg-indigo-500/40 blur-3xl" />
                <div className="pointer-events-none absolute bottom-12 left-10 w-64 h-64 rounded-full bg-cyan-400/25 blur-2xl" />
                <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-md text-[10px] font-bold text-white/80 uppercase tracking-wider">
                  Plocha (Desktop) — klikni kamkoli
                </div>
              </>
            )}

            {/* STAVOVÝ ŠTÍTEK PŘI PÁDU EXPLORER.EXE */}
            {explorerCrashed && (
              <div className="absolute top-3 left-3 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-xs font-bold backdrop-blur-sm">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Proces explorer.exe je ukončen — plocha, ikony i hlavní panel zmizely!</span>
              </div>
            )}

            {/* IKONY NA PLOŠE (vlevo) */}
            {!explorerCrashed && (
              <button
                type="button"
                onClick={(e) => handleSelect('icons', e)}
                title="Ikony na ploše, zástupci (.lnk) a Koš"
                className={`absolute top-4 left-4 p-2.5 rounded-2xl grid grid-cols-1 gap-3 text-white text-center transition-all cursor-pointer bg-white/5 hover:bg-white/15 ${zoneRing(
                  'icons'
                )}`}
              >
                <div className="flex flex-col items-center gap-1 w-16">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/30 border border-white/30 flex items-center justify-center shadow-sm">
                    <Trash2 className="w-5 h-5 text-sky-100" />
                  </div>
                  <span className="text-[10px] font-semibold drop-shadow leading-tight">Koš</span>
                </div>

                <div className="flex flex-col items-center gap-1 w-16">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/30 border border-white/30 flex items-center justify-center shadow-sm">
                    <Monitor className="w-5 h-5 text-amber-100" />
                  </div>
                  <span className="text-[10px] font-semibold drop-shadow leading-tight">
                    Tento počítač
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1 w-16 relative">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/30 border border-white/30 flex items-center justify-center shadow-sm relative">
                    <Globe className="w-5 h-5 text-emerald-100" />
                    <span className="absolute -bottom-1 -left-1 w-3.5 h-3.5 rounded-xs bg-white text-slate-900 flex items-center justify-center shadow">
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold drop-shadow leading-tight">
                    Prohlížeč.lnk
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1 w-16">
                  <div className="w-9 h-9 rounded-xl bg-white/25 border border-white/30 flex items-center justify-center shadow-sm">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[10px] font-semibold drop-shadow leading-tight">
                    ukol.txt
                  </span>
                </div>
              </button>
            )}

            {/* OTEVŘENÉ OKNO APLIKACE (přežije i pád explorer.exe!) */}
            <div
              onClick={(e) => handleSelect('window', e)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleSelect('window')}
              title="Otevřené okno aplikace (notepad.exe + dwm.exe)"
              className={`absolute top-12 right-3 sm:right-5 left-24 sm:left-28 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-300/80 overflow-hidden transition-all cursor-pointer ${zoneRing(
                'window'
              )}`}
            >
              {/* Záhlaví okna */}
              <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-sky-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-700 truncate">
                    poznamky.txt — Poznámkový blok
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="w-6 h-5 rounded hover:bg-slate-200 flex items-center justify-center text-slate-600">
                    <Minus className="w-3 h-3" />
                  </span>
                  <span
                    className="w-6 h-5 rounded bg-indigo-100 text-indigo-700 flex items-center justify-center"
                    title="Maximalizovat / Snap Layouts"
                  >
                    <Square className="w-2.5 h-2.5" />
                  </span>
                  <span className="w-6 h-5 rounded hover:bg-rose-500 hover:text-white flex items-center justify-center text-slate-600">
                    <X className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Obsah okna */}
              <div className="p-3.5 text-left font-mono text-xs text-slate-700 space-y-1.5 bg-white min-h-[145px]">
                <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-indigo-600">
                  Proces: notepad.exe (PID 4812) • Rám kreslí: dwm.exe
                </div>
                <p>Poznámky k hodině OSS 1:</p>
                <p className="text-slate-500">1. Plocha je složka v C:\Users\...</p>
                <p className="text-slate-500">2. Zamrzlý panel = restart explorer.exe</p>
                <p className="text-emerald-700 font-semibold">
                  {explorerCrashed
                    ? '✓ explorer.exe spadl, ale já pořád běžím v RAM!'
                    : '3. Zkus nahoře simulovat pád explorer.exe!'}
                </p>
              </div>
            </div>

            {/* HLÁŠKA DOLE PŘI PÁDU EXPLORER.EXE */}
            {explorerCrashed && (
              <div className="absolute bottom-4 left-4 right-4 z-30 p-3.5 rounded-2xl bg-slate-900/95 border border-emerald-500/40 text-slate-200 text-xs leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <strong className="text-emerald-400">Vidíš ten rozdíl?</strong> Zmizela tapeta,
                  ikony i celý hlavní panel (spravoval je <code>explorer.exe</code>). Otevřený
                  Poznámkový blok ale běží dál v RAM. Ve skutečných Windows teď stiskneš{' '}
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-600 font-mono text-[10px]">
                    Ctrl+Shift+Esc
                  </kbd>{' '}
                  ➔ <em>Spustit novou úlohu</em> ➔ <code>explorer.exe</code>.
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleCrash();
                  }}
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
                >
                  Oživit explorer.exe
                </button>
              </div>
            )}

            {/* HLAVNÍ PANEL (TASKBAR) — pouze když běží explorer.exe */}
            {!explorerCrashed && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-0 inset-x-0 h-12 bg-slate-900/80 backdrop-blur-xl border-t border-white/15 px-2 flex items-center justify-between text-white"
              >
                {/* Levá výplň (jen na velmi širokých displejích) */}
                <div className="hidden 2xl:flex items-center text-[10px] text-white/50 font-semibold pl-2 w-20">
                  Win 11
                </div>

                {/* STŘEDNÍ SKUPINA: Start, Hledání, Task View, Aplikace */}
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {/* START */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('start', e)}
                    title="Nabídka Start (pravý klik = Win + X)"
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer hover:bg-white/15 ${zoneRing(
                      'start'
                    )}`}
                  >
                    <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                      <span className="bg-sky-400 rounded-[1px]" />
                      <span className="bg-sky-300 rounded-[1px]" />
                      <span className="bg-blue-400 rounded-[1px]" />
                      <span className="bg-sky-400 rounded-[1px]" />
                    </div>
                  </button>

                  {/* VYHLEDÁVÁNÍ */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('search', e)}
                    title="Vyhledávání (Win + S)"
                    className={`h-8 px-2.5 sm:px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center gap-1.5 text-[11px] text-white/80 transition-all cursor-pointer ${zoneRing(
                      'search'
                    )}`}
                  >
                    <Search className="w-3.5 h-3.5 text-sky-300" />
                    <span className="hidden sm:inline">Hledat</span>
                  </button>

                  {/* ZOBRAZENÍ ÚLOH (TASK VIEW) */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('taskview', e)}
                    title="Zobrazení úloh a virtuální plochy (Win + Tab)"
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer hover:bg-white/15 ${zoneRing(
                      'taskview'
                    )}`}
                  >
                    <Layers className="w-4 h-4 text-indigo-200" />
                  </button>

                  {/* PŘIPNUTÉ A BĚŽÍCÍ APLIKACE */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('taskbar-apps', e)}
                    title="Připnuté a běžící aplikace na liště"
                    className={`h-9 px-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer hover:bg-white/15 ${zoneRing(
                      'taskbar-apps'
                    )}`}
                  >
                    {/* Průzkumník (připnutý) */}
                    <div className="w-7 h-7 rounded-md flex items-center justify-center relative">
                      <Folder className="w-4 h-4 text-amber-300" />
                    </div>
                    {/* Poznámkový blok (běžící + aktivní) */}
                    <div className="w-7 h-7 rounded-md bg-white/15 flex items-center justify-center relative">
                      <FileText className="w-4 h-4 text-sky-300" />
                      <span className="absolute bottom-0.5 w-3.5 h-0.5 rounded-full bg-sky-400" />
                    </div>
                    {/* Terminál (běžící na pozadí) */}
                    <div className="w-7 h-7 rounded-md flex items-center justify-center relative">
                      <Terminal className="w-4 h-4 text-slate-200" />
                      <span className="absolute bottom-0.5 w-1.5 h-0.5 rounded-full bg-slate-300" />
                    </div>
                  </button>
                </div>

                {/* PRAVÁ SKUPINA: Tray, Rychlé nastavení, Hodiny, Zobrazit plochu */}
                <div className="flex items-center gap-1">
                  {/* SYSTEM TRAY */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('tray', e)}
                    title="Oznamovací oblast — skryté ikony na pozadí"
                    className={`w-7 h-8 rounded-lg flex items-center justify-center hover:bg-white/15 transition-all cursor-pointer ${zoneRing(
                      'tray'
                    )}`}
                  >
                    <ChevronUp className="w-4 h-4 text-white/80" />
                  </button>

                  {/* RYCHLÉ NASTAVENÍ */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('quick-settings', e)}
                    title="Rychlé nastavení — Wi-Fi, zvuk, baterie (Win + A)"
                    className={`h-8 px-2 rounded-lg flex items-center gap-1.5 hover:bg-white/15 transition-all cursor-pointer ${zoneRing(
                      'quick-settings'
                    )}`}
                  >
                    <Wifi className="w-3.5 h-3.5 text-white/90" />
                    <Volume2 className="w-3.5 h-3.5 text-white/90" />
                    <BatteryCharging className="w-3.5 h-3.5 text-emerald-300 hidden sm:block" />
                  </button>

                  {/* HODINY A CENTRUM OZNÁMENÍ */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('clock-notif', e)}
                    title="Hodiny, datum a Centrum oznámení (Win + N)"
                    className={`h-8 px-2 rounded-lg flex flex-col items-end justify-center leading-none hover:bg-white/15 transition-all cursor-pointer ${zoneRing(
                      'clock-notif'
                    )}`}
                  >
                    <span className="text-[10px] font-bold">10:42</span>
                    <span className="text-[9px] text-white/70">12. 10. 2026</span>
                  </button>

                  {/* PROUŽEK ZOBRAZIT PLOCHU */}
                  <button
                    type="button"
                    onClick={(e) => handleSelect('show-desktop', e)}
                    title="Zobrazit plochu (Win + D)"
                    aria-label="Zobrazit plochu"
                    className={`w-2.5 h-8 rounded-sm border-l border-white/25 hover:bg-white/30 transition-all cursor-pointer ${zoneRing(
                      'show-desktop'
                    )}`}
                  />
                </div>
              </div>
            )}
            </div>
          </div>
        </div>

        {/* INSPEKTOR VYBRANÉ ČÁSTI PLOCHY (VPRAVO) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="space-y-2 border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {selected.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-0.5 rounded-full border ${
                    selected.survivesExplorerCrash
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-purple-50 text-purple-700 border-purple-200'
                  }`}
                >
                  <Cpu className="w-3 h-3" />
                  {selected.process}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug">
                {selected.nameCz}
                <span className="block text-xs font-semibold text-slate-400 mt-0.5">
                  {selected.nameEn}
                </span>
              </h3>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold">
                <Keyboard className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span>{selected.shortcut}</span>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-medium">{selected.summary}</p>

            <ul className="space-y-1.5">
              {selected.details.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-900 leading-relaxed">
              <strong>Tip pro správce:</strong> {selected.adminTip}
            </p>
          </div>
        </div>
      </div>

      {/* RYCHLÝ PŘEHLED VŠECH 11 ČÁSTÍ */}
      <div>
        <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2.5">
          Rychlý výběr všech 11 částí plochy:
        </div>
        <div className="flex flex-wrap gap-2">
          {DESKTOP_HOTSPOTS.map((spot) => {
            const isSelected = spot.id === selectedId;
            const isDone = explored.includes(spot.id);
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  if (explorerCrashed && !spot.survivesExplorerCrash) {
                    setExplorerCrashed(false);
                  }
                  handleSelect(spot.id);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : isDone
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {isDone && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-emerald-600'}`}
                  />
                )}
                <span>{spot.nameCz}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
