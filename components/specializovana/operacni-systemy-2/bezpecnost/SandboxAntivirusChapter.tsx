'use client';

import React from 'react';
import { Layers, FileText } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import SandboxTheoryTab from './izolace/SandboxTheoryTab';
import SandboxLabTab from './izolace/SandboxLabTab';

interface SandboxAntivirusChapterProps {
  onBack: () => void;
}

export default function SandboxAntivirusChapter({ onBack }: SandboxAntivirusChapterProps) {
  const [activeTab, setActiveTab] = useLocalStorage<'teorie' | 'laborator'>(
    'sandbox_av_chapter_active_tab',
    'teorie'
  );

  const safeTab = activeTab === 'laborator' ? 'laborator' : 'teorie';

  const tabs = [
    { id: 'teorie', label: 'Teorie & Schémata', icon: Layers },
    { id: 'laborator', label: 'Praktický list', icon: FileText },
  ];

  return (
    <FsChapterShell
      chapterNumber={5}
      totalChapters={10}
      title="Antivirus"
      subtitle="Jak antivirus chrání Windows před spuštěním souboru i za běhu procesu v RAM, karanténa, riziko výjimek, bezpečný test EICAR a izolovaný Sandbox."
      tabs={tabs}
      activeTab={safeTab}
      onTabChange={(id) => setActiveTab(id as 'teorie' | 'laborator')}
      onBack={onBack}
      accentColor="border-indigo-500"
    >
      {safeTab === 'teorie' && <SandboxTheoryTab />}
      {safeTab === 'laborator' && <SandboxLabTab />}
    </FsChapterShell>
  );
}
