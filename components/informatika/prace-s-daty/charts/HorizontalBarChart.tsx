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

export const HorizontalBarChart: React.FC<ChartSubProps> = ({
  puzzle,
  chartValues,
  checked,
  onChartChange,
}) => {
  const numCats = puzzle.categories.length;
  const W = 480;
  const rowH = 44;
  const padL = 88;
  const padR = 24;
  const padT = 16;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = numCats * rowH;
  const H = padT + plotH + padB;

  const ticks: number[] = [];
  for (let v = 0; v <= puzzle.maxValue; v += puzzle.step) {
    ticks.push(v);
  }
  const labelStep = ticks.length > 10 ? 2 : 1;

  const valToX = (val: number) => padL + (val / puzzle.maxValue) * plotW;

  const getValue = (cIdx: number): number => {
    const key = cellKey(0, cIdx);
    if (key in puzzle.chartEditable) {
      return chartValues[key] ?? puzzle.chartEditable[key];
    }
    return puzzle.series[0].values[cIdx];
  };

  const handleRowClick = (e: React.MouseEvent<SVGRectElement>, cIdx: number) => {
    const key = cellKey(0, cIdx);
    if (!(key in puzzle.chartEditable)) return;
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const clickXInViewBox = ((e.clientX - rect.left) / rect.width) * W;
    const ratio = Math.max(0, Math.min(1, (clickXInViewBox - padL) / plotW));
    const snapped = Math.max(
      0,
      Math.min(puzzle.maxValue, Math.round((ratio * puzzle.maxValue) / puzzle.step) * puzzle.step)
    );
    onChartChange(key, snapped);
  };

  const editableKeys = Object.keys(puzzle.chartEditable);
  const barColor = puzzle.series[0].color;

  return (
    <div className="space-y-4 w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[500px] mx-auto block select-none"
        role="img"
        aria-label={`Vodorovný pruhový graf: ${puzzle.title}`}
      >
        {/* Svislá mřížka */}
        {ticks.map((t, idx) => {
          const x = valToX(t);
          const showLabel = idx % labelStep === 0 || idx === ticks.length - 1;
          return (
            <g key={t}>
              <line
                x1={x}
                y1={padT}
                x2={x}
                y2={padT + plotH}
                stroke={t === 0 ? '#64748b' : '#e2e8f0'}
                strokeWidth={t === 0 ? 2 : 1.2}
              />
              {showLabel && (
                <text
                  x={x}
                  y={padT + plotH + 20}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[11px] font-bold"
                >
                  {t}
                </text>
              )}
            </g>
          );
        })}

        {/* Vodorovné pruhy */}
        {puzzle.categories.map((cat, cIdx) => {
          const key = cellKey(0, cIdx);
          const isEditable = key in puzzle.chartEditable;
          const val = getValue(cIdx);
          const expected = puzzle.series[0].values[cIdx];
          const yTop = padT + cIdx * rowH;
          const barH = 24;
          const barY = yTop + (rowH - barH) / 2;
          const barW = Math.max(0, valToX(val) - padL);
          const isRight = checked && isEditable && val === expected;
          const isWrong = checked && isEditable && val !== expected;

          return (
            <g key={cat}>
              <text
                x={padL - 10}
                y={yTop + rowH / 2 + 4}
                textAnchor="end"
                className="fill-slate-700 text-[12px] font-bold"
              >
                {cat}
              </text>

              {isEditable && (
                <rect
                  x={padL}
                  y={barY - 4}
                  width={plotW}
                  height={barH + 8}
                  rx={8}
                  fill={
                    isRight
                      ? 'rgba(16, 185, 129, 0.08)'
                      : isWrong
                      ? 'rgba(244, 63, 94, 0.08)'
                      : 'rgba(6, 182, 212, 0.08)'
                  }
                  stroke={isRight ? '#10b981' : isWrong ? '#f43f5e' : '#06b6d4'}
                  strokeWidth={2}
                  strokeDasharray="5 4"
                  className="cursor-pointer hover:fill-cyan-100/60"
                  onClick={(e) => handleRowClick(e, cIdx)}
                />
              )}

              <rect
                x={padL}
                y={barY}
                width={barW}
                height={barH}
                rx={barW > 4 ? 6 : 2}
                fill={barColor}
                opacity={0.94}
                className={isEditable ? 'cursor-pointer transition-all duration-150' : ''}
                onClick={isEditable ? (e) => handleRowClick(e, cIdx) : undefined}
              />

              {isEditable && (
                <text
                  x={Math.min(W - padR - 4, padL + barW + 8)}
                  y={yTop + rowH / 2 + 4}
                  textAnchor="start"
                  className={`font-mono text-[11px] font-black pointer-events-none ${
                    isRight ? 'fill-emerald-700' : isWrong ? 'fill-rose-700' : 'fill-cyan-800'
                  }`}
                >
                  {val}
                </text>
              )}
            </g>
          );
        })}

        <line
          x1={padL}
          y1={padT + plotH}
          x2={W - padR}
          y2={padT + plotH}
          stroke="#64748b"
          strokeWidth={2}
        />
      </svg>

      {editableKeys.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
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
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: barColor }} />
                <span>{puzzle.categories[cIdx]}:</span>
                <button
                  type="button"
                  aria-label={`Snížit ${puzzle.categories[cIdx]}`}
                  onClick={() => onChartChange(key, Math.max(0, val - puzzle.step))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono font-black min-w-[1.5rem] text-center">{val}</span>
                <button
                  type="button"
                  aria-label={`Zvýšit ${puzzle.categories[cIdx]}`}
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
