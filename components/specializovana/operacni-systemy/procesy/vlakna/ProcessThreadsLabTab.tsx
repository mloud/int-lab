'use client';

import React, { useState, useEffect } from 'react';
import {
  Download,
  Trash2,
  CheckCircle2,
  Monitor,
  Lightbulb,
  BarChart3,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';
import { ProcessThreadsWorksheetAnswers } from './ProcessThreadsTypes';
import { exportProcessThreadsWord } from './ProcessThreadsWordExport';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';

const STORAGE_KEY = 'intlab_worksheet_process_threads_v1';

const AI_STUDENT_PROMPT = `Jsem student 1. ročníku SŠ (obor IT). V hodině operačních systémů jsem měřil, jak počet vláken ovlivňuje rychlost výpočtu sumy sin(x) * cos(x) pro čísla 1 až 500 000 000 (každý počet vláken byl změřen 3× a zapsán průměrný čas).

Přikládám:
1) screenshot detailu mého procesoru ze Správce úloh,
2) tabulku mých naměřených průměrných časů podle počtu vláken.

Prosím, pomoz mi porozumět mým naměřeným datům a vysvětli mi je jednoduše a srozumitelně (jako učitel prvákovi na SŠ, bez zbytečně složitého žargonu):
– Proveď mě mojí tabulkou a ukaž mi, co zajímavého se v ní dá vyčíst.
– Vysvětli mi, proč se časy vyvíjely právě takto a jak to souvisí s mým procesorem ze screenshotu.
– Upozorni mě, pokud je v datech něco neobvyklého, a na závěr v 1–2 větách shrň hlavní ponaučení, které bych si z měření měl odnést.`;

export function ProcessThreadsLabTab() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<ProcessThreadsWorksheetAnswers>({});
  const [saveStatus, setSaveStatus] = useState<string>('');
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [clearConfirmOpen, setClearConfirmOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.studentName) setStudentName(data.studentName);
        if (data.answers) setAnswers(data.answers);
      }
    } catch (e) {
      console.error('Chyba při načítání praktického listu vláken:', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ studentName, answers }));
      setSaveStatus('Uloženo');
      const timer = setTimeout(() => setSaveStatus(''), 2000);
      return () => clearTimeout(timer);
    } catch (e) {
      console.error('Chyba při ukládání praktického listu vláken:', e);
    }
  }, [studentName, answers]);

  const handleAnswerChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearAll = () => {
    setClearConfirmOpen(true);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_STUDENT_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    } catch (e) {
      console.error('Kopírování promptu se nezdařilo:', e);
    }
  };

  const detectedCores = answers['t1_logical_cores']?.trim();
  const parsedCores = detectedCores ? parseInt(detectedCores, 10) : NaN;
  const maxThreadsLabel = detectedCores ? `${detectedCores} vláken` : 'N vláken (z Úlohy 1)';
  const chartUpperBoundLabel =
    !isNaN(parsedCores) && parsedCores > 0
      ? `${parsedCores + 5} (${parsedCores} + 5)`
      : 'počet logických jader + 5';

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Horní hlavička: Jméno studenta a akční tlačítka */}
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
            onClick={() => exportProcessThreadsWord(studentName, answers)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exportovat do Wordu (.doc)</span>
          </button>

          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl border border-rose-200 transition-colors text-xs cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Vymazat</span>
          </button>
        </div>
      </div>

      {/* PŘÍPRAVA PLOCHY: 3 STRUČNÉ KROKY VEDLE SEBE */}
      <div className="p-5 rounded-3xl bg-indigo-50/80 border-2 border-indigo-200 space-y-3">
        <div className="flex items-center gap-2 text-indigo-950 font-black text-sm">
          <Monitor className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Příprava plochy před měřením (3 kroky)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-700">
          <div className="bg-white rounded-2xl border border-indigo-200/80 p-3 space-y-1">
            <div className="font-black text-indigo-900">1. Levá půlka (Win + ←)</div>
            <p className="leading-relaxed">
              Spusť testovací aplikaci (<code className="font-mono font-bold">sin(x)*cos(x)</code>).
              Na dotaz <em>Max číslo</em> dej{' '}
              <kbd className="bg-slate-100 px-1 border rounded font-mono font-bold">Enter</kbd> (500 000 000).
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-indigo-200/80 p-3 space-y-1">
            <div className="font-black text-indigo-900">2. Pravá půlka (Win + →)</div>
            <p className="leading-relaxed">
              Otevři <strong>Správce úloh</strong> (
              <kbd className="bg-slate-100 px-1 border rounded font-mono font-bold">Ctrl+Shift+Esc</kbd>)
              a přepni na <strong>Výkon ➔ Procesor</strong>.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-indigo-200/80 p-3 space-y-1">
            <div className="font-black text-indigo-900">3. Graf logických jader</div>
            <p className="leading-relaxed">
              Pravý klik do grafu CPU ➔ <strong>Změnit graf na ➔ Logické procesory</strong>. Každé měření
              běží automaticky <strong>3×</strong> a vypíše průměr.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 1: POČET LOGICKÝCH JADER
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            1
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Úloha 1: Zjištění počtu logických jader procesoru
          </h3>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pl-10">
          <input
            type="text"
            value={answers['t1_logical_cores'] || ''}
            onChange={(e) => handleAnswerChange('t1_logical_cores', e.target.value)}
            placeholder="Počet logických jader (např. 12 nebo 16)"
            className="w-full sm:w-72 px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 font-bold focus:border-blue-600 focus:outline-none"
          />
          <span className="text-xs text-slate-500">
            {!isNaN(parsedCores) && parsedCores > 0 ? (
              <>
                Plná zátěž = <strong>{parsedCores} vláken</strong> • Rozsah grafu ={' '}
                <strong>1 až {parsedCores + 5} vláken</strong>
              </>
            ) : (
              'Najdeš ve Správci úloh (Výkon ➔ Procesor) i v horním výpisu aplikace.'
            )}
          </span>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 2: SROVNÁVACÍ TABULKA MĚŘENÍ (1 VS. 6 VS. N VLÁKEN)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            2
          </span>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Úloha 2: Srovnávací měření (1 vs. 6 vs. {maxThreadsLabel})
            </h3>
            <p className="text-xs text-slate-500">
              V aplikaci zadej počet vláken, spusť 3 měření (<kbd className="bg-slate-100 px-1 border rounded font-mono">Enter</kbd>),
              zapiš hodnoty a pro další řádek dej na dotaz <em>Pokračovat? [A/n]</em> znovu{' '}
              <kbd className="bg-slate-100 px-1 border rounded font-mono">Enter</kbd>.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-black uppercase tracking-wider text-[11px]">
                <th className="text-left py-2.5 px-3 rounded-tl-xl border border-slate-200 w-44">
                  Počet vláken
                </th>
                <th className="text-left py-2.5 px-3 border border-slate-200">
                  Vytížené logické procesory
                </th>
                <th className="text-left py-2.5 px-3 border border-slate-200">
                  Celkové vytížení CPU (%)
                </th>
                <th className="text-left py-2.5 px-3 rounded-tr-xl border border-slate-200">
                  Průměrný čas ze 3 měření (s)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {/* Řádek 1: 1 vlákno */}
              <tr className="bg-white">
                <td className="p-2.5 border border-slate-200 font-black text-indigo-900">
                  1 vlákno
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t1_loaded_graphs'] || ''}
                    onChange={(e) => handleAnswerChange('t1_loaded_graphs', e.target.value)}
                    placeholder="např. 1 (příp. střídavě 2–3)"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t1_total_cpu'] || ''}
                    onChange={(e) => handleAnswerChange('t1_total_cpu', e.target.value)}
                    placeholder="např. 8 % – 12 %"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t1_time'] || ''}
                    onChange={(e) => handleAnswerChange('t1_time', e.target.value)}
                    placeholder="např. 12.450 s"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
              </tr>

              {/* Řádek 2: 6 vláken */}
              <tr className="bg-emerald-50/30">
                <td className="p-2.5 border border-slate-200 font-black text-emerald-900">
                  6 vláken
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_loaded_graphs'] || ''}
                    onChange={(e) => handleAnswerChange('t2_loaded_graphs', e.target.value)}
                    placeholder="např. 6 logických procesorů"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_total_cpu'] || ''}
                    onChange={(e) => handleAnswerChange('t2_total_cpu', e.target.value)}
                    placeholder="např. ~50 % CPU"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_time'] || ''}
                    onChange={(e) => handleAnswerChange('t2_time', e.target.value)}
                    placeholder="např. 3.120 s"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
                  />
                </td>
              </tr>

              {/* Řádek 3: Plný počet logických jader */}
              <tr className="bg-purple-50/30">
                <td className="p-2.5 border border-slate-200 font-black text-purple-900">
                  {maxThreadsLabel}
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t3_loaded_graphs'] || ''}
                    onChange={(e) => handleAnswerChange('t3_loaded_graphs', e.target.value)}
                    placeholder="např. všechna logická jádra"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-purple-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t3_total_cpu'] || ''}
                    onChange={(e) => handleAnswerChange('t3_total_cpu', e.target.value)}
                    placeholder="např. 100 % CPU"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-purple-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t3_time'] || ''}
                    onChange={(e) => handleAnswerChange('t3_time', e.target.value)}
                    placeholder="např. 1.980 s"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-purple-600 focus:outline-none"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 3: GRAF DÉLKY VÝPOČTU V TABULKOVÉM EDITORU (1 AŽ LOGICKÁ JÁDRA + 5)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            3
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Úloha 3: Graf délky výpočtu v Excelu / Calcu (1 až {chartUpperBoundLabel} vláken)
          </h3>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 space-y-1.5">
          <ol className="list-decimal list-inside space-y-1 leading-relaxed">
            <li>
              V testovací aplikaci postupně proměř všechny počty vláken od <strong>1</strong> až do{' '}
              <strong>{chartUpperBoundLabel}</strong> (rozsah <code className="font-mono font-bold">1 .. 500 000 000</code>).
            </li>
            <li>
              V Excelu / Calcu vytvoř tabulku se 2 sloupci (<strong>Počet vláken</strong> |{' '}
              <strong>Průměrný čas ze 3 měření [s]</strong>) a vlož z ní{' '}
              <strong>spojnicový nebo sloupcový graf</strong>.
            </li>
            <li>
              Hotový graf po exportu zkopíruj přímo do staženého Word dokumentu (<BarChart3 className="w-3.5 h-3.5 text-amber-600 inline -mt-0.5" />).
            </li>
          </ol>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Vlastní zhodnocení grafu (1–2 věty): Jak se vyvíjí čas od 1 vlákna po počet logických jader a co se stane po jeho překročení (+1 až +5)?
          </label>
          <textarea
            rows={2}
            value={answers['t5_chart_conclusion'] || ''}
            onChange={(e) => handleAnswerChange('t5_chart_conclusion', e.target.value)}
            placeholder="Zpočátku čas prudce klesá, po dosažení počtu logických jader se křivka zploští nebo mírně roste..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-amber-600 focus:outline-none"
          />
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 4: ZHODNOCENÍ MĚŘENÍ A CPU POMOCÍ AI
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-violet-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-violet-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            4
          </span>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>Úloha 4: Analýza výsledků a parametrů CPU pomocí AI</span>
              <Sparkles className="w-4 h-4 text-violet-600" />
            </h3>
            <p className="text-xs text-slate-500">
              Nech AI porovnat tvoji naměřenou tabulku s reálnými parametry tvého procesoru ze Správce úloh.
            </p>
          </div>
        </div>

        <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700 leading-relaxed pl-2">
          <li>
            Udělej <strong>screenshot Správce úloh</strong> (<strong>Výkon ➔ Procesor</strong>), aby byl
            vidět přesný model CPU, počet fyzických jader a logických procesorů.
          </li>
          <li>
            Otevři AI asistenta (ChatGPT, Gemini apod.), vlož <strong>screenshot CPU + tabulku naměřených časů</strong> z Úlohy 3 a odešli níže připravený prompt.
          </li>
          <li>
            Přečti si rozbor od AI a níže stručně zapiš, <strong>co tě na tvém procesoru překvapilo nebo co AI vysvětlila</strong>.
          </li>
        </ol>

        {/* Box s připraveným promptem + tlačítkem Kopírovat */}
        <div className="rounded-2xl bg-slate-900 text-slate-100 p-4 space-y-2.5 border border-slate-700">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-700/80">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-violet-300">
              Připravený prompt pro žáky
            </span>
            <button
              onClick={handleCopyPrompt}
              className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                copiedPrompt
                  ? 'bg-emerald-600 text-white'
                  : 'bg-violet-600 hover:bg-violet-500 text-white'
              }`}
            >
              {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedPrompt ? 'Zkopírováno!' : 'Kopírovat prompt'}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-200 select-all">
            {AI_STUDENT_PROMPT}
          </pre>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Shrnutí z rozboru AI (vlastními slovy – 2 až 3 věty):
          </label>
          <textarea
            rows={3}
            value={answers['t6_ai_summary'] || ''}
            onChange={(e) => handleAnswerChange('t6_ai_summary', e.target.value)}
            placeholder="Např.: AI upozornila, že můj CPU má 6 fyzických jader a 12 logických (Hyper-Threading), proto největší skok nastal do 6 vláken a od 7 do 12 vláken už bylo zrychlení menší..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-violet-600 focus:outline-none"
          />
        </div>
      </div>

      {/* DŮLEŽITÁ POZNÁMKA NA KONCI: STŘÍDÁNÍ JADER PLÁNOVAČEM PŘI 1 VLÁKNU */}
      <div className="p-4 rounded-3xl bg-amber-50 border-2 border-amber-200 text-xs text-amber-950 flex items-start gap-3 shadow-xs">
        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-black text-amber-900">
            Proč se i při 1 vláknu může zdát, že je zatíženo více jader?{' '}
          </span>
          <span className="text-amber-900/90 leading-relaxed">
            Plánovač Windows během výpočtu <strong>střídá (přesouvá) toto jediné vlákno</strong> mezi
            různými jádry CPU (např. kvůli rovnoměrnému zahřívání). Součet vytížení všech jader ale
            stále odpovídá výkonu <strong>jednoho jediného vlákna</strong>!
          </span>
        </div>
      </div>

      <ConfirmDialog
        open={clearConfirmOpen}
        title="Vymazat praktický list?"
        message="Opravdu chcete smazat všechny zadané odpovědi v tomto praktickém listu?"
        confirmLabel="Vymazat"
        tone="danger"
        onCancel={() => setClearConfirmOpen(false)}
        onConfirm={() => {
          setClearConfirmOpen(false);
          setStudentName('');
          setAnswers({});
          localStorage.removeItem(STORAGE_KEY);
        }}
      />
    </div>
  );
}
