'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import CategoryLayout from '@/components/layout/CategoryLayout';
import MicrobitLedChapter from '@/components/specializovana/programovani/microbit/MicrobitLedChapter';

export default function MicrobitLedPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="LED displej a vývojové diagramy"
      category="specializovana"
      parent={{ title: 'micro:bit', path: '/specializovana/programovani/microbit' }}
    >
      <MicrobitLedChapter onBack={() => router.push('/specializovana/programovani/microbit')} />
    </CategoryLayout>
  );
}
