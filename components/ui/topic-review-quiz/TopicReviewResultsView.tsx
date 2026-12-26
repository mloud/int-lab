'use client';

import React from 'react';
import { CheckCircle2, Sparkles, Trophy, AlertCircle, Eye } from 'lucide-react';
import { ReviewQuestion, UserAnswersState } from './quizTypes';

interface TopicReviewResultsViewProps {
  total: number;
  correctCount: number;
  percentage: number;
  failedQuestions: ReviewQuestion[];
  answers: UserAnswersState;
  onRepeatAll: () => void;
  onReviewQuestions: () => void;
}

export const TopicReviewResultsView: React.FC<TopicReviewResultsViewProps> = ({
  total,
  correctCount,
  percentage,
  failedQuestions,
  answers,
  onRepeatAll,
  onReviewQuestions,
}) => {
  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-300">
      {/* HLAVNÍ KARTA SKÓRE */}
      <div className="bg-white rounded-[2.5rem] border-2 border-slate-200 p-7 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <Trophy className="w-4 h-4 text-indigo-600" />
              Závěrečné vyhodnocení
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {percentage === 100
                ? 'Excelentní výsledek! 🎯'
                : percentage >= 80
                ? 'Výborná práce! 👏'
                : percentage >= 60
                ? 'Dobrý výsledek! 👍'
                : 'Chce to ještě procvičit! 💡'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed font-medium">
              {percentage === 100
                ? 'Perfektní! Bezchybně ovládáte všechny klíčové principy a pojmy tohoto tématu.'
                : percentage >= 80
                ? `Získali jste ${correctCount} z ${total} bodů. Většinu látky bezpečně ovládáte. Níže naleznete vysvětlení k otázkám, kde došlo k zaváhání.`
                : percentage >= 60
                ? `Získali jste ${correctCount} z ${total} bodů. Níže naleznete podrobný přehled otázek, ve kterých byla chybná odpověď, spolu se správným řešením.`
                : `Získali jste ${correctCount} z ${total} bodů. Projděte si níže správná řešení nepovedených otázek a zkuste procvičování znovu.`}
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-3xl border-2 border-slate-200 text-center shrink-0 min-w-44 shadow-2xs">
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-500 block mb-1">
              Konečné skóre
            </span>
            <div className="text-5xl font-black font-mono tracking-tight text-slate-900 mb-1">
              {correctCount}
              <span className="text-2xl text-slate-400 font-normal">/{total}</span>
            </div>
            <div
              className={`inline-block px-3 py-1 rounded-full text-xs font-black border ${
                percentage >= 80
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  : percentage >= 60
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-rose-100 text-rose-900 border-rose-300'
              }`}
            >
              {percentage} % úspěšnost
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onRepeatAll}
            className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            Opakovat celé znovu (nové pořadí)
          </button>

          <button
            type="button"
            onClick={onReviewQuestions}
            className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4 text-slate-500" />
            Prohlédnout otázky v testu
          </button>
        </div>
      </div>

      {/* SEZNAM CHYBNĚ ZODPOVĚZENÝCH OTÁZEK */}
      {failedQuestions.length > 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-2.5 rounded-2xl bg-rose-100 text-rose-700">
              <AlertCircle className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h4 className="text-xl font-black text-slate-900">
                Otázky zodpovězené špatně ({failedQuestions.length})
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Zde je podrobný přehled úloh, kde jste chybovali, spolu s vaší volbou a správným vysvětlením.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {failedQuestions.map((q) => (
              <div
                key={q.id}
                className="p-5 sm:p-6 rounded-3xl border-2 border-rose-200 bg-rose-50/20 space-y-4"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 border border-rose-200">
                    Otázka #{q.id}
                  </span>
                  {q.category && (
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {q.category}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{q.question}</p>

                <div className="p-3.5 rounded-2xl bg-rose-100/70 border border-rose-300 text-xs sm:text-sm">
                  <span className="font-bold text-rose-900 block mb-1">❌ Vaše odpověď:</span>
                  <p className="text-rose-950 font-medium">
                    {q.type === 'single' &&
                      (answers.single[q.id] !== undefined
                        ? q.options?.[answers.single[q.id]]
                        : 'Žádná možnost nebyla zvolena')}
                    {q.type === 'multiple' &&
                      ((answers.multiple[q.id] || []).length > 0
                        ? answers.multiple[q.id].map((idx) => q.options?.[idx]).join(' + ')
                        : 'Žádné možnosti nebyly vybrány')}
                    {(q.type === 'fill' || q.type === 'calc') &&
                      (answers.text[q.id]?.trim() ? `"${answers.text[q.id]}"` : 'Nevyplněno')}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs sm:text-sm space-y-2">
                  <span className="font-bold text-emerald-900 block">✓ Správná odpověď:</span>
                  <div className="text-emerald-950 font-bold text-sm sm:text-base">
                    {q.type === 'single' &&
                      (q.correctIndices?.[0] !== undefined ? q.options?.[q.correctIndices[0]] : '')}
                    {q.type === 'multiple' &&
                      q.correctIndices?.map((idx) => q.options?.[idx]).join(' + ')}
                    {(q.type === 'fill' || q.type === 'calc') && (
                      <span className="font-mono">{q.correctAnswers?.[0]}</span>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-emerald-200 text-slate-800 font-normal leading-relaxed">
                    <strong className="text-slate-950">Vysvětlení:</strong> {q.explanation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-[2.5rem] p-8 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
          <h4 className="text-xl font-black text-emerald-950">
            Žádné chyby! Zodpověděli jste všech {total} otázek správně.
          </h4>
          <p className="text-sm text-emerald-800 font-medium">
            Probírané téma máte perfektně osvojené.
          </p>
        </div>
      )}
    </div>
  );
};
