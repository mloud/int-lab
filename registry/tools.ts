import type { ComponentType } from 'react';
import { Workflow, ScanFace } from 'lucide-react';

export interface StandaloneTool {
  id: string;
  tag: string;
  title: string;
  shortSubtitle: string;
  description: string;
  route: string;
  icon: ComponentType<{ className?: string }>;
  gradient: string;
  actionLabel?: string;
}

/**
 * Nezávislý registr samostatných výukových nástrojů a laboratoří
 * zobrazovaných v odděleném panelu „Nástroje & Laboratoře“ na hlavní stránce IntLab.
 */
export const STANDALONE_TOOLS: StandaloneTool[] = [
  {
    id: 'vyvojove-diagramy',
    tag: 'NÁSTROJ',
    title: 'Editor vývojových diagramů',
    shortSubtitle: 'Kreslení algoritmů · PNG / SVG / JSON',
    description:
      'Samostatné kreslicí plátno pro návrh algoritmů, cyklů i podprogramů s exportem do PNG, SVG a JSON.',
    route: '/nastroje/vyvojove-diagramy',
    icon: Workflow,
    gradient: 'from-indigo-500 to-violet-600',
    actionLabel: 'Otevřít editor',
  },
  {
    id: 'ar-lab',
    tag: 'AR LAB',
    title: 'Laboratoř AR',
    shortSubtitle: 'Rozšířená realita do mobilu',
    description: 'Interaktivní 3D modely a rozšířená realita pro prohlížení na mobilním telefonu.',
    route: '/informatika/ar',
    icon: ScanFace,
    gradient: 'from-rose-500 to-pink-500',
    actionLabel: 'Otevřít AR',
  },
];
