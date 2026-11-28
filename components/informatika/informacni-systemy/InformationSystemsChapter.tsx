'use client';
import React, { useState } from 'react';
import { BookOpen, Sparkles, LayoutGrid, ClipboardCheck } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { InformationSystemsDiscoveryTab } from './InformationSystemsDiscoveryTab';
import { InformationSystemsTheoryTab } from './InformationSystemsTheoryTab';
import {
  InformationSystemsActivitiesTab,
  ActivityId,
} from './InformationSystemsActivitiesTab';
import { InformationSystemsTestTab } from './test/InformationSystemsTestTab';

interface InformationSystemsChapterProps {
  onBack?: () => void;
}

export const InformationSystemsChapter: React.FC<InformationSystemsChapterProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'diskuze' | 'teorie' | 'aktivity' | 'test'>('diskuze');
  const [activeActivity, setActiveActivity] = useState<ActivityId>('lunchsys');

  const tabs = [
    { id: 'diskuze', label: 'Řízená diskuze', icon: Sparkles },
    { id: 'teorie', label: 'Přehled teorie', icon: BookOpen },
    { id: 'aktivity', label: 'Aktivity', icon: LayoutGrid },
    { id: 'test', label: 'Test', icon: ClipboardCheck },
  ];

  return (
    <FsChapterShell
      title="Informační systémy"
      highlight="a role uživatelů"
      subtitle="Z čeho se skládá informační systém, proč se přihlašujeme a jak fungují role v žákovské knížce."
      onBack={onBack}
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={(tabId) => setActiveTab(tabId as 'diskuze' | 'teorie' | 'aktivity' | 'test')}
    >
      {activeTab === 'diskuze' && (
        <InformationSystemsDiscoveryTab
          onGoToSimulator={() => {
            setActiveActivity('simulator');
            setActiveTab('aktivity');
          }}
          onGoToTheory={() => setActiveTab('teorie')}
        />
      )}
      {activeTab === 'teorie' && <InformationSystemsTheoryTab />}
      {activeTab === 'aktivity' && (
        <InformationSystemsActivitiesTab
          activeActivity={activeActivity}
          onSelectActivity={setActiveActivity}
        />
      )}
      {activeTab === 'test' && <InformationSystemsTestTab />}
    </FsChapterShell>
  );
};

export default InformationSystemsChapter;
