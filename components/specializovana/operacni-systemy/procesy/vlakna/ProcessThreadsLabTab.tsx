'use client';

import React, { useState, useEffect } from 'react';
import {
  Download,
  Trash2,
  CheckCircle2,
  Monitor,
  Lightbulb,
  BarChart3,
} from 'lucide-react';
import { ProcessThreadsWorksheetAnswers } from './ProcessThreadsTypes';
import { exportProcessThreadsWord } from './ProcessThreadsWordExport';

const STORAGE_KEY = 'intlab_worksheet_process_threads_v1';

export function ProcessThreadsLabTab() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<ProcessThreadsWorksheetAnswers>({});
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
    if (confirm('Opravdu chcete smazat všechny zadané odpovědi v tomto praktickém listu?')) {
      setStudentName('');
      setAnswers({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const detectedCores = answers['t1_logical_cores']?.trim();
  const parsedCores = detectedCores ? parseInt(detectedCores, 10) : NaN;
  const maxThreadsLabel = detectedCores ? `${detectedCores}` : 'počet logických jader z Úlohy 1';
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

      {/* Příprava pracovní plochy (Rozdělení 50/50) */}
      <div className="p-5 rounded-3xl bg-indigo-50/80 border-2 border-indigo-200 space-y-2">
        <div className="flex items-center gap-2 text-indigo-950 font-black text-sm">
          <Monitor className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Příprava plochy před měřením</span>
        </div>
        <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700 leading-relaxed pl-1">
          <li>
            Spusťte v <strong>Průzkumníku souborů</strong> aplikaci{' '}
            <code className="bg-white px-1.5 py-0.5 rounded border border-indigo-200 font-mono text-indigo-900 font-bold">
              PrvocislaThreads.exe
            </code>{' '}
            a připněte ji na <strong>levou polovinu plochy</strong> (
            <kbd className="bg-white px-1.5 py-0.5 border rounded font-mono font-bold">Win + ←</kbd>).
          </li>
          <li>
            Otevřete <strong>Správce úloh</strong> (
            <kbd className="bg-white px-1.5 py-0.5 border rounded font-mono font-bold">Ctrl + Shift + Esc</kbd>
            ) a připněte jej na <strong>pravou polovinu plochy</strong> (
            <kbd className="bg-white px-1.5 py-0.5 border rounded font-mono font-bold">Win + →</kbd>).
          </li>
          <li>
            Ve Správci úloh otevřete <strong>Výkon ➔ Procesor</strong>, klikněte pravým tlačítkem do grafu a zvolte{' '}
            <strong>Změnit graf na ➔ Logické procesory</strong>.
          </li>
        </ol>
      </div>

      {/* =========================================================================
          ÚLOHA 1: POČET LOGICKÝCH JADER
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs">
            1
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Úloha 1: Zjištění počtu logických jader procesoru
          </h3>
        </div>

        <p className="text-xs text-slate-600 pl-10">
          Ve Správci úloh (<strong>Výkon ➔ Procesor</strong>) nebo v horním výpisu aplikace zjistěte počet logických procesorů vašeho PC:
        </p>

        <div className="max-w-sm pl-10">
          <input
            type="text"
            value={answers['t1_logical_cores'] || ''}
            onChange={(e) => handleAnswerChange('t1_logical_cores', e.target.value)}
            placeholder="Počet logických jader (např. 12 nebo 16)"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 2: 1 VLÁKNO
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-black text-xs">
            2
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Úloha 2: Výpočet s 1 vláknem (Počet vláken = 1)
          </h3>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
          <strong>Postup:</strong> Spusťte v Průzkumníku{' '}
          <code className="font-mono font-bold">PrvocislaThreads.exe</code> ➔ Počet vláken:{' '}
          <strong>1</strong> (<kbd className="bg-white px-1 border rounded font-mono">Enter</kbd>) ➔ Max číslo:{' '}
          <strong>100 000 000</strong> (<kbd className="bg-white px-1 border rounded font-mono">Enter</kbd>) ➔{' '}
          <kbd className="bg-white px-1 border rounded font-mono">Enter</kbd> pro start.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              a) Počet vytížených logických procesorů:
            </label>
            <input
              type="text"
              value={answers['t1_loaded_graphs'] || ''}
              onChange={(e) => handleAnswerChange('t1_loaded_graphs', e.target.value)}
              placeholder="např. 1 (příp. střídavě 2–3)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              b) Celkové vytížení CPU (%):
            </label>
            <input
              type="text"
              value={answers['t1_total_cpu'] || ''}
              onChange={(e) => handleAnswerChange('t1_total_cpu', e.target.value)}
              placeholder="např. 8 % – 12 %"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              c) Celkový čas výpočtu (s / ms):
            </label>
            <input
              type="text"
              value={answers['t1_time'] || ''}
              onChange={(e) => handleAnswerChange('t1_time', e.target.value)}
              placeholder="např. 18.450 s"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 3: 6 VLÁKEN
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
            3
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Úloha 3: Výpočet se 6 vlákny (Počet vláken = 6)
          </h3>
        </div>

        <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs text-slate-700">
          <strong>Postup:</strong> Spusťte v Průzkumníku{' '}
          <code className="font-mono font-bold">PrvocislaThreads.exe</code> ➔ Počet vláken:{' '}
          <strong>6</strong> ➔ Max číslo:{' '}
          <strong>100 000 000</strong> (<kbd className="bg-white px-1 border rounded font-mono">Enter</kbd>) ➔{' '}
          <kbd className="bg-white px-1 border rounded font-mono">Enter</kbd> pro start.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              a) Počet vytížených logických procesorů:
            </label>
            <input
              type="text"
              value={answers['t2_loaded_graphs'] || ''}
              onChange={(e) => handleAnswerChange('t2_loaded_graphs', e.target.value)}
              placeholder="např. 6 logických procesorů"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              b) Celkové vytížení CPU (%):
            </label>
            <input
              type="text"
              value={answers['t2_total_cpu'] || ''}
              onChange={(e) => handleAnswerChange('t2_total_cpu', e.target.value)}
              placeholder="např. ~50 % CPU"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              c) Celkový čas výpočtu (s / ms):
            </label>
            <input
              type="text"
              value={answers['t2_time'] || ''}
              onChange={(e) => handleAnswerChange('t2_time', e.target.value)}
              placeholder="např. 4.210 s"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 4: POČET VLÁKEN PODLE POČTU LOGICKÝCH JADER Z ÚLOHY 1
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center font-black text-xs">
            4
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight">
            Úloha 4: Výpočet s plným počtem logických jader (Počet vláken = {maxThreadsLabel})
          </h3>
        </div>

        <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-200 text-xs text-slate-700">
          <strong>Postup:</strong> Spusťte v Průzkumníku{' '}
          <code className="font-mono font-bold">PrvocislaThreads.exe</code> ➔ Počet vláken:{' '}
          <strong>{detectedCores || 'hodnota z Úlohy 1'}</strong> ➔ Max číslo:{' '}
          <strong>100 000 000</strong> (<kbd className="bg-white px-1 border rounded font-mono">Enter</kbd>) ➔{' '}
          <kbd className="bg-white px-1 border rounded font-mono">Enter</kbd> pro start.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              a) Počet vytížených logických procesorů:
            </label>
            <input
              type="text"
              value={answers['t3_loaded_graphs'] || ''}
              onChange={(e) => handleAnswerChange('t3_loaded_graphs', e.target.value)}
              placeholder="např. všechna logická jádra"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-purple-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              b) Celkové vytížení CPU (%):
            </label>
            <input
              type="text"
              value={answers['t3_total_cpu'] || ''}
              onChange={(e) => handleAnswerChange('t3_total_cpu', e.target.value)}
              placeholder="např. 100 % CPU"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-purple-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              c) Celkový čas výpočtu (s / ms):
            </label>
            <input
              type="text"
              value={answers['t3_time'] || ''}
              onChange={(e) => handleAnswerChange('t3_time', e.target.value)}
              placeholder="např. 2.650 s"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-purple-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 5: GRAF DÉLKY VÝPOČTU V TABULKOVÉM EDITORU (1 AŽ LOGICKÁ JÁDRA + 5)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center font-black text-xs">
            5
          </span>
          <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Úloha 5: Graf délky výpočtu v tabulkovém editoru (od 1 do {chartUpperBoundLabel} vláken)</span>
          </h3>
        </div>

        <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 space-y-1">
          <div>
            <BarChart3 className="w-4 h-4 text-amber-600 inline mr-1.5 -mt-0.5" />
            <strong>Zadání:</strong> V tabulkovém editoru (Excel / Calc) vytvořte tabulku a <strong>spojnicový nebo sloupcový graf</strong> závislosti{' '}
            <strong>délky výpočtu (s / ms)</strong> na <strong>počtu vláken</strong> v rozsahu od <strong>1</strong> až do{' '}
            <strong>{chartUpperBoundLabel}</strong>.
          </div>
          <div className="text-slate-600">
            <em>Tip:</em> Hotový graf po exportu vložte (zkopírujte) přímo do staženého Word dokumentu.
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Zhodnocení grafu: Jak se vyvíjí čas výpočtu od 1 vlákna až po počet logických jader a co se stane s křivkou grafu, když počet vláken překročí počet logických jader (+1 až +5)?
          </label>
          <textarea
            rows={2}
            value={answers['t5_chart_conclusion'] || ''}
            onChange={(e) => handleAnswerChange('t5_chart_conclusion', e.target.value)}
            placeholder="Popište tvar grafu: Zpočátku čas prudce klesá, ale po dosažení počtu logických jader CPU se už výpočet dále nezrychluje (křivka zůstává plochá nebo mírně roste), protože všechna jádra už jedou na 100 %..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-amber-600 focus:outline-none"
          />
        </div>
      </div>

      {/* DŮLEŽITÁ POZNÁMKA NA KONCI: STŘÍDÁNÍ JADER PLÁNOVAČEM PŘI 1 VLÁKNU */}
      <div className="p-4 rounded-3xl bg-amber-50 border-2 border-amber-200 text-xs text-amber-950 flex items-start gap-3 shadow-xs">
        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-black text-amber-900">
            Proč se i při 1 vláknu (Úloha 2) může zdát, že je zatíženo více jader?{' '}
          </span>
          <span className="text-amber-900/90 leading-relaxed">
            Jedno vlákno běží v daném okamžiku vždy jen na <strong>1 logickém procesoru</strong>, ale{' '}
            <strong>plánovač OS (Scheduler)</strong> jej během sekundy rychle střídá mezi různými jádry, takže graf ve Správci úloh ukáže částečnou zátěž na více jádrech.
          </span>
        </div>
      </div>
    </div>
  );
}
