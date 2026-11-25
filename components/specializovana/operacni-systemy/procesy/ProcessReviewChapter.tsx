'use client';

import React, { useState } from 'react';
import {
  Activity,
  GitBranch,
  HardDrive,
  HelpCircle,
  Layers,
  RefreshCw,
} from 'lucide-react';
import { FsChapterShell, FsTab } from '../souborove-systemy/FsShared';
import TopicReviewQuiz from '@/components/ui/TopicReviewQuiz';
import { PROCESS_REVIEW_QUESTIONS } from './opakovani/processReviewQuestionsData';

interface ProcessReviewChapterProps {
  onBack: () => void;
}

export default function ProcessReviewChapter({ onBack }: ProcessReviewChapterProps) {
  const [activeTab, setActiveTab] = useState<'quiz'>('quiz');

  const tabs: FsTab[] = [
    { id: 'quiz', label: 'Souhrnné opakování (17 otázek)', icon: HelpCircle },
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    'Procesy a vznik': <Layers className="w-3.5 h-3.5" />,
    Multitasking: <RefreshCw className="w-3.5 h-3.5" />,
    'Stavy procesu': <Activity className="w-3.5 h-3.5" />,
    Vlákna: <GitBranch className="w-3.5 h-3.5" />,
    'Virtuální paměť': <HardDrive className="w-3.5 h-3.5" />,
  };

  return (
    <FsChapterShell
      chapterNumber={6}
      totalChapters={6}
      title="Opakování:"
      highlight="Procesy, vlákna a paměť"
      subtitle="Souhrnné procvičení kapitol PR1–PR5 po jedné otázce s okamžitým rozborem správného řešení."
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={() => setActiveTab('quiz')}
      onBack={onBack}
    >
      <TopicReviewQuiz
        storageKey="intlab_oss1_procesy_review_v1"
        title="Souhrnné opakování: Procesy a paměť (PR1–PR5)"
        subtitle="Projdi si 17 otázek napříč celým blokem: vznik procesu, multitasking, stavy procesu, vlákna a virtuální paměť. Po každé odpovědi uvidíš detailní vysvětlení."
        badgeText="OSS 1 • Opakování PR1–PR5"
        questions={PROCESS_REVIEW_QUESTIONS}
        categoryIcons={categoryIcons}
      />
    </FsChapterShell>
  );
}
