'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowLeft, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import {
  ReviewQuestionType,
  ReviewQuestion,
  TopicReviewQuizProps,
  UserAnswersState,
  generateShuffledOptions,
  hasUserAnswered,
  isQuestionCorrect,
} from './topic-review-quiz/quizTypes';
import { TopicReviewQuestionCard } from './topic-review-quiz/TopicReviewQuestionCard';
import { TopicReviewResultsView } from './topic-review-quiz/TopicReviewResultsView';

export type { ReviewQuestionType, ReviewQuestion, TopicReviewQuizProps };

/**
 * Standardizovaná komponenta pro opakovací otázky k jakémukoliv tématu v IntLab.
 * Dodržuje pravidlo čistého krokování, náhodného míchání možností, dvoutaktního vyhodnocení
 * a vysokého kontrastu v závěrečném přehledu chyb.
 */
export default function TopicReviewQuiz({
  storageKey,
  title,
  subtitle,
  badgeText = 'Procvičování znalostí',
  questions,
  categoryIcons = {},
}: TopicReviewQuizProps) {
  const [answers, setAnswers] = useLocalStorage<UserAnswersState>(storageKey, {
    single: {},
    multiple: {},
    text: {},
    checked: {},
    shuffledOptions: {},
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const total = questions.length;
  const currentQ = questions[currentIndex] || questions[0];

  useEffect(() => {
    if (!answers.shuffledOptions || Object.keys(answers.shuffledOptions).length === 0) {
      setAnswers((prev) => ({
        ...prev,
        shuffledOptions: generateShuffledOptions(questions),
      }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const correctCount = questions.filter((q) => isQuestionCorrect(q, answers)).length;
  const answeredCount = questions.filter((q) => !!answers.checked[q.id]).length;
  const failedQuestions = questions.filter((q) => !!answers.checked[q.id] && !isQuestionCorrect(q, answers));

  const handleSingleSelect = (questionId: number, optionIndex: number) => {
    if (answers.checked[questionId]) return;
    setAnswers((prev) => ({
      ...prev,
      single: { ...prev.single, [questionId]: optionIndex },
    }));
  };

  const handleMultipleToggle = (questionId: number, optionIndex: number, maxAllowed: number) => {
    if (answers.checked[questionId]) return;
    const currentSelected = answers.multiple[questionId] || [];
    const updated = currentSelected.includes(optionIndex)
      ? currentSelected.filter((i) => i !== optionIndex)
      : currentSelected.length >= maxAllowed
      ? currentSelected
      : [...currentSelected, optionIndex];

    setAnswers((prev) => ({
      ...prev,
      multiple: { ...prev.multiple, [questionId]: updated },
    }));
  };

  const handleTextChange = (questionId: number, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      text: { ...prev.text, [questionId]: value },
    }));
  };

  const handleNextOrVerify = () => {
    if (!currentQ) return;
    if (!answers.checked[currentQ.id]) {
      if (!hasUserAnswered(currentQ, answers)) return;
      setAnswers((prev) => ({
        ...prev,
        checked: { ...prev.checked, [currentQ.id]: true },
      }));
    } else if (currentIndex < total - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRepeatAll = () => {
    setAnswers({
      single: {},
      multiple: {},
      text: {},
      checked: {},
      shuffledOptions: generateShuffledOptions(questions),
    });
    setCurrentIndex(0);
    setShowResults(false);
  };

  const isCurrentChecked = currentQ ? !!answers.checked[currentQ.id] : false;
  const isCurrentAnswered = currentQ ? hasUserAnswered(currentQ, answers) : false;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* HORNÍ SOUHRNNÝ PANEL */}
      <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] border-2 border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded-md bg-indigo-100 text-indigo-700 font-bold text-xs uppercase px-2">
                {badgeText}
              </span>
              <span className="text-xs text-slate-400 font-semibold">• {total} kontrolních otázek</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">{title}</h2>
            {subtitle && <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {answeredCount === total && !showResults && (
              <button
                type="button"
                onClick={() => setShowResults(true)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
              >
                <Trophy className="w-3.5 h-3.5" />
                Zobrazit vyhodnocení
              </button>
            )}
            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              title="Vyresetovat odpovědi a náhodně promíchat možnosti"
              className="px-4 py-2 rounded-xl text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 transition-colors text-xs font-bold flex items-center gap-2 cursor-pointer shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Resetovat vše
            </button>
          </div>
        </div>

        {/* UKAZATEL SKÓRE & LIŠTA ČÍSEL OTÁZEK */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">Zodpovězeno:</span>
              <span className="font-mono font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-200">
                {answeredCount} z {total}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">Průběžná úspěšnost:</span>
              <span className="font-mono font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200">
                {correctCount} z {total} ({percentage} %)
              </span>
            </div>
          </div>

          <div className={`grid grid-cols-10 ${total > 15 ? 'sm:grid-cols-20' : 'sm:grid-cols-10'} gap-1.5`}>
            {questions.map((q, idx) => {
              const checked = answers.checked[q.id];
              const correct = isQuestionCorrect(q, answers);
              const isCurrent = !showResults && currentIndex === idx;

              let chipStyle = 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200';
              if (checked) {
                chipStyle = correct
                  ? 'bg-emerald-500 text-white border-emerald-600'
                  : 'bg-rose-500 text-white border-rose-600';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowResults(false);
                  }}
                  className={`h-8 rounded-lg font-mono font-bold text-xs flex items-center justify-center border transition-all cursor-pointer ${chipStyle} ${
                    isCurrent ? 'ring-2 ring-indigo-600 ring-offset-2 scale-105' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* HLAVNÍ PLOCHA: VÝSLEDKY NEBO KROKOVÁNÍ OTÁZEK */}
      {showResults ? (
        <TopicReviewResultsView
          total={total}
          correctCount={correctCount}
          percentage={percentage}
          failedQuestions={failedQuestions}
          answers={answers}
          onRepeatAll={handleRepeatAll}
          onReviewQuestions={() => {
            setCurrentIndex(0);
            setShowResults(false);
          }}
        />
      ) : (
        <div className="space-y-6">
          <TopicReviewQuestionCard
            question={currentQ}
            index={currentIndex}
            total={total}
            answers={answers}
            categoryIcons={categoryIcons}
            onSingleSelect={handleSingleSelect}
            onMultipleToggle={handleMultipleToggle}
            onTextChange={handleTextChange}
            onEnterKey={handleNextOrVerify}
          />

          {/* Navigační lišta */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
              }}
              disabled={currentIndex === 0}
              className="px-5 py-3 rounded-2xl bg-white border-2 border-slate-200 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed font-bold text-xs uppercase tracking-wider text-slate-700 transition-all flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              Předchozí
            </button>

            <span className="text-xs font-bold text-slate-400">
              Otázka {currentIndex + 1} z {total}
            </span>

            <button
              type="button"
              onClick={handleNextOrVerify}
              disabled={!isCurrentChecked && !isCurrentAnswered}
              className={`px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-sm active:scale-95 ${
                isCurrentChecked
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 disabled:opacity-35 disabled:cursor-not-allowed text-white'
              }`}
            >
              {isCurrentChecked ? (
                <>
                  <span>{currentIndex < total - 1 ? 'Další otázka' : 'Zobrazit celkový výsledek'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Vyhodnotit</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={resetConfirmOpen}
        title="Resetovat kvíz?"
        message="Opravdu chcete vyresetovat všechny odpovědi a začít znovu s novým pořadím možností?"
        confirmLabel="Resetovat vše"
        tone="danger"
        onCancel={() => setResetConfirmOpen(false)}
        onConfirm={() => {
          setResetConfirmOpen(false);
          handleRepeatAll();
        }}
      />
    </div>
  );
}
