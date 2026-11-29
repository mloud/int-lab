'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import EventLogChapter from '@/components/specializovana/operacni-systemy-2/bezpecnost/EventLogChapter';
import CategoryLayout from '@/components/layout/CategoryLayout';

export default function EventLogPage() {
  const router = useRouter();

  return (
    <CategoryLayout
      title="Systémový žurnál událostí a bezpečnostní audit"
      category="specializovana"
      parent={{ title: 'Bezpečnost 1', path: '/specializovana/operacni-systemy-2/bezpecnost' }}
    >
      <EventLogChapter onBack={() => router.push('/specializovana/operacni-systemy-2/bezpecnost')} />
    </CategoryLayout>
  );
}
