'use client';

import React, { useState, useEffect } from 'react';
import {
  Download,
  Trash2,
  CheckCircle2,
  Monitor,
  AlertTriangle,
} from 'lucide-react';
import { VirtualMemoryWorksheetAnswers } from './VirtualMemoryTypes';
import { exportVirtualMemoryWord } from './VirtualMemoryWordExport';

const STORAGE_KEY = 'intlab_worksheet_virtual_memory_v1';

export default function VirtualMemoryLabTab() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<VirtualMemoryWorksheetAnswers>({});
  const [saveStatus, setSaveStatus] = useState<string>('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.studentName) setStudentName(data.studentName);
        if (data.answers) setAnswers(data.answers);
      }
    } catch (e) {
      console.error('Chyba při načítání protokolu virtuální paměti:', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ studentName, answers }));
      setSaveStatus('Uloženo');
      const timer = setTimeout(() => setSaveStatus(''), 2000);
      return () => clearTimeout(timer);
    } catch (e) {
      console.error('Chyba při ukládání protokolu virtuální paměti:', e);
    }
  }, [studentName, answers]);

  const handleAnswerChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearAll = () => {
    if (confirm('Opravdu chcete smazat všechny zadané odpovědi v tomto protokolu?')) {
      setStudentName('');
      setAnswers({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* -------------------------------------------------------------
          HORNÍ HLAVIČKA: JMÉNO STUDENTA A AKČNÍ LIŠTA
      ------------------------------------------------------------- */}
      <div className="p-5 bg-slate-50/90 rounded-3xl border-2 border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="w-full md:w-auto flex-1">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-1.5">
            Jméno a příjmení studenta
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Zadejte své jméno a příjmení..."
            className="w-full max-w-md px-4 py-2 rounded-xl border-2 border-slate-300 text-slate-900 font-bold focus:border-indigo-600 focus:outline-none transition-colors shadow-xs text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          {saveStatus && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {saveStatus}
            </span>
          )}

          <button
            onClick={() => exportVirtualMemoryWord(studentName, answers)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exportovat do Wordu (.doc)</span>
          </button>

          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-3.5 py-2.5 text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-xl transition-colors text-xs font-bold cursor-pointer"
            title="Smazat všechny odpovědi"
          >
            <Trash2 className="w-4 h-4" />
            <span>Vymazat</span>
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------
          ÚLOHA 1: FYZICKÁ RAM A CELKOVÁ VIRTUÁLNÍ PAMĚŤ (WINDOWS 11)
      ------------------------------------------------------------- */}
      <div className="p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-sm">
              1
            </div>
            <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
              Fyzická RAM vs. Celková virtuální paměť (Správce úloh)
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200">
            Průzkum & Odečet
          </span>
        </div>

        {/* Zadání s definicí "Potvrzeno" */}
        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2 text-xs text-blue-950 leading-relaxed">
          <div className="font-bold flex items-center gap-1.5 text-blue-900">
            <Monitor className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Postup: Stiskni <kbd className="px-1.5 py-0.5 rounded bg-white border border-blue-300 font-mono font-bold">Ctrl + Shift + Esc</kbd> &rarr; záložka <strong>Výkon</strong> &rarr; <strong>Paměť</strong>.</span>
          </div>
          <div className="p-3 bg-white/90 rounded-xl border border-blue-200 font-medium">
            💡 <strong>Co znamená hodnota „Potvrzeno“ (Committed)?</strong><br />
            <strong>Je to slib virtuální paměti, který Windows dal běžícím programům:</strong> např. <span className="font-mono font-black text-blue-700">24,8 GB / 33,9 GB</span>.<br />
            • <strong>První číslo (24,8 GB):</strong> Kolik paměti je programům reálně slíbeno.<br />
            • <strong>Druhé číslo (33,9 GB):</strong> Celkové množství virtuální paměti: <code className="font-mono font-bold">Fyzická RAM + swap (pagefile.sys)</code>.
          </div>
        </div>

        {/* 2 hlavní cíle: Fyzická RAM a Celková virtuální paměť */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="text-xs font-black uppercase text-slate-800 block">
              1. Celkové množství fyzické RAM v PC:
            </label>
            <p className="text-[11px] text-slate-500 leading-tight">
              Najdeš vpravo nahoře nad grafem (např. 16,0 GB nebo 32,0 GB).
            </p>
            <input
              type="text"
              value={answers['t1_physical_ram'] || ''}
              onChange={(e) => handleAnswerChange('t1_physical_ram', e.target.value)}
              placeholder="např. 32,0 GB"
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 font-mono font-bold text-slate-900 text-sm focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="text-xs font-black uppercase text-slate-800 block">
              2. Celkové množství virtuální paměti (RAM + swap):
            </label>
            <p className="text-[11px] text-slate-500 leading-tight">
              To je <strong>druhé číslo</strong> za lomítkem u položky <em>Potvrzeno</em> (např. 33,9 GB).
            </p>
            <input
              type="text"
              value={answers['t1_virtual_memory'] || ''}
              onChange={(e) => handleAnswerChange('t1_virtual_memory', e.target.value)}
              placeholder="např. 33,9 GB"
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 font-mono font-bold text-slate-900 text-sm focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>
        </div>

        {/* Stručný dopočet swapu */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="font-medium">
            <strong>Rozdíl (Swap na disku):</strong> Virtuální paměť mínus Fyzická RAM = odhadovaná velikost souboru <code className="font-mono font-bold text-slate-900">pagefile.sys</code>.
          </div>
          <div className="w-full sm:w-48 shrink-0">
            <input
              type="text"
              value={answers['t1_swap_diff'] || ''}
              onChange={(e) => handleAnswerChange('t1_swap_diff', e.target.value)}
              placeholder="např. cca 2,4 GB"
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------
          ÚLOHA 2: EXPERIMENT A – ALOKACE 3 GB ZA 10 SEKUND
      ------------------------------------------------------------- */}
      <div className="p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-sm">
              2
            </div>
            <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
              Experiment A: Alokace 3 GB za 10 sekund
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold border border-indigo-200">
            Řízená zátěž
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-1.5 text-xs text-indigo-950 leading-relaxed">
          <div className="font-bold flex items-center gap-1.5 text-indigo-900">
            <Monitor className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Postup experimentu:</span>
          </div>
          <ol className="list-decimal list-inside space-y-1 pl-1">
            <li>Spusť konzolovou aplikaci a připni ji na levou polovinu obrazovky (<kbd className="px-1.5 py-0.5 rounded bg-white border border-indigo-300 font-mono font-bold">Win + ←</kbd>).</li>
            <li>Na pravou polovinu obrazovky (<kbd className="px-1.5 py-0.5 rounded bg-white border border-indigo-300 font-mono font-bold">Win + →</kbd>) otevři Správce úloh na záložce <strong>Výkon ➔ Paměť</strong>.</li>
            <li>V aplikaci zadej parametry:
              <span className="block pl-4 font-mono font-bold text-indigo-900">
                Cílová alokace (MB): 3072 &nbsp;|&nbsp; Doba náběhu (s): 10
              </span>
            </li>
            <li>Potvrď a sleduj, jak program v 16MB blocích a 4KB stránkách plní paměť.</li>
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              Konečný Working Set procesu (fyzická RAM v MB ze snapshotu):
            </label>
            <input
              type="text"
              value={answers['t2_workingset'] || ''}
              onChange={(e) => handleAnswerChange('t2_workingset', e.target.value)}
              placeholder="např. cca 3 072 MB"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              Virtual Memory procesu (virtuální prostor v MB):
            </label>
            <input
              type="text"
              value={answers['t2_virtual'] || ''}
              onChange={(e) => handleAnswerChange('t2_virtual', e.target.value)}
              placeholder="např. cca 3 100 MB"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-bold text-slate-700">
              O kolik se ve Správci úloh zvedla položka „Potvrzeno“ (první číslo před lomítkem)?
            </label>
            <input
              type="text"
              value={answers['t2_committed_delta'] || ''}
              onChange={(e) => handleAnswerChange('t2_committed_delta', e.target.value)}
              placeholder="např. vzrostla přesně o cca +3,0 GB (např. z 24,8 na 27,8 GB)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-bold text-slate-700">
              Co se stalo po stisku ENTER pro uvolnění paměti?
            </label>
            <input
              type="text"
              value={answers['t2_release_effect'] || ''}
              onChange={(e) => handleAnswerChange('t2_release_effect', e.target.value)}
              placeholder="např. paměť se uvolnila, graf ve Správci úloh okamžitě spadl o 3 GB dolů"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-indigo-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------
          ÚLOHA 3: EXTRÉMNÍ TEST B – POKUS O ALOKACI MAXIMA 32 GB
      ------------------------------------------------------------- */}
      <div className="p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-black text-sm">
              3
            </div>
            <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
              Extrémní test B: Pokus o alokaci maxima 32 GB za 10 sekund
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold border border-rose-200">
            Zátěž na doraz
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs text-rose-950 leading-relaxed">
          <div className="font-bold flex items-center gap-1.5 text-rose-900">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>Postup extrémního testu:</span>
          </div>
          <ol className="list-decimal list-inside space-y-1 pl-1">
            <li>Spusť aplikaci znovu a zadej maximální hodnotu:
              <span className="block pl-4 font-mono font-bold text-rose-900">
                Cílová alokace (MB): 32768 &nbsp;|&nbsp; Doba náběhu (s): 10
              </span>
            </li>
            <li>Stiskni ENTER a pečlivě sleduj chování konzole i Správce úloh.</li>
          </ol>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800">
              A. Průběh alokace: Podařilo se programu alokovat celých 32 768 MB (32 GB)? Kolik MB se stihlo alokovat?
            </label>
            <input
              type="text"
              value={answers['t3_allocated_result'] || ''}
              onChange={(e) => handleAnswerChange('t3_allocated_result', e.target.value)}
              placeholder="např. Ne, alokace se zastavila po cca 8 500 MB..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-rose-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800">
              B. Co přesně se stalo v systému a v programu? (Pád s chybou OutOfMemoryException, systémové varování, extrémní zásek?)
            </label>
            <textarea
              rows={2}
              value={answers['t3_error_behavior'] || ''}
              onChange={(e) => handleAnswerChange('t3_error_behavior', e.target.value)}
              placeholder="Popiš reakci programu a Windows při vyčerpání volné paměti..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-rose-600 focus:outline-none leading-relaxed"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800">
              C. Závěrečné vysvětlení: Proč program nemohl alokovat 32 GB, i když má počítač fyzicky 32 GB RAM?
            </label>
            <textarea
              rows={2}
              value={answers['t3_explanation_limit'] || ''}
              onChange={(e) => handleAnswerChange('t3_explanation_limit', e.target.value)}
              placeholder="Vysvětli souvislost s celkovým stropem položky Potvrzeno a pamětí, kterou už drží Windows a běžící programy..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-slate-900 text-xs focus:border-rose-600 focus:outline-none leading-relaxed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
