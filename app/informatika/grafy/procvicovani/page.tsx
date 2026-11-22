'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import ChartsPracticeChapter from '@/components/informatika/grafy/procvicovani/ChartsPracticeChapter';

export default function ProcvicovaniGrafuPage() {
  const router = useRouter();

  return (
    <ChartsPracticeChapter onBack={() => router.push('/informatika/grafy')} />
  );
}
