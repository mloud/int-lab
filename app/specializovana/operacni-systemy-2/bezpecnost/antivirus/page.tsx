'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import SandboxAntivirusChapter from '@/components/specializovana/operacni-systemy-2/bezpecnost/SandboxAntivirusChapter';
import CategoryLayout from '@/components/layout/CategoryLayout';

export default function AntivirusPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Antivirus"
      category="specializovana"
      parent={{ title: 'Bezpečnost 1', path: '/specializovana/operacni-systemy-2/bezpecnost' }}
    >
      <SandboxAntivirusChapter onBack={() => router.push('/specializovana/operacni-systemy-2/bezpecnost')} />
    </CategoryLayout>
  );
}
