'use client';

import React from 'react';
import DynamicSubchapterHub from '@/components/curriculum/DynamicSubchapterHub';
import CategoryLayout from '@/components/layout/CategoryLayout';

export default function MicrobitHubPage() {
  return (
    <CategoryLayout
      title="micro:bit"
      category="specializovana"
      parent={{ title: 'Programování a hry 1', path: '/specializovana/programovani' }}
    >
      <DynamicSubchapterHub chapterId="microbit" />
    </CategoryLayout>
  );
}
