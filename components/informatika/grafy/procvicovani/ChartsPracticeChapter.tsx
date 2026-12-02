'use client';
import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  FileDown,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  UserCheck,
  Scissors,
} from 'lucide-react';
import { PRACTICE_TASKS } from './practiceData';
import { PracticeCategory } from './practiceTypes';
import { PracticeTaskSheetCard } from './PracticeTaskSheetCard';
import { exportChartsPracticeToWord } from './ChartsPracticeWordExport';

interface ChartsPracticeChapterProps {
  onBack?: () => void;
}

const SHORT_TAB_LABELS: Record<number, string> = {
  1: 'Sběr papíru',
  2: 'Školní klub',
  3: 'Sportovní den',
  4: 'Cena benzínu',
  5: 'Baterie mobilu',
  6: 'YouTube (Sk. A)',
  7: 'Streamy (Sk. B)',
  8: 'Školní výlet',
  9: 'Mix ČR (Sk. A)',
  10: 'Mix EU (Sk. B)',
  11: 'Výzva: Merch',
};

const CATEGORY_DOT: Record<PracticeCategory, string> = {
  bar: 'bg-emerald-500',
  line: 'bg-blue-500',
  pie: 'bg-amber-500',
  challenge: 'bg-violet-500',
};

export const ChartsPracticeChapter: React.FC<ChartsPracticeChapterProps> = ({
  onBack,
}) => {
  const [activeTaskNumber, setActiveTaskNumber] = useState<number>(1);
  const [copiesPerPage, setCopiesPerPage] = useState<1 | 2 | 3>(2);
  const [showHeaderMeta, setShowHeaderMeta] = useState<boolean>(true);
  const [isTeacherUnlocked, setIsTeacherUnlocked] = useState<boolean>(false);
  const [showTeacherSolution, setShowTeacherSolution] = useState<boolean>(false);
  const [pinOpen, setPinOpen] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);

  const activeTask =
    PRACTICE_TASKS.find((t) => t.number === activeTaskNumber) ?? PRACTICE_TASKS[0];

  const effectiveCopies: 1 | 2 | 3 = showTeacherSolution ? 1 : copiesPerPage;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (cleaned === '1234' || cleaned === 'OS2026') {
      setIsTeacherUnlocked(true);
      setShowTeacherSolution(true);
      setPinOpen(false);
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-3 sm:px-6 text-slate-900">
      <style>{`
        @page { size: A4 portrait; margin: 10mm 13mm; }
        @media print {
          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          body * { visibility: hidden; }
          #print-sheet, #print-sheet * { visibility: visible; }
          #print-sheet {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: none !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            background-color: white !important;
          }
          .print-avoid-break { break-inside: avoid; page-break-inside: avoid; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      {/* Ovládací lišta nad archem (netiskne se) */}
      <div className="max-w-[210mm] mx-auto mb-5 space-y-3">
        {/* Horní řádek: Zpět + Nastavení tisku + Tisk / Word / PIN */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {onBack ? (
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-2xl shadow-sm transition-all border border-slate-200 uppercase tracking-wider text-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Zpět
            </button>
          ) : (
            <div />
          )}

          <div className="flex flex-wrap items-center gap-2">
            {/* Počet opakování zadání na jednu A4 */}
            {!showTeacherSolution && (
              <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-xs">
                <span className="px-2 text-[11px] font-bold text-slate-500 flex items-center gap-1">
                  <Scissors className="w-3 h-3" /> Na A4:
                </span>
                {([1, 2, 3] as const).map((cnt) => (
                  <button
                    key={cnt}
                    onClick={() => setCopiesPerPage(cnt)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      copiesPerPage === cnt
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cnt}×
                  </button>
                ))}
              </div>
            )}

            {/* Přepínač řádku pro jméno */}
            <button
              onClick={() => setShowHeaderMeta((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                showHeaderMeta
                  ? 'bg-white border-slate-300 text-slate-800 shadow-xs'
                  : 'bg-slate-200/70 border-slate-300 text-slate-500'
              }`}
              title="Zapnout nebo vypnout řádek Jméno / Třída / Datum na každém lístku"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{showHeaderMeta ? 'Jméno' : 'Bez jména'}</span>
            </button>

            {/* Učitelský režim (PIN) */}
            {isTeacherUnlocked ? (
              <button
                onClick={() => setShowTeacherSolution((v) => !v)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  showTeacherSolution
                    ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm'
                    : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300'
                }`}
              >
                {showTeacherSolution ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" /> Skrýt řešení
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Řešení
                  </>
                )}
              </button>
            ) : pinOpen ? (
              <form onSubmit={handlePinSubmit} className="flex items-center gap-1">
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  placeholder="PIN"
                  className={`w-24 px-2.5 py-1.5 text-xs font-bold rounded-xl border bg-white focus:outline-hidden ${
                    pinError ? 'border-rose-500 text-rose-700' : 'border-slate-300'
                  }`}
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  OK
                </button>
              </form>
            ) : (
              <button
                onClick={() => setPinOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 rounded-2xl text-xs font-bold transition-all cursor-pointer"
                title="Odemknout vzorové tabulky, grafy a odpovědi pro učitele"
              >
                <Lock className="w-3.5 h-3.5" /> Řešení
              </button>
            )}

            {/* Export do Wordu */}
            <button
              onClick={() =>
                exportChartsPracticeToWord(
                  activeTask,
                  copiesPerPage,
                  showHeaderMeta,
                  showTeacherSolution
                )
              }
              className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-sm transition-all uppercase tracking-wider text-xs cursor-pointer"
            >
              <FileDown className="w-4 h-4" /> Word
            </button>

            {/* Tisk A4 / PDF */}
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white font-black rounded-2xl shadow-md transition-all hover:scale-[1.02] active:scale-95 uppercase tracking-wider text-xs cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Tisk A4 ({effectiveCopies}×)
            </button>
          </div>
        </div>

        {/* Záložky úloh 1–11 (1 úloha = 1 záložka) */}
        <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-xs space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
            {PRACTICE_TASKS.map((t) => {
              const isActive = t.number === activeTask.number;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTaskNumber(t.number)}
                  className={`px-2 py-2 rounded-xl text-left transition-all cursor-pointer border flex flex-col gap-0.5 ${
                    isActive
                      ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-black">#{t.number}</span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${CATEGORY_DOT[t.category]}`}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-bold leading-tight truncate ${
                      isActive ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {SHORT_TAB_LABELS[t.number]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Legenda barev záložek + stav */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500 font-medium">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Sloupcové (1–3)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Spojnicové (4–7)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Výsečové (8–10)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-violet-500" /> Výzva (11)
              </span>
            </div>
            <div className="flex items-center gap-2">
              {isTeacherUnlocked && (
                <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                  <Unlock className="w-3 h-3" /> Učitel
                </span>
              )}
              <span>
                Tisk: <strong className="text-slate-800">{effectiveCopies}× stejné zadání na 1 list A4</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ARCH A4 K TISKU (opakuje vybranou úlohu 1× / 2× / 3× na stránku) */}
      <article
        id="print-sheet"
        className="max-w-[210mm] mx-auto bg-white shadow-xl border border-slate-200 font-serif"
        style={{ padding: '10mm 13mm' }}
      >
        <div className="flex flex-col">
          {Array.from({ length: effectiveCopies }).map((_, copyIdx) => (
            <React.Fragment key={`${activeTask.id}-copy-${copyIdx}`}>
              <PracticeTaskSheetCard
                task={activeTask}
                showTeacherSolution={showTeacherSolution}
                showStudentMeta={showHeaderMeta}
                copiesPerPage={effectiveCopies}
              />

              {/* Přerušovaná čára pro rozstříhání mezi kopiemi */}
              {copyIdx < effectiveCopies - 1 && (
                <div className="my-3.5 flex items-center gap-2 text-slate-400 select-none">
                  <span className="text-[9pt] font-sans">✂</span>
                  <div className="flex-1 border-b border-dashed border-slate-400" />
                  <span className="text-[7.5pt] font-sans uppercase tracking-widest">
                    odstřihnout
                  </span>
                  <div className="flex-1 border-b border-dashed border-slate-400" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </article>
    </div>
  );
};

export default ChartsPracticeChapter;
