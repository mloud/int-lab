'use client';

import React, { useState } from 'react';
import { BookOpen, Monitor, FileText, Presentation } from 'lucide-react';
import { FsChapterShell } from '../souborove-systemy/FsShared';
import GuiEnvironmentTheoryTab from './GuiEnvironmentTheoryTab';
import GuiDesktopSimulatorTab from './GuiDesktopSimulatorTab';
import GuiEnvironmentLabTab from './GuiEnvironmentLabTab';
import GuiPresentationsTab from './GuiPresentationsTab';

interface GuiEnvironmentChapterProps {
  onBack: () => void;
}

type Gui1Tab = 'theory' | 'sim' | 'lab' | 'presentations';

export default function GuiEnvironmentChapter({ onBack }: GuiEnvironmentChapterProps) {
  const [activeTab, setActiveTab] = useState<Gui1Tab>('theory');

  const tabs = [
    { id: 'theory', label: 'Teorie & Zkratky', icon: BookOpen },
    { id: 'sim', label: 'Simulátor plochy Win 11', icon: Monitor },
    { id: 'lab', label: 'Praktický list (OS)', icon: FileText },
    { id: 'presentations', label: 'Studentské prezentace', icon: Presentation },
  ];

  return (
    <FsChapterShell
      chapterNumber={1}
      totalChapters={2}
      title="Grafické rozhraní:"
      highlight="Prostředí OS, konfigurace a ergonomie"
      subtitle="Anatomie plochy Windows 11, procesy explorer.exe a dwm.exe, rychlá konfigurace přes Win+X a .cpl applety a efektivní ovládání oken."
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={(id) => setActiveTab(id as Gui1Tab)}
      onBack={onBack}
    >
      {activeTab === 'theory' && <GuiEnvironmentTheoryTab />}
      {activeTab === 'sim' && <GuiDesktopSimulatorTab />}
      {activeTab === 'lab' && <GuiEnvironmentLabTab />}
      {activeTab === 'presentations' && <GuiPresentationsTab />}
    </FsChapterShell>
  );
}
