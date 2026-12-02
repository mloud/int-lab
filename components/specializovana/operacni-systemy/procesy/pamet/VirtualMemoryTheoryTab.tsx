'use client';

import React, { useState } from 'react';
import {
  HardDrive,
  Cpu,
  Layers,
  AlertTriangle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { TheoryCard } from '../../souborove-systemy/FsShared';
import VirtualMemoryArchitectureDiagram from './VirtualMemoryArchitectureDiagram';

export default function VirtualMemoryTheoryTab() {
  const [showDeskAnalogy, setShowDeskAnalogy] = useState(false);

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* =========================================================================
          BLOK A: Proč nestačí jen fyzická RAM a proč paměť řežeme na dílky?
      ========================================================================= */}
      <TheoryCard
        icon={Layers}
        title="Proč nestačí jen fyzická RAM a proč paměť řežeme na dílky?"
        letter="A"
        tone="amber"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Kdyby musel každý proces ležet ve fyzické paměti <strong>RAM</strong> vcelku jako jeden velký blok, systém by okamžitě narazil na dva zásadní problémy:
        </p>

        {/* -------------------------------------------------------------
            PROBLÉM 1: KAPACITA (Pevná lišta bloků paměti)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-4 mb-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-black uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>1. Problém: V RAM není dostatek místa (Celková kapacita)</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-500">
              Celkem 4 bloky RAM (3 obsazené, 1 volný)
            </span>
          </div>

          {/* Horizontální paměť RAM - 4 propojené bloky */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Fyzická paměť RAM:
            </div>

            <div className="w-full max-w-3xl mx-auto grid grid-cols-4 border-4 border-slate-900 bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="border-r-4 border-slate-900 p-3 bg-slate-200/90 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-slate-900">Windows</span>
                <span className="text-[10px] font-mono text-slate-600">4 GB</span>
              </div>

              <div className="border-r-4 border-slate-900 p-3 bg-blue-100 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-blue-950">Chrome</span>
                <span className="text-[10px] font-mono text-blue-700">4 GB</span>
              </div>

              <div className="border-r-4 border-slate-900 p-3 bg-blue-100 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-blue-950">Chrome (záložky)</span>
                <span className="text-[10px] font-mono text-blue-700">4 GB</span>
              </div>

              <div className="p-3 bg-emerald-50/60 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-emerald-700">VOLNO</span>
                <span className="text-[10px] font-mono text-emerald-600">4 GB</span>
              </div>
            </div>
          </div>

          {/* Pokus o spuštění hry */}
          <div className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-xs font-bold text-rose-950">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-white rounded-lg border border-rose-200 font-mono text-rose-800 text-xs">
                Chci spustit: 3D_Hra.exe (potřebuje 2 bloky = 8 GB)
              </span>
            </div>
            <div className="text-rose-700 flex items-center gap-1.5 font-black text-xs uppercase">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>❌ Chyba: Volný je jen 1 blok (4 GB), hra se nevejde!</span>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------
            PROBLÉM 2: FRAGMENTACE (Pevná lišta bloků s mezerami)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-4 mb-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-black uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>2. Problém: V RAM sice místo je, ale není v jednom kuse (Fragmentace)</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-500">
              Celkem 4 bloky RAM (Volné jsou 2 bloky, ale oddělené!)
            </span>
          </div>

          {/* Horizontální paměť RAM - 4 bloky */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Fyzická paměť RAM:
            </div>

            <div className="w-full max-w-3xl mx-auto grid grid-cols-4 border-4 border-slate-900 bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="border-r-4 border-slate-900 p-3 bg-slate-200/90 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-slate-900">Windows</span>
                <span className="text-[10px] font-mono text-slate-600">4 GB</span>
              </div>

              <div className="border-r-4 border-slate-900 p-3 bg-emerald-50/60 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-emerald-700">VOLNO</span>
                <span className="text-[10px] font-mono text-emerald-600">4 GB</span>
              </div>

              <div className="border-r-4 border-slate-900 p-3 bg-indigo-100 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-indigo-950">Spotify</span>
                <span className="text-[10px] font-mono text-indigo-700">4 GB</span>
              </div>

              <div className="p-3 bg-emerald-50/60 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-emerald-700">VOLNO</span>
                <span className="text-[10px] font-mono text-emerald-600">4 GB</span>
              </div>
            </div>
          </div>

          {/* Pokus o spuštění hry v celku */}
          <div className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs font-bold text-amber-950">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-white rounded-lg border border-amber-200 font-mono text-amber-800 text-xs">
                Chci spustit: 3D_Hra.exe (potřebuje 2 bloky vedle sebe)
              </span>
            </div>
            <div className="text-amber-800 flex items-center gap-1.5 font-black text-xs uppercase">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>❌ Chyba: Volné jsou sice 2 bloky (8 GB), ale nejsou v kuse!</span>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------
            ŘEŠENÍ: ROZŘEZÁNÍ PROCESU NA STRÁNKY (STRÁNKOVÁNÍ)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-emerald-50/70 border-2 border-emerald-300 space-y-6">
          <div className="text-xs font-black uppercase tracking-wider text-emerald-950 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Řešení: Rozřezání procesu na stejné stránky (Stránkování / Paging)</span>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">
            Operační systém nedrží proces jako jeden velký neforemný balvan. Celý adresní prostor procesu rozseká na malé stejné kousky – <strong>stránky</strong> o pevné velikosti (nejčastěji <strong>4 KB</strong>):
          </p>

          {/* -------------------------------------------------------------
              SCHÉMA: BAREVNÉ ROZLOŽENÍ V RAM A NA DISKU
          ------------------------------------------------------------- */}
          <div className="p-6 rounded-2xl bg-white border-2 border-slate-300 shadow-xs space-y-5">
            <div className="text-xs font-black uppercase tracking-wider text-slate-800 text-center pb-2 border-b border-slate-200">
              Skutečnost v praxi: Části procesů leží v RAM nespojitě a zbytek odpočívá na disku!
            </div>

            {/* Dvě komponenty vedle sebe: Horizontální RAM a Velký Disk */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

              {/* VLEVO: Horizontální paměť RAM (8 sloupců z 12) */}
              <div className="lg:col-span-8 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                    Fyzická paměť RAM
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">
                    (nespojité rámce)
                  </span>
                </div>

                {/* Horizontální lišta RAM */}
                <div className="grid grid-cols-12 border-4 border-slate-900 bg-white rounded-xl overflow-hidden h-20 shadow-md">
                  {/* WORD 2x */}
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 0</span>
                  </div>
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 1</span>
                  </div>

                  {/* EXCEL 2x */}
                  <div className="border-r-2 border-slate-900 bg-rose-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">EXCEL</span>
                    <span className="text-[9px] font-mono text-rose-100">část 0</span>
                  </div>
                  <div className="border-r-2 border-slate-900 bg-rose-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">EXCEL</span>
                    <span className="text-[9px] font-mono text-rose-100">část 1</span>
                  </div>

                  {/* VOLNO */}
                  <div className="border-r-2 border-slate-300 bg-slate-50 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-slate-400">VOLNO</span>
                  </div>

                  {/* 3D GAME */}
                  <div className="border-r-2 border-slate-900 bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">3D GAME</span>
                    <span className="text-[9px] font-mono text-blue-100">část 0</span>
                  </div>

                  {/* WORD */}
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 2</span>
                  </div>

                  {/* VOLNO */}
                  <div className="border-r-2 border-slate-300 bg-slate-50 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-slate-400">VOLNO</span>
                  </div>

                  {/* EXCEL */}
                  <div className="border-r-2 border-slate-900 bg-rose-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">EXCEL</span>
                    <span className="text-[9px] font-mono text-rose-100">část 2</span>
                  </div>

                  {/* WORD */}
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 3</span>
                  </div>

                  {/* 3D GAME 2x */}
                  <div className="border-r-2 border-slate-900 bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">3D GAME</span>
                    <span className="text-[9px] font-mono text-blue-100">část 1</span>
                  </div>
                  <div className="bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">3D GAME</span>
                    <span className="text-[9px] font-mono text-blue-100">část 2</span>
                  </div>
                </div>
              </div>

              {/* VPRAVO: Velký magnetický DISK (4 sloupce z 12) */}
              <div className="lg:col-span-4 flex flex-col items-center space-y-2">
                <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                  DISK (pagefile.sys)
                </span>

                {/* Kruhový magnetický talíř disku */}
                <div className="relative w-44 h-44 rounded-full border-4 border-slate-900 bg-gradient-to-tr from-slate-100 via-slate-200 to-slate-300 shadow-md flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-4 border-slate-700 bg-slate-400 flex items-center justify-center shadow-inner">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-900"></div>
                  </div>

                  {/* Odložené části po obvodu */}
                  <div className="absolute top-2 left-6 px-2 py-0.5 rounded-md bg-amber-200 border-2 border-slate-900 text-[10px] font-black text-amber-950 rotate-[-15deg] shadow-xs">
                    WORD
                  </div>
                  <div className="absolute top-12 left-1 px-2 py-0.5 rounded-md bg-amber-200 border-2 border-slate-900 text-[10px] font-black text-amber-950 rotate-[-70deg] shadow-xs">
                    WORD
                  </div>

                  <div className="absolute top-2 right-6 px-2 py-0.5 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[15deg] shadow-xs">
                    3D GAME
                  </div>
                  <div className="absolute top-12 right-1 px-2 py-0.5 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[70deg] shadow-xs">
                    3D GAME
                  </div>
                  <div className="absolute top-24 right-2 px-2 py-0.5 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[110deg] shadow-xs">
                    3D GAME
                  </div>

                  <div className="absolute bottom-2 left-8 px-2 py-0.5 rounded-md bg-rose-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[20deg] shadow-xs">
                    EXCEL
                  </div>
                  <div className="absolute bottom-2 right-8 px-2 py-0.5 rounded-md bg-rose-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[-20deg] shadow-xs">
                    EXCEL
                  </div>
                </div>
              </div>

            </div>

            {/* LEGENDA S PLNÝMI NÁZVY */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-4 border-t border-slate-200 text-xs font-black uppercase tracking-wider">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-5 rounded-md bg-amber-200 border-2 border-slate-900 inline-block"></span>
                <span className="text-slate-900">WORD</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-5 rounded-md bg-rose-500 border-2 border-slate-900 inline-block"></span>
                <span className="text-slate-900">EXCEL</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-5 rounded-md bg-blue-500 border-2 border-slate-900 inline-block"></span>
                <span className="text-slate-900">3D GAME</span>
              </div>
            </div>

            <div className="text-center text-xs text-slate-600 font-medium">
              💡 <em>Vidíš to na vlastní oči: Jednotlivé části programu (např. <strong>3D GAME</strong>) jsou v RAM rozházené na přeskáčku v různých rámcích a zbytek čeká na disku!</em>
            </div>
          </div>
        </div>
      </TheoryCard>

      {/* =========================================================================
          BLOK B: Postupně odkrývaná architektura (Proces ➔ Překladová tabulka ➔ RAM & Disk)
      ========================================================================= */}
      <TheoryCard
        icon={Cpu}
        title="Virtuální paměť a Překladová tabulka"
        letter="B"
        tone="indigo"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Zde vidíš konkrétní příklad procesu <strong>3D_Hra.exe</strong>. Prozkoumej postupně krok za krokem, jak proces vidí svou paměť, jak funguje překladová tabulka a kde data reálně leží:
        </p>

        <div className="mb-6">
          <VirtualMemoryArchitectureDiagram />
        </div>

        {/* Velké tlačítko nápovědy: Analogie pracovního stolu a šuplíku */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => setShowDeskAnalogy((prev) => !prev)}
            className="w-full p-4 rounded-2xl bg-amber-50 hover:bg-amber-100/80 border-2 border-amber-300 transition-all flex items-center justify-between gap-4 text-left shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-black text-amber-950">
                  💡 Chceš si to představit jednoduše? Ukázat analogii: Malý stůl (RAM) a velký šuplík (Disk)
                </div>
                <div className="text-xs text-amber-800 font-medium">
                  Klikni pro jednoduché vysvětlení, jak spolupracuje RAM, disk a tabulka stránek
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900 shrink-0">
              <span>{showDeskAnalogy ? 'Skrýt nápovědu' : 'Zobrazit nápovědu'}</span>
              {showDeskAnalogy ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          {showDeskAnalogy && (
            <div className="mt-3 p-5 rounded-2xl bg-amber-50/60 border-2 border-amber-200 space-y-3 animate-in fade-in duration-300">
              <p className="text-sm text-slate-700 leading-relaxed">
                Představ si, že se učíš z <strong>velkého šanonu (programu)</strong>, který má 100 listů papíru, ale máš před sebou jen <strong>maličký pracovní stůl</strong>, na který se vejdou jen <strong>2 listy najednou</strong>:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div className="font-black text-amber-950">1. Pracovní stůl = Fyzická RAM</div>
                  <p className="text-slate-600 leading-relaxed">
                    Na stole máš vyložené jen ty <strong>2 listy (stránky)</strong>, ze kterých právě teď čteš. Čtení ze stolu je okamžité.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div className="font-black text-amber-950">2. Šuplík pod stolem = Disk (SSD)</div>
                  <p className="text-slate-600 leading-relaxed">
                    Zbylých <strong>98 listů</strong>, které teď nepotřebuješ, odpočívá v šuplíku (<code className="font-mono">pagefile.sys</code>), aby nezabíraly místo na stole.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div className="font-black text-amber-950">3. Obsah šanonu = Tabulka stránek</div>
                  <p className="text-slate-600 leading-relaxed">
                    Seznam, ve kterém je u každého listu napsáno: <em>„List #1 je na stole vlevo, List #3 je v šuplíku.“</em>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>


      </TheoryCard>

      {/* =========================================================================
          BLOK C: Výpadek stránky (Page Fault)
      ========================================================================= */}
      <TheoryCard
        icon={HardDrive}
        title="Co se stane, když data chybí v RAM? (Page Fault)"
        letter="C"
        tone="emerald"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Hráč dohrál Level 1 a hra potřebuje <strong>Stránku 2: Level 2</strong>. Ta má ale v tabulce <strong>Present = 0</strong> (leží na disku). Co operační systém udělá?
        </p>

        {/* 3 jednoduché kroky za sebou */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div className="p-4 rounded-2xl bg-rose-50/70 border-2 border-rose-200 text-left space-y-1.5">
            <div className="text-xs font-black text-rose-900 uppercase flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">1</span>
              <span>Výpadek (Page Fault)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Procesor zjistí, že data nejsou v RAM. Okamžitě hru pozastaví a předá řízení operačnímu systému.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 text-left space-y-1.5">
            <div className="text-xs font-black text-amber-900 uppercase flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">2</span>
              <span>Načtení z disku do RAM</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              OS najde <em>Level 2</em> na disku (<code className="font-mono text-amber-900 font-bold">pagefile.sys</code>) a zkopíruje ho do volného rámce v RAM.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 text-left space-y-1.5">
            <div className="text-xs font-black text-emerald-900 uppercase flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">3</span>
              <span>Přepsání tabulky a start</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              V tabulce se změní <strong>Present na 1</strong> s novým číslem rámce. Hra se odbrzdí a pokračuje dále.
            </p>
          </div>
        </div>

        {/* Stručný praktický závěr */}
        <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-300 text-xs text-slate-700 leading-relaxed text-left flex items-start gap-2.5">
          <span className="text-base shrink-0">⚠️</span>
          <span>
            <strong>Proč se počítač s malou RAM seká?</strong> RAM je tisíckrát rychlejší než disk. Když RAM dojde, počítač tráví všechen čas neustálým kopírováním stránek mezi RAM a diskem (tzv. <em>Thrashing</em>).
          </span>
        </div>
      </TheoryCard>
    </div>
  );
}
