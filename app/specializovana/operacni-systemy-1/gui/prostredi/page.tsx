'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import CategoryLayout from '@/components/layout/CategoryLayout';
import GuiEnvironmentChapter from '@/components/specializovana/operacni-systemy/gui/GuiEnvironmentChapter';

export default function GuiEnvironmentPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Prostředí OS, konfigurace a ergonomie"
      category="specializovana"
      parent={{
        title: 'Grafické rozhraní Windows 11',
        path: '/specializovana/operacni-systemy-1/gui',
      }}
    >
      <GuiEnvironmentChapter
        onBack={() => router.push('/specializovana/operacni-systemy-1/gui')}
      />
    </CategoryLayout>
  );
}
