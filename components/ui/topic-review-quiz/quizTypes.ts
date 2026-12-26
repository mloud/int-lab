import React from 'react';

export type ReviewQuestionType = 'single' | 'multiple' | 'fill' | 'calc';

export interface ReviewQuestion {
  id: number;
  type: ReviewQuestionType;
  category?: string;
  question: string;
  options?: string[];
  correctIndices?: number[]; // pro single a multiple
  correctAnswers?: string[]; // pro fill a calc (alternativní platné tvary)
  expectedFormat?: string;
  explanation: string;
}

export interface TopicReviewQuizProps {
  storageKey: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  questions: ReviewQuestion[];
  categoryIcons?: Record<string, React.ReactNode>;
}

export interface UserAnswersState {
  single: Record<number, number>; // questionId -> originalOptionIndex
  multiple: Record<number, number[]>; // questionId -> originalOptionIndices
  text: Record<number, string>; // questionId -> entered text
  checked: Record<number, boolean>; // questionId -> has user checked answer
  shuffledOptions?: Record<number, number[]>; // questionId -> shuffled original indices
}

/** Fisher-Yates náhodné promíchání možností všech otázek. */
export function generateShuffledOptions(questions: ReviewQuestion[]): Record<number, number[]> {
  const result: Record<number, number[]> = {};
  for (const q of questions) {
    if (q.options && q.options.length > 0) {
      const indices = q.options.map((_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      result[q.id] = indices;
    }
  }
  return result;
}

/** Kontrola, zda uživatel na otázku už zvolil/vyplnil odpověď. */
export function hasUserAnswered(q: ReviewQuestion, answers: UserAnswersState): boolean {
  if (q.type === 'single') {
    return answers.single[q.id] !== undefined;
  }
  if (q.type === 'multiple') {
    const selected = answers.multiple[q.id] || [];
    const needed = q.correctIndices?.length || 2;
    return selected.length === needed;
  }
  if (q.type === 'fill' || q.type === 'calc') {
    return !!(answers.text[q.id] || '').trim();
  }
  return false;
}

/** Vyhodnocení správnosti zkontrolované otázky. */
export function isQuestionCorrect(q: ReviewQuestion, answers: UserAnswersState): boolean {
  if (!answers.checked[q.id]) return false;

  if (q.type === 'single') {
    const selected = answers.single[q.id];
    return selected !== undefined && q.correctIndices?.includes(selected) === true;
  }

  if (q.type === 'multiple') {
    const selected = answers.multiple[q.id] || [];
    const correct = q.correctIndices || [];
    if (selected.length !== correct.length) return false;
    return correct.every((idx) => selected.includes(idx));
  }

  if (q.type === 'fill' || q.type === 'calc') {
    const val = (answers.text[q.id] || '').trim().toLowerCase();
    if (!val) return false;

    const isStringMatch = (q.correctAnswers || []).some((ans) => ans.toLowerCase().trim() === val);
    if (isStringMatch) return true;

    if (q.type === 'calc') {
      const cleanedInput = val.replace(',', '.').replace(/[^0-9.-]/g, '');
      const numInput = parseFloat(cleanedInput);
      if (!isNaN(numInput)) {
        for (const ans of q.correctAnswers || []) {
          const cleanedExpected = ans.replace(',', '.').replace(/[^0-9.-]/g, '');
          const numExpected = parseFloat(cleanedExpected);
          if (!isNaN(numExpected) && Math.abs(numInput - numExpected) < 0.06) {
            return true;
          }
        }
      }
    }
    return false;
  }

  return false;
}
