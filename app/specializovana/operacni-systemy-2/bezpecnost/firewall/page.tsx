'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import FirewallChapter from '@/components/specializovana/operacni-systemy-2/bezpecnost/FirewallChapter';
import CategoryLayout from '@/components/layout/CategoryLayout';

export default function FirewallPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Paketový firewall na koncovém zařízení"
      category="specializovana"
      parent={{ title: 'Bezpečnost 1', path: '/specializovana/operacni-systemy-2/bezpecnost' }}
    >
      <FirewallChapter onBack={() => router.push('/specializovana/operacni-systemy-2/bezpecnost')} />
    </CategoryLayout>
  );
}
