'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Trophy,
  AlertCircle,
} from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import {
  AllPuzzlesState,
  DataMatchPuzzle,
  PuzzleProgress,
} from './dataMatchTypes';
import { DATA_MATCH_PUZZLES } from './dataMatchPuzzles';
import { DataMatchTable } from './DataMatchTable';
import { DataMatchChart } from './DataMatchChart';

interface DataPresentationChapterProps {
  onBack?: () => void;
}

const getDefaultProgress = (puzzle: DataMatchPuzzle): PuzzleProgress => ({
  tableInputs: {},
  chartValues: { ...puzzle.chartEditable },
  solved: false,
});

const evaluatePuzzle = (puzzle: DataMatchPuzzle, progress: PuzzleProgress) => {
  let totalItems = 0;
  let correctItems = 0;

  for (const key of puzzle.tableMissing) {
    totalItems++;
    const [sIdx, cIdx] = key.split(':').map(Number);
    const expected = puzzle.series[sIdx].values[cIdx];
    const raw = (progress.tableInputs[key] ?? '').trim().replace(',', '.');
    const parsed = raw === '' ? NaN : Number(raw);
    if (!Number.isNaN(parsed) && parsed === expected) {
      correctItems++;
    }
  }

  for (const key of Object.keys(puzzle.chartEditable)) {
    totalItems++;
    const [sIdx, cIdx] = key.split(':').map(Number);
    const expected = puzzle.series[sIdx].values[cIdx];
    const current = progress.chartValues[key] ?? puzzle.chartEditable[key];
    if (current === expected) {
      correctItems++;
    }
  }

  return {
    totalItems,
    correctItems,
    allCorrect: totalItems > 0 && correctItems === totalItems,
  };
};

