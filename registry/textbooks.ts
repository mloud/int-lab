import type { ComponentType } from 'react';
import { Cpu } from 'lucide-react';

export interface StandaloneTextbook {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  /** Cílová URL — buď statické HTML v public/ucebnice/..., nebo nativní Next.js routa. */
  href: string;
  /** True u statických HTML učebnic v public/ (použije přímou navigaci prohlížeče bez RSC). */
  isStaticHtml?: boolean;
  icon: ComponentType<{ className?: string }>;
  gradient: string;
  accentText: string;
  actionLabel?: string;
}

/**
 * Nezávislý registr interaktivních webových učebnic (mimo dělení na ročníky).
 * Každá nová učebnice se zobrazí v sekci „Interaktivní učebnice“ na hlavní stránce.
 */
export const STANDALONE_TEXTBOOKS: StandaloneTextbook[] = [
  {
    id: 'microbit',
    badge: '11 lekcí · MakeCode',
    title: 'Učebnice BBC micro:bit',
    subtitle: 'Programování v MakeCode od prvního LED bodu po senzory a hry',
    description:
      'Základy blokového programování v MakeCode: práce s LED displejem, cykly, proměnnými, hrami a senzory.',
    highlights: ['LED & cykly', 'Tlačítka & hry', 'Akcelerometr & kompas', 'Měření světla'],
    href: '/ucebnice/microbit/index.html',
    isStaticHtml: true,
    icon: Cpu,
    gradient: 'from-teal-600 via-emerald-600 to-cyan-700',
    accentText: 'text-teal-700',
    actionLabel: 'Otevřít učebnici',
  },
];
