"use client";

import React from 'react';

interface LedShapeItem {
  name: string;
  matrix: number[][];
}

interface DifficultyTier {
  id: string;
  label: string;
  subtitle: string;
  badgeClass: string;
  cardClass: string;
  shapes: LedShapeItem[];
}

const DIFFICULTY_TIERS: DifficultyTier[] = [
  {
    id: 'basic',
    label: '1. Základ',
    subtitle: 'Jednoduchý cyklus (stejný rozsah 0..4)',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    cardClass: 'bg-emerald-50/50 border-emerald-200',
    shapes: [
      {
        name: 'Písmeno T',
        matrix: [
          [1, 1, 1, 1, 1],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
        ],
      },
      {
        name: 'Znak +',
        matrix: [
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
          [1, 1, 1, 1, 1],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
        ],
      },
      {
        name: 'Rámeček',
        matrix: [
          [1, 1, 1, 1, 1],
          [1, 0, 0, 0, 1],
          [1, 0, 0, 0, 1],
          [1, 0, 0, 0, 1],
          [1, 1, 1, 1, 1],
        ],
      },
    ],
  },
  {
    id: 'medium',
    label: '2. Střední',
    subtitle: 'Různé délky čar, výpočet souřadnic nebo podmínka',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    cardClass: 'bg-amber-50/50 border-amber-200',
    shapes: [
      {
        name: 'Písmeno F',
        matrix: [
          [1, 1, 1, 1, 1],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
        ],
      },
      {
        name: 'Písmeno P',
        matrix: [
          [1, 1, 1, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
        ],
      },
      {
        name: 'Šipka ↑',
        matrix: [
          [0, 0, 1, 0, 0],
          [0, 1, 1, 1, 0],
          [1, 0, 1, 0, 1],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
        ],
      },
    ],
  },
  {
    id: 'challenge',
    label: '3. Výzva',
    subtitle: 'Vnořený cyklus (2 proměnné x a y)',
    badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    cardClass: 'bg-indigo-50/50 border-indigo-200',
    shapes: [
      {
        name: 'Čtverec 3×3',
        matrix: [
          [0, 0, 0, 0, 0],
          [0, 1, 1, 1, 0],
          [0, 1, 1, 1, 0],
          [0, 1, 1, 1, 0],
          [0, 0, 0, 0, 0],
        ],
      },
      {
        name: 'Schody (◣)',
        matrix: [
          [1, 0, 0, 0, 0],
          [1, 1, 0, 0, 0],
          [1, 1, 1, 0, 0],
          [1, 1, 1, 1, 0],
          [1, 1, 1, 1, 1],
        ],
      },
      {
        name: 'Šachovnice',
        matrix: [
          [1, 0, 1, 0, 1],
          [0, 1, 0, 1, 0],
          [1, 0, 1, 0, 1],
          [0, 1, 0, 1, 0],
          [1, 0, 1, 0, 1],
        ],
      },
    ],
  },
];

function MiniLedMatrix({ matrix, label }: { matrix: number[][]; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        role="img"
        aria-label={`LED vzor 5x5: ${label}`}
        className="grid grid-cols-5 gap-1 p-2 rounded-xl bg-slate-900 border-2 border-slate-700 shadow-xs"
      >
        {matrix.flat().map((lit, idx) => (
          <span
            key={idx}
            className={`w-2.5 h-2.5 rounded-[3px] ${
              lit
                ? 'bg-rose-500 shadow-[0_0_5px_rgba(244,63,94,0.85)] border border-rose-300/80'
                : 'bg-slate-700/70 border border-slate-600/40'
            }`}
          />
        ))}
      </div>
      <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">
        {label}
      </span>
    </div>
  );
}

/**
 * 3 stupňované úrovně tvarů na 5×5 LED displeji s náhledy mřížek
 * (skutečný růst algoritmické obtížnosti: 1 cyklus -> různé meze/krok -> vnořený cyklus).
 */
export const LedPatternGallery: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {DIFFICULTY_TIERS.map((tier) => (
        <div
          key={tier.id}
          className={`p-4 rounded-2xl border-2 ${tier.cardClass} flex flex-col gap-3`}
        >
          <div className="space-y-1">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-lg border text-[11px] font-black uppercase tracking-wider ${tier.badgeClass}`}
            >
              {tier.label}
            </span>
            <p className="text-xs font-semibold text-slate-600 leading-snug">
              {tier.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 justify-items-center">
            {tier.shapes.map((shape) => (
              <MiniLedMatrix key={shape.name} matrix={shape.matrix} label={shape.name} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
