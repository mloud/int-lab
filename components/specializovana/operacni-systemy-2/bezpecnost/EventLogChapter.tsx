'use client';

import React from 'react';
import { Layers, Terminal, FileText } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import EventLogTheoryTab from './udalosti/EventLogTheoryTab';
import EventLogSimulatorTab from './udalosti/simulator/EventLogSimulatorTab';
import EventLogLabTab from './udalosti/EventLogLabTab';

interface EventLogChapterProps {
  onBack: () => void;
}

export default function EventLogChapter({ onBack }: EventLogChapterProps) {
  const [activeTab, setActiveTab] = useLocalStorage<'teorie' | 'simulator' | 'laborator'>(
    'eventlog_chapter_active_tab',
    'teorie'
  );

  const tabs = [
    { id: 'teorie', label: 'Teorie & Schémata', icon: Layers },
    { id: 'simulator', label: 'Simulátor logu', icon: Terminal },
    { id: 'laborator', label: 'Praktický list', icon: FileText },
  ];

  return (
    <FsChapterShell
      chapterNumber={4}
      totalChapters={4}
      title="Systémový žurnál událostí"
      highlight="& Bezpečnostní audit"
      subtitle="Černá skříňka Windows (eventvwr.msc): protokoly Systém, Aplikace a Zabezpečení, klíčová Event ID a filtrace bezpečnostních stop."
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={(id) => setActiveTab(id as 'teorie' | 'simulator' | 'laborator')}
      onBack={onBack}
      accentColor="border-blue-500"
    >
      {activeTab === 'teorie' && <EventLogTheoryTab />}
      {activeTab === 'simulator' && <EventLogSimulatorTab />}
      {activeTab === 'laborator' && <EventLogLabTab />}
    </FsChapterShell>
  );
}
