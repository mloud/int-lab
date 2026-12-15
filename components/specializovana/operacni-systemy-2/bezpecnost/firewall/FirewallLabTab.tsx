'use client';

import React from 'react';
import { DeclarativeWorksheet } from '@/components/ui/WorksheetKit';
import { FIREWALL_WORKSHEET_SCHEMA } from './firewallWorksheetData';

export default function FirewallLabTab() {
  return (
    <div className="animate-in fade-in duration-300">
      <DeclarativeWorksheet schema={FIREWALL_WORKSHEET_SCHEMA} />
    </div>
  );
}
