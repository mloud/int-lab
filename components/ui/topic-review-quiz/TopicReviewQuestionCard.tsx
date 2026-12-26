'use client';

import React from 'react';
import { CheckCircle2, XCircle, Check, HelpCircle } from 'lucide-react';
import { ReviewQuestion, UserAnswersState, isQuestionCorrect } from './quizTypes';

interface TopicReviewQuestionCardProps {
  question: ReviewQuestion;
  index: number;
  total: number;
  answers: UserAnswersState;
  categoryIcons: Record<string, React.ReactNode>;
  onSingleSelect: (questionId: number, optionIndex: number) => void;
  onMultipleToggle: (questionId: number, optionIndex: number, maxAllowed: number) => void;
  onTextChange: (questionId: number, value: string) => void;
  onEnterKey: () => void;
}

export const TopicReviewQuestionCard: React.FC<TopicReviewQuestionCardProps> = ({
  question: q,
  index,
  total,
  answers,
  categoryIcons,
  onSingleSelect,
  onMultipleToggle,
  onTextChange,
  onEnterKey,
}) => {
  const isChecked = !!answers.checked[q.id];
  const isCorrect = isQuestionCorrect(q, answers);
  const optionOrder = answers.shuffledOptions?.[q.id] || (q.options ? q.options.map((_, i) => i) : []);
  const icon =
    q.category && categoryIcons[q.category] ? (
      categoryIcons[q.category]
    ) : (
      <HelpCircle className="w-4 h-4 text-indigo-600" />
    );
  const neededCount = q.correctIndices?.length || 2;

  return (
    <div
      className={`bg-white rounded-3xl border-2 p-5 sm:p-7 shadow-sm transition-all ${
        isChecked
          ? isCorrect
            ? 'border-emerald-200 bg-emerald-50/20'
            : 'border-rose-200 bg-rose-50/20'
          : 'border-slate-200'
      }`}
    >
      {/* Kategorie & Typ otázky */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-slate-100 flex items-center justify-center">{icon}</span>
          {q.category && (
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{q.category}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            {q.type === 'single' && 'Výběr z možností (1 správná)'}
            {q.type === 'multiple' && `Výběr z možností (${neededCount} správné)`}
            {q.type === 'fill' && 'Doplňovací otázka'}
            {q.type === 'calc' && 'Početní úloha'}
          </span>
          <span className="text-xs font-mono font-bold text-slate-400">
            #{q.id} z {total}
          </span>
        </div>
      </div>

      {/* Zadání otázky */}
      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-5 whitespace-pre-line">
        <span className="font-mono text-indigo-600 font-black mr-2">#{index + 1}.</span>
        {q.question}
      </h3>

      {/* 1. SINGLE CHOICE */}
      {q.type === 'single' && q.options && (
        <div className="space-y-2.5 mb-5">
          {optionOrder.map((optIdx, displayIdx) => {
            const opt = q.options![optIdx];
            const isSelected = answers.single[q.id] === optIdx;
            const isRightOption = q.correctIndices?.includes(optIdx);

            let btnStyle = 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200';
            if (isChecked) {
              if (isRightOption) {
                btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
              } else if (isSelected && !isRightOption) {
                btnStyle = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
              } else {
                btnStyle = 'bg-slate-50/60 text-slate-400 border-slate-200 opacity-60';
              }
            } else if (isSelected) {
              btnStyle = 'bg-indigo-600 text-white border-indigo-600 shadow-sm font-bold';
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => onSingleSelect(q.id, optIdx)}
                disabled={isChecked}
                className={`w-full text-left p-3.5 rounded-2xl text-xs sm:text-sm transition-all border-2 flex items-start gap-3 cursor-pointer ${btnStyle}`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border ${
                    isSelected
                      ? isChecked && !isRightOption
                        ? 'bg-rose-600 text-white border-rose-600'
                        : isChecked && isRightOption
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-indigo-600 border-white'
                      : 'border-slate-300 text-slate-500'
                  }`}
                >
                  {String.fromCharCode(65 + displayIdx)}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. MULTIPLE CHOICE */}
      {q.type === 'multiple' && q.options && (
        <div className="space-y-2.5 mb-5">
          <div className="text-xs font-bold text-slate-500 mb-2 flex items-center justify-between">
            <span>Vyberte přesně {neededCount} možnosti:</span>
            <span className="font-mono text-indigo-600 font-bold">
              {(answers.multiple[q.id] || []).length} / {neededCount} vybráno
            </span>
          </div>

          {optionOrder.map((optIdx, displayIdx) => {
            const opt = q.options![optIdx];
            const selectedArr = answers.multiple[q.id] || [];
            const isSelected = selectedArr.includes(optIdx);
            const isRightOption = q.correctIndices?.includes(optIdx);

            let btnStyle = 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200';
            if (isChecked) {
              if (isRightOption) {
                btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold';
              } else if (isSelected && !isRightOption) {
                btnStyle = 'bg-rose-100 border-rose-400 text-rose-950 font-bold';
              } else {
                btnStyle = 'bg-slate-50/60 text-slate-400 border-slate-200 opacity-60';
              }
            } else if (isSelected) {
              btnStyle = 'bg-indigo-50 border-indigo-500 text-indigo-950 font-bold shadow-xs';
            }

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => onMultipleToggle(q.id, optIdx, neededCount)}
                disabled={isChecked}
                className={`w-full text-left p-3.5 rounded-2xl text-xs sm:text-sm transition-all border-2 flex items-start gap-3 cursor-pointer ${btnStyle}`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border ${
                    isSelected
                      ? isChecked && isRightOption
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : isChecked && !isRightOption
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-indigo-600 text-white border-indigo-600'
                      : 'border-slate-300 text-slate-400'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span className="leading-relaxed">
                  <strong className="text-slate-400 font-mono mr-2">{String.fromCharCode(65 + displayIdx)})</strong>
                  {opt}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 3. FILL-IN & CALC */}
      {(q.type === 'fill' || q.type === 'calc') && (
        <div className="space-y-3 mb-5">
          {q.expectedFormat && (
            <p className="text-xs text-slate-500 font-medium">💡 Nápověda k formátu: {q.expectedFormat}</p>
          )}

          <input
            type="text"
            disabled={isChecked}
            value={answers.text[q.id] || ''}
            onChange={(e) => onTextChange(q.id, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onEnterKey();
            }}
            placeholder="Zde napište svou odpověď..."
            className="w-full p-3.5 rounded-2xl border-2 border-slate-300 focus:border-indigo-600 focus:outline-hidden text-sm font-semibold bg-white disabled:bg-slate-100 disabled:text-slate-700 transition-all"
          />
        </div>
      )}

      {/* VYSVĚTLENÍ PO VYHODNOCENÍ */}
      {isChecked && (
        <div
          className={`p-4 rounded-2xl border-2 animate-in fade-in duration-300 text-xs sm:text-sm leading-relaxed ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-rose-50 border-rose-300 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-2 font-bold mb-1.5">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-800 uppercase tracking-wide">Výborně, správná odpověď!</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-600" />
                <span className="text-rose-800 uppercase tracking-wide">Nesprávná odpověď</span>
              </>
            )}
          </div>

          <p className="font-normal text-slate-700 mb-1">
            <strong>Vysvětlení:</strong> {q.explanation}
          </p>

          {!isCorrect && (q.type === 'fill' || q.type === 'calc') && (
            <p className="mt-1 font-semibold text-rose-900">
              Správná odpověď byla: <span className="font-mono underline">{q.correctAnswers?.[0]}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
