import type { ComponentType } from 'react';
import { Blocks, Cpu, Layers } from 'lucide-react';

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
 * Doplní správný Next.js basePath (např. `/int-lab` na GitHub Pages) ke statickým
 * cestám v `public/`, na které se přechází mimo Next.js router.
 */
export function resolveStaticAssetHref(href: string): string {
  const clean = href.startsWith('/') ? href : `/${href}`;
  const envBase = (process.env.__NEXT_ROUTER_BASEPATH || '').replace(/\/$/, '');
  if (envBase) {
    return clean.startsWith(`${envBase}/`) ? clean : `${envBase}${clean}`;
  }
  if (typeof window !== 'undefined') {
    const p = window.location.pathname;
    if (p === '/int-lab' || p.startsWith('/int-lab/')) {
      return clean.startsWith('/int-lab/') ? clean : `/int-lab${clean}`;
    }
  }
  return clean;
}

/**
 * Nezávislý registr interaktivních webových učebnic (mimo dělení na ročníky).
 * Každá nová učebnice se zobrazí v sekci „Interaktivní učebnice“ na hlavní stránce.
 */
export const STANDALONE_TEXTBOOKS: StandaloneTextbook[] = [
  {
    id: 'microbit',
    badge: '14 lekcí · MakeCode',
    title: 'Učebnice BBC micro:bit',
    subtitle: 'Programování v MakeCode od prvního LED bodu po senzory, hry a rádio',
    description:
      'Základy blokového programování v MakeCode: práce s LED displejem, cykly, proměnnými, hrami, senzory a rádiovou komunikací.',
    highlights: ['LED & cykly', 'Tlačítka & hry', 'Senzory & kompas', 'Síť & rádio'],
    href: '/ucebnice/microbit/index.html',
    isStaticHtml: true,
    icon: Cpu,
    gradient: 'from-teal-600 via-emerald-600 to-cyan-700',
    accentText: 'text-teal-700',
    actionLabel: 'Otevřít učebnici',
  },
  {
    id: 'ai-tvorba',
    badge: 'Příprava + Dialog AI + 3 metody',
    title: 'Tvorba aplikací s AI',
    subtitle: 'Od 4 kroků přípravy projektu po funkční webovou nebo .exe aplikaci',
    description:
      '4kroková příprava projektu s řetězcem statických promptů, adaptivní Dialog s AI pro výběr nástroje, 12 hotových ukázek a návody na export.',
    highlights: ['Příprava (4 kroky)', 'Dialog s AI', 'Canvas & AI Studio', 'Antigravity (.exe)'],
    href: '/ucebnice/ai-tvorba/index.html',
    isStaticHtml: true,
    icon: Layers,
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    accentText: 'text-indigo-700',
    actionLabel: 'Otevřít učebnici',
  },
  {
    id: 'scratch',
    badge: '3 lekce · Scratch 3.0',
    title: 'Učebnice Scratch',
    subtitle: 'Projektové programování v blocích Scratch 3.0 krok za krokem',
    description:
      'Tvorba interaktivních projektů ve Scratch 3.0: kreslící program s perem, závody aut pro 2 hráče, chytání jablka, události a proměnné.',
    highlights: ['Kreslící program', 'Závody aut (2 hráči)', 'Chytání jablka', 'Události & vstupy'],
    href: '/ucebnice/scratch/index.html',
    isStaticHtml: true,
    icon: Blocks,
    gradient: 'from-amber-500 via-orange-500 to-orange-600',
    accentText: 'text-orange-700',
    actionLabel: 'Otevřít učebnici',
  },
];
