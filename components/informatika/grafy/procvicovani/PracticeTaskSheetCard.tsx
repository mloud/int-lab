'use client';
import React from 'react';
import { PracticeTask } from './practiceTypes';
import { PracticeTeacherPreview } from './PracticeTeacherPreview';

interface PracticeTaskSheetCardProps {
  task: PracticeTask;
  showTeacherSolution: boolean;
  showStudentMeta?: boolean;
  copiesPerPage?: 1 | 2 | 3;
}

export const PracticeTaskSheetCard: React.FC<PracticeTaskSheetCardProps> = ({
  task,
  showTeacherSolution,
  showStudentMeta = true,
  copiesPerPage = 1,
}) => {
  const isTriple = copiesPerPage === 3 && !showTeacherSolution;
  const isDouble = copiesPerPage === 2 && !showTeacherSolution;

  const headerPad = isTriple ? 'px-2.5 py-1' : isDouble ? 'px-3 py-1.5' : 'px-3.5 py-2';
  const bodyPad = isTriple
    ? 'px-2.5 py-1.5 space-y-1.5 text-[8.2pt] leading-[1.3]'
    : isDouble
    ? 'px-3 py-2 space-y-2 text-[9pt] leading-[1.35]'
    : 'px-3.5 py-2.5 space-y-2.5 text-[9.8pt] leading-[1.42]';
  const lineHeight = isTriple ? 'h-[3.8mm]' : isDouble ? 'h-[4.8mm]' : 'h-[6mm]';

  return (
    <section className="print-avoid-break border border-slate-800 rounded-md overflow-hidden bg-white">
      {/* Záhlaví úlohy */}
      <div
        className={`bg-slate-100 border-b border-slate-800 ${headerPad} flex flex-wrap items-center justify-between gap-2`}
      >
        <div className="flex items-baseline gap-2">
          <span
            className={`font-bold uppercase tracking-tight text-slate-950 ${
              isTriple ? 'text-[9.5pt]' : isDouble ? 'text-[10.2pt]' : 'text-[11pt]'
            }`}
          >
            Úloha {task.number}: {task.title}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[8pt] font-sans">
          <span className="px-1.5 py-0.5 border border-slate-700 rounded font-bold bg-white text-slate-900">
            {task.hideChartTypeForStudent ? 'Typ grafu zvol sám' : task.chartTypeLabel}
          </span>
          <span className="px-1.5 py-0.5 border border-slate-400 rounded text-slate-700 bg-white">
            {task.difficulty}
          </span>
          <span className="text-slate-600 font-mono text-[7.5pt]">
            {task.sheetName}
          </span>
        </div>
      </div>

      {/* Tělo úlohy */}
      <div className={`${bodyPad} text-slate-900`}>
        {/* Kompaktní řádek pro jméno na každém rozstřiženém lístku */}
        {showStudentMeta && !showTeacherSolution && (
          <div className="grid grid-cols-12 gap-3 text-[8.5pt] font-sans pb-1 border-b border-slate-200">
            <div className="col-span-7 flex items-end gap-1.5">
              <span className="font-semibold whitespace-nowrap text-slate-700">Jméno:</span>
              <span className="flex-1 border-b border-slate-600 h-[4mm]" />
            </div>
            <div className="col-span-2 flex items-end gap-1.5">
              <span className="font-semibold text-slate-700">Třída:</span>
              <span className="flex-1 border-b border-slate-600 h-[4mm]" />
            </div>
            <div className="col-span-3 flex items-end gap-1.5">
              <span className="font-semibold text-slate-700">Datum:</span>
              <span className="flex-1 border-b border-slate-600 h-[4mm]" />
            </div>
          </div>
        )}

        {/* 1. Slovní zadání */}
        <div className={isTriple ? 'space-y-0.5' : 'space-y-1'}>
          {task.storyParagraphs.map((para, idx) => (
            <p key={idx} className="text-justify">
              {idx === 0 && (
                <strong className="uppercase text-[8.2pt] tracking-wide mr-1">
                  Zadání:
                </strong>
              )}
              {para}
            </p>
          ))}
        </div>

        {/* 2. Volnější úkol (Tabulka + Graf) */}
        <div className="pt-1.5 border-t border-slate-300">
          <div className="font-bold text-[8.2pt] uppercase tracking-wide text-slate-900 mb-0.5">
            Tvůj úkol (Tabulka a graf – bez vzorců):
          </div>
          <ul className="space-y-0.5">
            {task.taskGoals.map((goal, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="font-mono leading-tight shrink-0">☐</span>
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Otázky na interpretaci hotového grafu */}
        <div className="pt-1.5 border-t border-slate-300">
          <div className="font-bold text-[8.2pt] uppercase tracking-wide text-slate-900 mb-1">
            Otázky k interpretaci grafu:
          </div>
          <ol className={`list-decimal pl-4 ${isTriple ? 'space-y-1' : 'space-y-1.5'}`}>
            {task.interpretationQuestions.map((q, idx) => (
              <li key={idx}>
                <div>{q}</div>
                {!showTeacherSolution && (
                  <div className={`mt-0.5 border-b border-dotted border-slate-500 ${lineHeight}`} />
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Stručná připomínka pravidel v patičce každého lístku */}
        {!showTeacherSolution && (
          <div className="pt-1 border-t border-slate-200 text-[7.4pt] font-sans text-slate-600">
            <strong>Pravidla:</strong> Jednotky piš jen do záhlaví / formátu buněk • Nepoužívej 3D koláče • Osa Y začíná na 0 • Každý graf má výstižný název.
          </div>
        )}

        {/* Volitelné řešení pro učitele */}
        {showTeacherSolution && (
          <PracticeTeacherPreview
            tables={task.teacherTables}
            charts={task.teacherCharts}
            answers={task.teacherAnswers}
            note={task.teacherNote}
          />
        )}
      </div>
    </section>
  );
};
