'use client';

import React from 'react';
import { ArrowLeft, Cpu, Layers } from 'lucide-react';
import TopicReviewQuiz from '@/components/ui/TopicReviewQuiz';
import { TEST_REVIEW_QUESTIONS } from './testReviewData';

interface TestReviewQuizProps {
  onBack: () => void;
}

export default function TestReviewQuiz({ onBack }: TestReviewQuizProps) {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] border-4 border-white shadow-2xl p-6 sm:p-10">
        <div className="mb-6 pb-5 border-b border-slate-100">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            Zpět na přehled OSS 1
          </button>
        </div>

        <TopicReviewQuiz
          storageKey="intlab_oss1_test01_review_v2"
          title="Procvičování na test 1"
          subtitle="Vyzkoušejte si cvičné otázky z Hardwaru a Architektury OS před hodnocenou prací. Po vyhodnocení každé otázky se dozvíte správné řešení a podrobné vysvětlení."
          badgeText="Příprava na hodnocenou práci"
          questions={TEST_REVIEW_QUESTIONS}
          categoryIcons={{
            'Část A — Hardware': <Cpu className="w-3.5 h-3.5" />,
            'Část B — Operační systémy': <Layers className="w-3.5 h-3.5" />,
          }}
        />
      </div>
    </div>
  );
}
