'use client';

import React from 'react';
import DynamicSubchapterHub from '@/components/curriculum/DynamicSubchapterHub';
import CategoryLayout from '@/components/layout/CategoryLayout';

export default function PraceSDatyHubPage() {
  return (
    <CategoryLayout
      title="Práce s daty"
      category="informatika"
      parent={{ title: 'Informatika 6', path: '/informatika/6' }}
    >
      <DynamicSubchapterHub chapterId="prace-s-daty" />
    </CategoryLayout>
  );
}
