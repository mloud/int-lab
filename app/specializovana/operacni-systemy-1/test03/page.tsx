'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import ProcessMemoryTestWorksheet from '@/components/specializovana/operacni-systemy/ProcessMemoryTestWorksheet';
import CategoryLayout from '@/components/layout/CategoryLayout';

export default function Page() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Hodnocená práce: Procesy a paměť"
      category="specializovana"
      parent={{ title: 'Operační systémy 1', path: '/specializovana/operacni-systemy-1' }}
    >
      <ProcessMemoryTestWorksheet
        onBack={() => router.push('/specializovana/operacni-systemy-1')}
      />
    </CategoryLayout>
  );
}
