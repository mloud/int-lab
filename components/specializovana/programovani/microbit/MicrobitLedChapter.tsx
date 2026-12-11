"use client";

import React, { useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { TeacherPinToggle } from './MicrobitShared';
import { MicrobitLedTasks } from './led/MicrobitLedTasks';

interface MicrobitLedChapterProps {
  onBack?: () => void;
}

export default function MicrobitLedChapter({ onBack }: MicrobitLedChapterProps) {
  const [teacherMode, setTeacherMode] = useState(false);

  return (
    <FsChapterShell
      chapterNumber={2}
      totalChapters={2}
      title="micro:bit:"
      highlight="LED displej a vývojové diagramy"
      icon={<LayoutGrid className="w-8 h-8 text-white" />}
      onBack={onBack}
    >
      <TeacherPinToggle teacherMode={teacherMode} setTeacherMode={setTeacherMode} />
      <MicrobitLedTasks teacherMode={teacherMode} />
    </FsChapterShell>
  );
}
