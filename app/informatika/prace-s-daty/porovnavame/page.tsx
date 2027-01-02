'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import CategoryLayout from '@/components/layout/CategoryLayout';
import DataPresentationChapter from '@/components/informatika/prace-s-daty/DataPresentationChapter';

export default function PorovnavameDataPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Porovnáváme a prezentujeme data"
      category="informatika"
      parent={{ title: 'Práce s daty', path: '/informatika/prace-s-daty' }}
    >
      <DataPresentationChapter onBack={() => router.push('/informatika/prace-s-daty')} />
    </CategoryLayout>
  );
}
