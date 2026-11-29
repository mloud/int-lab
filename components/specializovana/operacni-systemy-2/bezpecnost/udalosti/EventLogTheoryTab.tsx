'use client';

import React from 'react';
import {
  Sparkles,
  ArrowRight,
  AppWindow,
  Cpu,
  ShieldAlert,
  Info,
  AlertTriangle,
  XCircle,
  OctagonAlert,
  KeyRound,
  Clock,
  FileSearch,
  Lock,
  Monitor,
  Network,
  Laptop,
  Layers,
  Bug,
} from 'lucide-react';
import {
  SECURITY_EVENT_IDS,
  SYSTEM_EVENT_IDS,
} from './eventLogTheoryData';

const TOP_EVENT_IDS = [
  ...SECURITY_EVENT_IDS.filter((e) => e.isKey).map((e) => ({
    ...e,
    protocol: 'Zabezpečení',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
  })),
  ...SYSTEM_EVENT_IDS.filter((e) => e.isKey).map((e) => ({
    ...e,
    protocol: 'Systém',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
  })),
];

export default function EventLogTheoryTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* =====================================================================
          ÚVOD: ČERNÁ SKŘÍŇKA OS (NAVÁZÁNÍ NA BZ2 & BZ3)
          ===================================================================== */}
      <div className="p-5 sm:p-6 bg-blue-50/90 rounded-3xl border-2 border-blue-200/80 space-y-4">
        <div className="flex items-center gap-2 text-blue-900 font-black text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-blue-600" />
          Černá skříňka operačního systému
        </div>

        {/* Vizuální hierarchie: menší kontext po stranách, velký centrální fokus */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 text-xs">
          {/* Levý menší kontext */}
          <div className="md:w-48 shrink-0 p-2.5 bg-white/80 rounded-2xl border border-blue-200/80 text-center opacity-85">
            <div className="font-bold text-slate-700 text-xs">Správa procesů</div>
            <div className="text-[10px] text-slate-500">Co běží <strong>teď</strong></div>
          </div>

          <ArrowRight className="w-4 h-4 text-blue-400 self-center rotate-90 md:rotate-0 shrink-0 hidden md:block" />

          {/* Centrální dominantní rámeček */}
          <div className="flex-1 p-5 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl shadow-lg ring-4 ring-blue-200/80 text-center space-y-1">
            <div className="text-lg sm:text-xl font-black tracking-tight">
              Žurnál událostí (Černá skříňka OS)
            </div>
            <div className="text-xs sm:text-sm text-blue-100 font-medium">
              Co se v počítači stalo <strong className="text-white underline decoration-blue-300">v minulosti</strong> — i když u něj nikdo neseděl
            </div>
          </div>

          <ArrowRight className="w-4 h-4 text-blue-400 self-center rotate-90 md:rotate-0 shrink-0 hidden md:block" />

          {/* Pravý menší kontext */}
          <div className="md:w-48 shrink-0 p-2.5 bg-white/80 rounded-2xl border border-blue-200/80 text-center opacity-85">
            <div className="font-bold text-slate-700 text-xs">Registr &amp; Persistence</div>
            <div className="text-[10px] text-slate-500">Co se spustí <strong>po restartu</strong></div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 1: TŘI HLAVNÍ PROTOKOLY (VIZUÁLNÍ TOK + 3 KARTY)
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              1. Tři hlavní protokoly systému Windows
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Služba Windows Event Log třídí události podle jejich původu do samostatných protokolů
            </p>
          </div>
        </div>

        {/* Kompaktní schéma toku */}
        <div className="max-w-xl mx-auto p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-center gap-2 text-xs font-bold text-slate-700">
          <span className="px-3 py-1.5 bg-white rounded-lg border border-slate-300">Akce / Chyba v OS</span>
          <ArrowRight className="w-4 h-4 text-indigo-500 shrink-0" />
          <span className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg">Služba eventlog</span>
          <ArrowRight className="w-4 h-4 text-indigo-500 shrink-0" />
          <span className="px-3 py-1.5 bg-white rounded-lg border border-slate-300">3 hlavní protokoly</span>
        </div>

        {/* 3 karty protokolů */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Aplikace */}
          <div className="p-5 bg-amber-50/50 rounded-2xl border-2 border-amber-200 flex flex-col justify-between gap-3.5">
            <div className="flex items-center gap-2 font-black text-base text-amber-950">
              <AppWindow className="w-5 h-5 text-amber-600 shrink-0" /> Aplikace (Application)
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-amber-300 font-mono text-xs text-slate-800 space-y-1.5">
              <div className="font-sans font-black text-xs uppercase tracking-wider text-amber-700">
                Běžné programy
              </div>
              <div>• chrome.exe — pád</div>
              <div>• winword.exe — zamrznutí</div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Chyby, pády a hlášení běžných aplikací třetích stran.
            </p>
          </div>

          {/* Systém */}
          <div className="p-5 bg-blue-50/50 rounded-2xl border-2 border-blue-200 flex flex-col justify-between gap-3.5">
            <div className="flex items-center gap-2 font-black text-base text-blue-950">
              <Cpu className="w-5 h-5 text-blue-600 shrink-0" /> Systém (System)
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-blue-300 font-mono text-xs text-slate-800 space-y-1.5">
              <div className="font-sans font-black text-xs uppercase tracking-wider text-blue-700">
                Jádro, HW &amp; Služby
              </div>
              <div>• Start / BSOD / Výpadek</div>
              <div>• Ovladače &amp; nové služby</div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Události jádra Windows, hardware, ovladačů a systémových služeb.
            </p>
          </div>

          {/* Zabezpečení */}
          <div className="p-5 bg-rose-50/50 rounded-2xl border-2 border-rose-200 flex flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-black text-base text-rose-950">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" /> Zabezpečení (Security)
              </span>
              <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded text-[11px] font-black uppercase flex items-center gap-1 shrink-0">
                <Lock className="w-3 h-3" /> Admin
              </span>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-rose-300 font-mono text-xs text-slate-800 space-y-1.5">
              <div className="font-sans font-black text-xs uppercase tracking-wider text-rose-700">
                Bezpečnostní audit
              </div>
              <div>• Přihlášení / Brute-force</div>
              <div>• Účty, práva, mazání logu</div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Audit přihlašování a změn oprávnění. Otevření vyžaduje práva správce.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed px-1">
          <strong>Doplňkové protokoly:</strong> <em>Nastavení (Setup)</em> pro aktualizace Windows a složka{' '}
          <em>Protokoly aplikací a služeb</em> (např. Microsoft Defender, Plánovač úloh).
        </p>
      </div>

      {/* =====================================================================
          PILÍŘ 2: ÚROVNĚ ZÁVAŽNOSTI & ANATOMIE UDÁLOSTI
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 font-black flex items-center justify-center shrink-0">
            <FileSearch className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              2. Úrovně závažnosti &amp; Anatomie záznamu
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Jak rychle odlišit běžný šum od skutečného problému a co číst v detailu události
            </p>
          </div>
        </div>

        {/* Dvě jasně oddělené škály: Systém/Aplikace (závažnost) vs. Zabezpečení (audit) */}
        <div className="space-y-3">
          {/* A) Protokoly Systém a Aplikace — 4 stupně závažnosti */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 px-1">
              Protokoly Systém &amp; Aplikace (stupeň závažnosti: od běžného chodu po pád)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-1">
                <Info className="w-4 h-4 text-blue-500 mx-auto" />
                <div className="font-black text-slate-800 text-xs">Informace</div>
                <div className="text-[11px] text-slate-500">Běžný provoz (~95 % záznamů)</div>
              </div>
              <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200 text-center space-y-1">
                <AlertTriangle className="w-4 h-4 text-amber-600 mx-auto" />
                <div className="font-black text-amber-900 text-xs">Upozornění</div>
                <div className="text-[11px] text-amber-800">Ještě běží, ale hrozí problém</div>
              </div>
              <div className="p-3 bg-rose-50/70 rounded-xl border border-rose-200 text-center space-y-1">
                <XCircle className="w-4 h-4 text-rose-600 mx-auto" />
                <div className="font-black text-rose-900 text-xs">Chyba</div>
                <div className="text-[11px] text-rose-800">Program nebo služba selhala</div>
              </div>
              <div className="p-3 bg-red-100/70 rounded-xl border border-red-300 text-center space-y-1">
                <OctagonAlert className="w-4 h-4 text-red-700 mx-auto" />
                <div className="font-black text-red-950 text-xs">Kritická</div>
                <div className="text-[11px] text-red-800">Pád celého OS / BSOD</div>
              </div>
            </div>
          </div>

          {/* B) Protokol Zabezpečení — 2 stavy auditu */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-black uppercase tracking-wider text-indigo-700 px-1">
              Protokol Zabezpečení (neřeší pády, ale zda byla akce povolena nebo zamítnuta)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200 flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-black text-emerald-950 text-xs">Úspěšný audit (Audit Success)</div>
                  <div className="text-[11px] text-emerald-800">Akce byla povolena — např. správné heslo (<code>4624</code>)</div>
                </div>
              </div>
              <div className="p-3 bg-rose-50/70 rounded-xl border border-rose-200 flex items-center gap-3">
                <KeyRound className="w-5 h-5 text-rose-600 shrink-0" />
                <div>
                  <div className="font-black text-rose-950 text-xs">Neúspěšný audit (Audit Failure)</div>
                  <div className="text-[11px] text-rose-800">Akce byla zamítnuta — např. špatné heslo (<code>4625</code>)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vizuální rámeček detailu události + Logon Types */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Ukázka záznamu */}
          <div className="lg:col-span-7 bg-slate-900 text-slate-100 rounded-2xl border-2 border-slate-700 overflow-hidden font-mono text-[11px]">
            <div className="px-3.5 py-2 bg-slate-800 border-b border-slate-700 flex items-center justify-between text-[10px]">
              <span className="font-bold text-rose-400">🔐 Audit Failure — Protokol: Zabezpečení</span>
              <span className="text-slate-400">eventvwr.msc</span>
            </div>
            <div className="p-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span><span className="text-slate-400">Čas:</span> <strong className="text-white">29.11. 02:14:08</strong></span>
                <span className="px-2 py-0.5 bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded font-bold">
                  Event ID: 4625
                </span>
              </div>
              <div><span className="text-slate-400">Cílový účet:</span> <strong className="text-amber-300">Administrator</strong></div>
              <div><span className="text-slate-400">Zdrojová IP:</span> <strong className="text-cyan-300">192.168.1.44</strong></div>
              <div><span className="text-slate-400">Typ přihlášení (Logon Type):</span> <strong className="text-emerald-300">10 (RDP)</strong></div>
              <div className="pt-1.5 border-t border-slate-800 text-[10px] text-slate-400 font-sans">
                ➔ Okamžitě víme <strong>KDY</strong>, <strong>CO</strong> (ID), <strong>KDO</strong>, <strong>ODKUD</strong> (IP) a <strong>JAK</strong> (Typ).
              </div>
            </div>
          </div>

          {/* Typ přihlášení */}
          <div className="lg:col-span-5 p-4 bg-slate-50 rounded-2xl border-2 border-slate-200 flex flex-col justify-between gap-2 text-xs">
            <div className="font-black text-slate-900 text-xs uppercase tracking-wider">
              Typ přihlášení (Logon Type)
            </div>
            <div className="space-y-2">
              <div className="p-2 bg-white rounded-xl border border-slate-200 flex items-center gap-2.5">
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-mono font-black rounded">Typ 2</span>
                <Laptop className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="text-[11px] text-slate-700"><strong>Lokálně</strong> — fyzicky u klávesnice PC</span>
              </div>
              <div className="p-2 bg-white rounded-xl border border-slate-200 flex items-center gap-2.5">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-mono font-black rounded">Typ 3</span>
                <Network className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="text-[11px] text-slate-700"><strong>Síťové</strong> — např. přístup ke sdílené složce</span>
              </div>
              <div className="p-2 bg-white rounded-xl border border-slate-200 flex items-center gap-2.5">
                <span className="px-2 py-0.5 bg-rose-100 text-rose-800 font-mono font-black rounded">Typ 10</span>
                <Monitor className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="text-[11px] text-slate-700"><strong>Vzdálená plocha (RDP)</strong> — přes síť</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 3: TOP 5 KLÍČOVÝCH EVENT ID PRO SPRÁVCE
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 font-black flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              3. TOP 5 klíčových Event ID pro správce
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Pět nejdůležitějších kódů, se kterými se při kontrole bezpečnosti setkáte nejčastěji
            </p>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-slate-200 overflow-hidden divide-y divide-slate-100">
          {TOP_EVENT_IDS.map((item) => (
            <div
              key={item.id}
              className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 bg-white hover:bg-slate-50/80 transition-colors text-xs"
            >
              <div className="flex items-center gap-2 sm:w-40 shrink-0">
                <code className="font-mono font-black text-xs text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-300">
                  {item.id}
                </code>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-black uppercase border ${item.badgeClass}`}
                >
                  {item.protocol}
                </span>
              </div>
              <div className="font-bold text-slate-900 sm:w-48 shrink-0">
                {item.name}
              </div>
              <div className="text-slate-600 leading-relaxed">{item.meaning}</div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500 px-1">
          <strong>Tip:</strong> Kompletní referenční tabulku dalších Event ID (odhlášení, založení/zamčení účtu, pády aplikací, BSOD) najdete připravenou v <em>Praktickém listu</em>.
        </p>
      </div>

      {/* =====================================================================
          PILÍŘ 4: JAK V ŽURNÁLU VYSTOPOVAT MALWARE (4 KROKY V RÁMEČCÍCH)
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-black flex items-center justify-center shrink-0">
            <Bug className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              4. Jak v žurnálu vystopovat malware
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Event Log není antivirus (útok nezastaví), ale odhalí stopu každého kroku útočníka
            </p>
          </div>
        </div>

        {/* 4 propojené rámečky průběhu útoku */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Krok 1: Průnik */}
          <div className="p-4 bg-rose-50/50 rounded-2xl border-2 border-rose-200 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-rose-800">
                1. Průnik
              </span>
              <code className="px-2 py-0.5 bg-white border border-rose-300 rounded-md font-mono text-xs font-black text-rose-900">
                4625 ➔ 4624
              </code>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Desítky chybných hesel ze stejné IP (brute-force) a nakonec jedno úspěšné přihlášení.
            </p>
          </div>

          {/* Krok 2: Zahnízdění */}
          <div className="p-4 bg-blue-50/50 rounded-2xl border-2 border-blue-200 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-blue-800">
                2. Zahnízdění
              </span>
              <code className="px-2 py-0.5 bg-white border border-blue-300 rounded-md font-mono text-xs font-black text-blue-900">
                7045
              </code>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Malware nainstaluje novou službu z podezřelé složky (<code>%TEMP%</code> / <code>%AppData%</code>), aby přežil restart.
            </p>
          </div>

          {/* Krok 3: Zadní vrátka */}
          <div className="p-4 bg-amber-50/50 rounded-2xl border-2 border-amber-200 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-800">
                3. Zadní vrátka
              </span>
              <code className="px-2 py-0.5 bg-white border border-amber-300 rounded-md font-mono text-xs font-black text-amber-900">
                4720
              </code>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Útočník si založí vlastní tajný účet, aby se mohl do systému kdykoliv vrátit.
            </p>
          </div>

          {/* Krok 4: Zametení stop */}
          <div className="p-4 bg-red-50/70 rounded-2xl border-2 border-red-300 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-red-900">
                4. Zametení stop
              </span>
              <code className="px-2 py-0.5 bg-white border border-red-400 rounded-md font-mono text-xs font-black text-red-900">
                1102
              </code>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pokus o smazání bezpečnostního logu — samotný záznam <code>1102</code> ale útok okamžitě prozradí.
            </p>
          </div>
        </div>

        {/* Propojení se zálohováním */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-sm text-slate-700 leading-relaxed">
          💡 <strong>Proč je to klíčové po útoku:</strong> Z časové osy zjistíme přesný <strong>čas nákazy</strong> — díky tomu víme, ze kterého dne můžeme bezpečně obnovit čistou zálohu.
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 5: KORELACE UDÁLOSTÍ (PLANÝ POPLACH VS. SKUTEČNÝ ÚTOK)
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
            <Network className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              5. Korelace událostí: Planý poplach vs. Skutečný útok
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Jedna událost sama o sobě většinou nic neznamená — útok odhalí až spojení více stop v čase
            </p>
          </div>
        </div>

        <div className="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-200 text-sm text-indigo-950 leading-relaxed">
          <strong>Korelace událostí</strong> = spojování souvisejících záznamů podle <strong>času, uživatelského účtu nebo IP adresy</strong> do jednoho příběhu.
        </div>

        <div className="space-y-3.5">
          {/* Korelace 1: Brute-force průnik */}
          <div className="rounded-2xl border-2 border-slate-200 overflow-hidden">
            <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 font-black text-xs uppercase tracking-wider text-slate-700">
              Příklad A: Brute-force průnik do systému
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {/* Planý poplach */}
              <div className="md:col-span-4 p-4 bg-slate-50/70 space-y-1.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  ⚪ Běžné (planý poplach)
                </div>
                <div className="font-mono text-xs font-black text-slate-800">1× 4625</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Uživatel se jednou překlepl v hesle.
                </p>
              </div>
              {/* Nebezpečná korelace */}
              <div className="md:col-span-8 p-4 bg-rose-50/50 space-y-2">
                <div className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                  🔴 Nebezpečná korelace (Incident!)
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-black">
                  <span className="px-2 py-1 bg-white border border-rose-300 rounded-lg text-rose-900">
                    50× 4625 <span className="font-sans font-normal text-[10px] text-slate-500">(stejná IP)</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="px-2 py-1 bg-white border border-rose-300 rounded-lg text-rose-900">
                    4624 <span className="font-sans font-normal text-[10px] text-slate-500">(stejná IP)</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="px-2 py-1 bg-rose-600 text-white rounded-lg">
                    4672 <span className="font-sans font-normal text-[10px] text-rose-100">(admin)</span>
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Útočník hádal heslo, prolomil ho a okamžitě získal správcovská oprávnění.
                </p>
              </div>
            </div>
          </div>

          {/* Korelace 2: Zadní vrátka + Admin + Smazání logu */}
          <div className="rounded-2xl border-2 border-slate-200 overflow-hidden">
            <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 font-black text-xs uppercase tracking-wider text-slate-700">
              Příklad B: Zadní vrátka (tajný správce) &amp; zametání stop
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {/* Planý poplach */}
              <div className="md:col-span-4 p-4 bg-slate-50/70 space-y-1.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  ⚪ Běžné (planý poplach)
                </div>
                <div className="font-mono text-xs font-black text-slate-800">4720 (v 9:00)</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Správce v pracovní době založil běžný účet novému kolegovi.
                </p>
              </div>
              {/* Nebezpečná korelace */}
              <div className="md:col-span-8 p-4 bg-rose-50/50 space-y-2">
                <div className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                  🔴 Nebezpečná korelace (Incident!)
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-black">
                  <span className="px-2 py-1 bg-white border border-rose-300 rounded-lg text-rose-900">
                    4720 <span className="font-sans font-normal text-[10px] text-slate-500">(nový účet)</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="px-2 py-1 bg-white border border-rose-300 rounded-lg text-rose-900">
                    4732 <span className="font-sans font-normal text-[10px] text-slate-500">(skupina Administrators)</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="px-2 py-1 bg-rose-600 text-white rounded-lg">
                    1102 <span className="font-sans font-normal text-[10px] text-rose-100">(smazání logu)</span>
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Útočník si založil tajný účet, přidal ho do skupiny správců a vzápětí smazal bezpečnostní log, aby po sobě zahladil stopy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info lišta na závěr: Jak nástroj spustit ve Windows */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
        <div className="flex flex-wrap items-center gap-2">
          <Info className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="font-bold text-slate-800">Kde Prohlížeč událostí najdete:</span>
          <code className="px-2 py-0.5 bg-white rounded-lg border border-slate-300 font-mono font-bold text-slate-900">
            Win + R ➔ eventvwr.msc
          </code>
          <span className="text-slate-500">nebo</span>
          <code className="px-2 py-0.5 bg-white rounded-lg border border-slate-300 font-mono font-bold text-slate-900">
            Win + X ➔ Prohlížeč událostí
          </code>
        </div>
        <div className="text-xs text-slate-500">
          Služba na pozadí: <code className="font-mono font-bold text-slate-700">eventlog</code> (<code>.evtx</code>)
        </div>
      </div>
    </div>
  );
}
