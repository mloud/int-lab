'use client';

import React from 'react';
import { DeclarativeWorksheet } from '@/components/ui/WorksheetKit';
import { SANDBOX_WORKSHEET_SCHEMA } from './sandboxWorksheetData';

export default function SandboxLabTab() {
  return (
    <div className="animate-in fade-in duration-300">
      <DeclarativeWorksheet schema={SANDBOX_WORKSHEET_SCHEMA} />
    </div>
  );
}
