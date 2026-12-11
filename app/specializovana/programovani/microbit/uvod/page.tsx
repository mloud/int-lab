'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import CategoryLayout from '@/components/layout/CategoryLayout';
import MicrobitIntroChapter from '@/components/specializovana/programovani/microbit/MicrobitIntroChapter';

export default function MicrobitIntroPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Úvod: Neznámé zařízení"
      category="specializovana"
      parent={{ title: 'micro:bit', path: '/specializovana/programovani/microbit' }}
    >
      <MicrobitIntroChapter onBack={() => router.push('/specializovana/programovani/microbit')} />
    </CategoryLayout>
  );
}
