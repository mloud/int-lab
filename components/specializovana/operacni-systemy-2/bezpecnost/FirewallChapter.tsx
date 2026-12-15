'use client';

import React from 'react';
import { Layers, Activity, FileText } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import FirewallTheoryTab from './firewall/FirewallTheoryTab';
import FirewallSimulatorTab from './firewall/FirewallSimulatorTab';
import FirewallLabTab from './firewall/FirewallLabTab';

interface FirewallChapterProps {
  onBack: () => void;
}

type FirewallTabId = 'teorie' | 'simulator' | 'laborator';

export default function FirewallChapter({ onBack }: FirewallChapterProps) {
  const [activeTab, setActiveTab] = useLocalStorage<FirewallTabId>(
    'firewall_chapter_active_tab',
    'teorie'
  );

  const safeTab: FirewallTabId =
    activeTab === 'simulator' || activeTab === 'laborator' ? activeTab : 'teorie';

  const tabs = [
    { id: 'teorie', label: 'Teorie & Schémata', icon: Layers },
    { id: 'simulator', label: 'Simulátor HTTPS', icon: Activity },
    { id: 'laborator', label: 'Praktický list', icon: FileText },
  ];

  return (
    <FsChapterShell
      chapterNumber={6}
      totalChapters={10}
      title="Paketový firewall na koncovém zařízení"
      subtitle="Vrátný na síťové kartě: příchozí a odchozí pravidla, síťové profily Windows, sledování živých spojení v resmon.exe a konfigurace v wf.msc."
      tabs={tabs}
      activeTab={safeTab}
      onTabChange={(id) => setActiveTab(id as FirewallTabId)}
      onBack={onBack}
      accentColor="border-indigo-500"
    >
      {safeTab === 'teorie' && <FirewallTheoryTab />}
      {safeTab === 'simulator' && <FirewallSimulatorTab />}
      {safeTab === 'laborator' && <FirewallLabTab />}
    </FsChapterShell>
  );
}
