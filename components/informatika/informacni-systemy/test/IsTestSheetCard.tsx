'use client';
import React from 'react';
import {
  CopiesPerPage,
  IS_TEST_META,
  IS_TEST_QUESTIONS,
  IS_TEST_GRADING_SCALE,
} from './isTestData';

interface IsTestSheetCardProps {
  showSolutions: boolean;
  showStudentMeta: boolean;
  copiesPerPage: CopiesPerPage;
}

export const IsTestSheetCard: React.FC<IsTestSheetCardProps> = ({
  showSolutions,
  showStudentMeta,
  copiesPerPage,
}) => {
  const effectiveMode: CopiesPerPage = showSolutions ? 1 : copiesPerPage;

  const headerPad =
    effectiveMode === 4
      ? 'px-2 py-0.5'
      : effectiveMode === 3
      ? 'px-2.5 py-0.5'
      : effectiveMode === 2
      ? 'px-3 py-1'
      : 'px-4 py-2';

  const bodyPad =
    effectiveMode === 4
      ? 'px-2 py-0.5 space-y-0.5 text-[7pt] leading-[1.15]'
      : effectiveMode === 3
      ? 'px-2.5 py-1 space-y-1 text-[7.5pt] leading-[1.2]'
      : effectiveMode === 2
      ? 'px-3 py-1.5 space-y-1.5 text-[8.5pt] leading-[1.25]'
      : 'px-4 py-3 space-y-3 text-[10pt] leading-[1.4]';

  const lineHeight =
    effectiveMode === 4
      ? 'h-[3.2mm]'
      : effectiveMode === 3
      ? 'h-[4.0mm]'
      : effectiveMode === 2
      ? 'h-[4.8mm]'
      : 'h-[6.5mm]';

  return (
    <section className="print-avoid-break border border-slate-800 rounded-md overflow-hidden bg-white font-serif">
      {/* Záhlaví testu */}
      <div
        className={`bg-slate-100 border-b border-slate-800 ${headerPad} flex flex-wrap items-center justify-between gap-2`}
      >
        <div className="flex items-baseline gap-2">
          <span
            className={`font-bold uppercase tracking-tight text-slate-950 ${
              effectiveMode === 4
                ? 'text-[9pt]'
                : effectiveMode === 3
                ? 'text-[9.5pt]'
                : effectiveMode === 2
                ? 'text-[10.5pt]'
                : 'text-[12pt]'
            }`}
          >
            {IS_TEST_META.title}
            {showSolutions ? ' — VZOROVÉ ŘEŠENÍ' : ''}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[8pt] font-sans">
          <span className="px-1.5 py-0.5 border border-slate-700 rounded font-bold bg-white text-slate-900">
            Max. {IS_TEST_META.totalPoints} bodů
          </span>
          <span className="text-slate-600 font-semibold hidden sm:inline">
            {IS_TEST_META.subtitle}
          </span>
        </div>
      </div>

      {/* Tělo testu */}
      <div className={`${bodyPad} text-slate-900`}>
        {/* Řádek pro jméno na každém lístku */}
        {showStudentMeta && !showSolutions && (
          <div className="grid grid-cols-12 gap-2 text-[8pt] font-sans pb-1 border-b border-slate-200">
            <div className="col-span-6 flex items-end gap-1.5">
              <span className="font-semibold whitespace-nowrap text-slate-700">Jméno:</span>
              <span className="flex-1 border-b border-slate-600 h-[3.8mm]" />
            </div>
            <div className="col-span-2 flex items-end gap-1">
              <span className="font-semibold text-slate-700">Třída:</span>
              <span className="flex-1 border-b border-slate-600 h-[3.8mm]" />
            </div>
            <div className="col-span-2 flex items-end gap-1">
              <span className="font-semibold text-slate-700">Datum:</span>
              <span className="flex-1 border-b border-slate-600 h-[3.8mm]" />
            </div>
            <div className="col-span-2 flex items-end gap-1 justify-end">
              <span className="font-semibold text-slate-700">Body:</span>
              <span className="w-7 border-b border-slate-600 h-[3.8mm]" />
              <span className="text-slate-600 font-semibold">/{IS_TEST_META.totalPoints}</span>
            </div>
          </div>
        )}

        {/* Otázky 1–5 */}
        <div
          className={
            effectiveMode === 4
              ? 'space-y-0.5'
              : effectiveMode === 3
              ? 'space-y-1'
              : effectiveMode === 2
              ? 'space-y-1.5'
              : 'space-y-3'
          }
        >
          {IS_TEST_QUESTIONS.map((q) => {
            const lineCount = q.lines[effectiveMode];

            return (
              <div key={q.number} className="print-avoid-break">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-bold text-slate-950">
                    {q.number}. {q.text}
                  </div>
                  <span className="text-[8pt] font-sans font-semibold text-slate-500 whitespace-nowrap">
                    ({q.points} b.)
                  </span>
                </div>

                {showSolutions ? (
                  <div className="mt-1.5 ml-3 pl-3 py-1.5 border-l-2 border-rose-500 bg-rose-50/70 rounded-r-md font-sans text-[9pt] text-rose-900 space-y-1">
                    {q.solution.map((line, idx) => (
                      <div key={idx}>• {line}</div>
                    ))}
                  </div>
                ) : q.diagramBlocks ? (
                  <div
                    className={`mt-1 mx-auto border border-dashed border-slate-400 rounded-md bg-white grid grid-cols-2 ${
                      effectiveMode === 4
                        ? 'max-w-[92mm] gap-x-6 gap-y-5 px-4 py-1'
                        : effectiveMode === 3
                        ? 'max-w-[102mm] gap-x-8 gap-y-7 px-5 py-1.5'
                        : effectiveMode === 2
                        ? 'max-w-[112mm] gap-x-10 gap-y-10 px-6 py-2.5'
                        : 'max-w-[125mm] gap-x-12 gap-y-16 px-8 py-5'
                    }`}
                  >
                    {q.diagramBlocks.map((block) => (
                      <div key={block} className="flex justify-center">
                        <span
                          className={`inline-block border-2 border-slate-800 rounded-md bg-slate-50 font-sans font-bold text-slate-950 text-center ${
                            effectiveMode === 4
                              ? 'px-3 py-0.5 text-[7.5pt] min-w-[20mm]'
                              : effectiveMode === 3
                              ? 'px-3.5 py-1 text-[8pt] min-w-[24mm]'
                              : effectiveMode === 2
                              ? 'px-4 py-1 text-[9pt] min-w-[28mm]'
                              : 'px-5 py-1.5 text-[10pt] min-w-[34mm]'
                          }`}
                        >
                          {block}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-0.5 ml-3">
                    {Array.from({ length: lineCount }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`border-b border-dotted border-slate-500 ${lineHeight}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bodovací stupnice v učitelském režimu */}
        {showSolutions && (
          <div className="mt-4 pt-3 border-t border-amber-300 bg-amber-50/80 rounded-lg p-3 font-sans text-[9pt] text-amber-950">
            <div className="font-bold uppercase text-[8pt] tracking-wider text-amber-800 mb-1.5">
              Návrh klasifikační stupnice (celkem {IS_TEST_META.totalPoints} bodů)
            </div>
            <div className="flex flex-wrap gap-2">
              {IS_TEST_GRADING_SCALE.map((item) => (
                <span
                  key={item.grade}
                  className="px-2.5 py-1 bg-white border border-amber-300 rounded-md font-semibold"
                >
                  Známka <strong>{item.grade}</strong>: {item.range}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