export const DataPresentationChapter: React.FC<DataPresentationChapterProps> = ({ onBack }) => {
  const [savedState, setSavedState] = useLocalStorage<AllPuzzlesState>(
    'intlab_inf6_graf_tabulka_15_v1',
    {}
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [checkedId, setCheckedId] = useState<number | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [resetAllOpen, setResetAllOpen] = useState<boolean>(false);

  const puzzle = DATA_MATCH_PUZZLES[activeIndex] || DATA_MATCH_PUZZLES[0];
  const progress: PuzzleProgress = useMemo(() => {
    const stored = savedState[puzzle.id];
    if (!stored) return getDefaultProgress(puzzle);
    return {
      tableInputs: stored.tableInputs || {},
      chartValues: { ...puzzle.chartEditable, ...(stored.chartValues || {}) },
      solved: !!stored.solved,
    };
  }, [savedState, puzzle]);

  const isChecked = checkedId === puzzle.id;
  const evaluation = useMemo(() => evaluatePuzzle(puzzle, progress), [puzzle, progress]);
  const solvedCount = useMemo(
    () => DATA_MATCH_PUZZLES.filter((p) => savedState[p.id]?.solved).length,
    [savedState]
  );

  const updateCurrentProgress = (updater: (prev: PuzzleProgress) => PuzzleProgress) => {
    setCheckedId(null);
    setSavedState((prev) => {
      const current = prev[puzzle.id] || getDefaultProgress(puzzle);
      const next = updater({
        tableInputs: current.tableInputs || {},
        chartValues: { ...puzzle.chartEditable, ...(current.chartValues || {}) },
        solved: !!current.solved,
      });
      return { ...prev, [puzzle.id]: next };
    });
  };

  const handleTableInput = (key: string, value: string) => {
    updateCurrentProgress((prev) => ({
      ...prev,
      tableInputs: { ...prev.tableInputs, [key]: value },
    }));
  };

  const handleChartChange = (key: string, value: number) => {
    updateCurrentProgress((prev) => ({
      ...prev,
      chartValues: { ...prev.chartValues, [key]: value },
    }));
  };

  const handleCheck = () => {
    setCheckedId(puzzle.id);
    const res = evaluatePuzzle(puzzle, progress);
    if (res.allCorrect) {
      setSavedState((prev) => ({
        ...prev,
        [puzzle.id]: { ...progress, solved: true },
      }));
    }
  };

  const handleResetCurrent = () => {
    setCheckedId(null);
    setShowHint(false);
    setSavedState((prev) => ({
      ...prev,
      [puzzle.id]: getDefaultProgress(puzzle),
    }));
  };

  const handleResetAll = () => {
    setSavedState({});
    setActiveIndex(0);
    setCheckedId(null);
    setShowHint(false);
    setShowSummary(false);
    setResetAllOpen(false);
  };

  const goToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(DATA_MATCH_PUZZLES.length - 1, idx));
    setActiveIndex(clamped);
    setCheckedId(null);
    setShowHint(false);
    setShowSummary(false);
  };

  const isLast = activeIndex === DATA_MATCH_PUZZLES.length - 1;

  const tableCard = (
    <DataMatchTable
      puzzle={puzzle}
      tableInputs={progress.tableInputs}
      checked={isChecked}
      onInputChange={handleTableInput}
      onEnterKey={handleCheck}
    />
  );

  const chartCard = (
    <DataMatchChart
      puzzle={puzzle}
      chartValues={progress.chartValues}
      checked={isChecked}
      onChartChange={handleChartChange}
    />
  );

  return (
    <FsChapterShell
      title="Porovnáváme a prezentujeme data"
      icon={<BarChart3 className="w-8 h-8" />}
      onBack={onBack}
      accentColor="border-cyan-500"
    >
      <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
        {/* Horní přehledová lišta 1..15 */}
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                Vyřešeno:
              </span>
              <span className="font-mono font-black text-xs px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                {solvedCount} / {DATA_MATCH_PUZZLES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {solvedCount === DATA_MATCH_PUZZLES.length && !showSummary && (
                <button
                  type="button"
                  onClick={() => setShowSummary(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer transition-colors"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Zobrazit diplom</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setResetAllOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-slate-600 text-xs font-bold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Resetovat vše</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5">
            {DATA_MATCH_PUZZLES.map((item, idx) => {
              const isDone = !!savedState[item.id]?.solved;
              const isCurrent = !showSummary && idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  title={`${item.id}. ${item.title}`}
                  className={`h-9 rounded-xl border-2 font-mono font-black text-xs flex items-center justify-center transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-cyan-300 scale-105'
                      : isDone
                      ? 'bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.id}
                </button>
              );
            })}
          </div>
        </div>

        {showSummary ? (
          <div className="bg-white rounded-3xl border-2 border-emerald-300 p-8 sm:p-10 text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <Trophy className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900">
                Výborně! Všech 15 příkladů je sladěných!
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                Umíš číst i nastavovat sloupcové, vodorovné pruhové, spojnicové, výsečové i sdružené grafy a propojovat je se svislými, vodorovnými i dvourozměrnými tabulkami.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => goToIndex(0)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider cursor-pointer transition-colors"
              >
                Projít příklady znovu
              </button>
              <button
                type="button"
                onClick={() => setResetAllOpen(true)}
                className="px-5 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-black uppercase tracking-wider cursor-pointer transition-colors"
              >
                Začít od nuly
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Hlavička aktuálního příkladu */}
            <div className="bg-white rounded-3xl border-2 border-slate-200 px-5 py-4 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-xs font-black uppercase tracking-wider text-cyan-700 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-lg">
                    Příklad {puzzle.id} / {DATA_MATCH_PUZZLES.length}
                  </span>
                  <h2 className="text-2xl font-black text-slate-800">
                    {puzzle.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 text-xs font-black cursor-pointer transition-colors ${
                      showHint
                        ? 'bg-amber-500 text-white border-amber-600'
                        : 'bg-white text-amber-800 border-amber-200 hover:bg-amber-50'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Skrýt nápovědu' : 'Nápověda'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetCurrent}
                    title="Vrátit tento příklad do výchozího stavu"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Znovu</span>
                  </button>
                </div>
              </div>

              {showHint && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950 leading-relaxed">
                  💡 <strong>Nápověda:</strong> {puzzle.hint}
                </div>
              )}
            </div>

            {/* Hlavní plocha: Tabulka + Graf vedle sebe (s občasným prohozením) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {puzzle.chartFirst ? (
                <>
                  {chartCard}
                  {tableCard}
                </>
              ) : (
                <>
                  {tableCard}
                  {chartCard}
                </>
              )}
            </div>

            {/* Zpětná vazba po kontrole */}
            {isChecked && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border-2 flex flex-wrap items-center justify-between gap-3 ${
                  evaluation.allCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                <div className="flex items-start gap-2.5 text-sm font-bold leading-relaxed">
                  {evaluation.allCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>
                    {evaluation.allCorrect
                      ? 'Skvělá práce! Tabulka i graf si přesně odpovídají.'
                      : `Správně máš ${evaluation.correctItems} z ${evaluation.totalItems}. Oprav červeně označené položky a zkontroluj znovu.`}
                  </span>
                </div>

                {evaluation.allCorrect && (
                  <button
                    type="button"
                    onClick={() => (isLast ? setShowSummary(true) : goToIndex(activeIndex + 1))}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-sm transition-colors"
                  >
                    <span>{isLast ? 'Zobrazit celkový výsledek' : `Další příklad (${puzzle.id + 1})`}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* Spodní akční a navigační lišta */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => goToIndex(activeIndex - 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed text-xs font-black uppercase tracking-wider text-slate-700 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Předchozí</span>
              </button>

              <button
                type="button"
                onClick={handleCheck}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer transition-all active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Zkontrolovat shodu</span>
              </button>

              <button
                type="button"
                onClick={() => (isLast ? setShowSummary(true) : goToIndex(activeIndex + 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs font-black uppercase tracking-wider text-slate-700 cursor-pointer transition-colors"
              >
                <span>{isLast ? 'Shrnutí' : 'Další'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={resetAllOpen}
        title="Resetovat všech 15 příkladů?"
        message="Opravdu chceš smazat všechny vyplněné odpovědi a začít sérii 15 příkladů od začátku?"
        confirmLabel="Resetovat vše"
        tone="danger"
        onCancel={() => setResetAllOpen(false)}
        onConfirm={handleResetAll}
      />
    </FsChapterShell>
  );
};

export default DataPresentationChapter;
