"use client";

import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { TeacherPinToggle } from './MicrobitShared';
import { MicrobitIntroTasks } from './uvod/MicrobitIntroTasks';

interface MicrobitIntroChapterProps {
  onBack?: () => void;
}

export default function MicrobitIntroChapter({ onBack }: MicrobitIntroChapterProps) {
  const [teacherMode, setTeacherMode] = useState(false);

  return (
    <FsChapterShell
      chapterNumber={1}
      totalChapters={2}
      title="micro:bit:"
      highlight="Úvod — Neznámé zařízení"
      icon={<Cpu className="w-8 h-8 text-white" />}
      onBack={onBack}
    >
      <TeacherPinToggle teacherMode={teacherMode} setTeacherMode={setTeacherMode} />
      <MicrobitIntroTasks teacherMode={teacherMode} />
    </FsChapterShell>
  );
}
