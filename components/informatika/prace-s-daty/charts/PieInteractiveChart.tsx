'use client';

import React from 'react';
import { Minus, Plus, Check, X } from 'lucide-react';
import { DataMatchPuzzle, cellKey } from '../dataMatchTypes';

interface ChartSubProps {
  puzzle: DataMatchPuzzle;
  chartValues: Record<string, number>;
  checked: boolean;
  onChartChange: (key: string, value: number) => void;
}

const DEFAULT_SLICE_COLORS = ['#8b5cf6', '#f97316', '#ec4899', '#0d9488', '#3b82f6'];

const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
};

const describeSlice = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
  const sweep = endAngle - startAngle;
  if (sweep >= 359.9) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
};

export const PieInteractiveChart: React.FC<ChartSubProps> = ({
  puzzle,
  chartValues,
  checked,
  onChartChange,
}) => {
  const cx = 175;
  const cy = 122;
  const r = 84;
  const colors = puzzle.categoryColors || DEFAULT_SLICE_COLORS;

  const getValue = (cIdx: number): number => {
    const key = cellKey(0, cIdx);
    if (key in puzzle.chartEditable) {
      return chartValues[key] ?? puzzle.chartEditable[key];
    }
    return puzzle.series[0].values[cIdx];
  };

  const values = puzzle.categories.map((_, cIdx) => getValue(cIdx));
  const total = Math.max(1, values.reduce((a, b) => a + b, 0));

  let currentAngle = 0;
  const slices = puzzle.categories.map((cat, cIdx) => {
    const val = values[cIdx];
    const sweep = (val / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sweep;
    const midAngle = startAngle + sweep / 2;
    currentAngle = endAngle;
    return {
      cat,
      cIdx,
      val,
      startAngle,
      endAngle,
      midAngle,
      color: colors[cIdx % colors.length],
    };
  });

  const editableKeys = Object.keys(puzzle.chartEditable);

  return (
    <div className="space-y-4 w-full">
      <svg
        viewBox="0 0 350 245"
        className="w-full max-w-[360px] mx-auto block select-none"
        role="img"
        aria-label={`Výsečový graf: ${puzzle.title}`}
      >
        {slices.map((s) => {
          if (s.val <= 0) return null;
          const key = cellKey(0, s.cIdx);
          const isEditable = key in puzzle.chartEditable;
          const expected = puzzle.series[0].values[s.cIdx];
          const isRight = checked && isEditable && s.val === expected;
          const isWrong = checked && isEditable && s.val !== expected;
          const labelPos = polarToCartesian(cx, cy, r + 24, s.midAngle);

          return (
            <g key={s.cat}>
              <path
                d={describeSlice(cx, cy, r, s.startAngle, s.endAngle)}
                fill={s.color}
                stroke={
                  isEditable
                    ? isRight
                      ? '#10b981'
                      : isWrong
                      ? '#f43f5e'
                      : '#0f172a'
                    : '#ffffff'
                }
                strokeWidth={isEditable ? 3 : 2.5}
                strokeDasharray={isEditable && !checked ? '6 3' : undefined}
              />
              <text
                x={labelPos.x}
                y={labelPos.y + 5}
                textAnchor="middle"
                className={`font-mono text-[14px] font-black ${
                  isEditable
                    ? isRight
                      ? 'fill-emerald-700'
                      : isWrong
                      ? 'fill-rose-700'
                      : 'fill-cyan-800'
                    : 'fill-slate-900'
                }`}
              >
                {s.val}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Ovládání pro upravitelné výseče */}
      {editableKeys.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {editableKeys.map((key) => {
            const cIdx = Number(key.split(':')[1]);
            const val = getValue(cIdx);
            const expected = puzzle.series[0].values[cIdx];
            const isRight = checked && val === expected;
            const isWrong = checked && val !== expected;

            return (
              <div
                key={key}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 text-xs font-bold ${
                  isRight
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                    : isWrong
                    ? 'bg-rose-50 border-rose-400 text-rose-900'
                    : 'bg-cyan-50/70 border-cyan-300 text-slate-800'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-black/15"
                  style={{ backgroundColor: colors[cIdx % colors.length] }}
                />
                <span>{puzzle.categories[cIdx]}:</span>
                <button
                  type="button"
                  aria-label={`Zmenšit výseč ${puzzle.categories[cIdx]}`}
                  onClick={() => onChartChange(key, Math.max(0, val - puzzle.step))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono font-black min-w-[1.5rem] text-center">{val}</span>
                <button
                  type="button"
                  aria-label={`Zvětšit výseč ${puzzle.categories[cIdx]}`}
                  onClick={() => onChartChange(key, Math.min(puzzle.maxValue, val + puzzle.step))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
                {isRight && <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />}
                {isWrong && <X className="w-3.5 h-3.5 text-rose-600 stroke-[3]" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
