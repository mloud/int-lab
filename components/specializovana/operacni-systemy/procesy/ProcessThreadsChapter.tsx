'use client';

import React, { useState } from 'react';
import { GitBranch, Zap, ClipboardList } from 'lucide-react';
import { FsChapterShell, FsTab } from '../souborove-systemy/FsShared';
import { ProcessThreadsChapterProps, ProcessThreadsTabId } from './vlakna/ProcessThreadsTypes';
import { ProcessThreadsTheoryTab } from './vlakna/ProcessThreadsTheoryTab';
import { ProcessThreadsDemoTab } from './vlakna/ProcessThreadsDemoTab';
import { ProcessThreadsLabTab } from './vlakna/ProcessThreadsLabTab';

export default function ProcessThreadsChapter({ onBack }: ProcessThreadsChapterProps) {
  const [activeTab, setActiveTab] = useState<ProcessThreadsTabId>('theory');

  const tabs: FsTab[] = [
    { id: 'theory', label: 'Teorie & Schémata', icon: GitBranch },
    { id: 'demo', label: 'Jednovláknový vs. Vícevláknový běh', icon: Zap },
    { id: 'lab', label: 'Praktický list', icon: ClipboardList },
  ];

  return (
    <FsChapterShell
      chapterNumber={4}
      totalChapters={5}
      title="Vlákna (Threads):"
      highlight="Dělníci uvnitř procesu"
      subtitle="Jak vlákna rozšiřují model procesu v RAM, proč aplikace nezamrzají a jak funguje sdílená paměť na vícejádrových procesorech."
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={(id) => setActiveTab(id as ProcessThreadsTabId)}
      onBack={onBack}
    >
      {activeTab === 'theory' && <ProcessThreadsTheoryTab />}
      {activeTab === 'demo' && <ProcessThreadsDemoTab />}
      {activeTab === 'lab' && <ProcessThreadsLabTab />}
    </FsChapterShell>
  );
}
