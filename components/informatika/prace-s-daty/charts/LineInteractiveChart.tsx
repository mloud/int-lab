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

export const LineInteractiveChart: React.FC<ChartSubProps> = ({
  puzzle,
  chartValues,
  checked,
  onChartChange,
}) => {
  const W = 480;
  const H = 260;
  const padL = 44;
  const padR = 24;
  const padT = 22;
  const padB = 44;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const numCats = puzzle.categories.length;

  const ticks: number[] = [];
  for (let v = 0; v <= puzzle.maxValue; v += puzzle.step) {
    ticks.push(v);
  }
  const labelStep = ticks.length > 9 ? 2 : 1;

  const getValue = (cIdx: number): number => {
    const key = cellKey(0, cIdx);
    if (key in puzzle.chartEditable) {
      return chartValues[key] ?? puzzle.chartEditable[key];
    }
    return puzzle.series[0].values[cIdx];
  };

  const xFor = (cIdx: number) =>
    numCats === 1 ? padL + plotW / 2 : padL + (cIdx / (numCats - 1)) * plotW;
  const yFor = (val: number) => padT + plotH - (val / puzzle.maxValue) * plotH;

  const handleColClick = (e: React.MouseEvent<SVGRectElement>, cIdx: number) => {
    const key = cellKey(0, cIdx);
    if (!(key in puzzle.chartEditable)) return;
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const clickYInViewBox = ((e.clientY - rect.top) / rect.height) * H;
    const ratio = Math.max(0, Math.min(1, (padT + plotH - clickYInViewBox) / plotH));
    const snapped = Math.max(
      0,
      Math.min(puzzle.maxValue, Math.round((ratio * puzzle.maxValue) / puzzle.step) * puzzle.step)
    );
    onChartChange(key, snapped);
  };

  const lineColor = puzzle.series[0].color;
  const pointsStr = puzzle.categories
    .map((_, cIdx) => `${xFor(cIdx)},${yFor(getValue(cIdx))}`)
    .join(' ');
  const editableKeys = Object.keys(puzzle.chartEditable);
  const colHitW = Math.min(58, plotW / Math.max(1, numCats));

  return (
    <div className="space-y-4 w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[500px] mx-auto block select-none"
        role="img"
        aria-label={`Spojnicový graf: ${puzzle.title}`}
      >
        {/* Vodorovná mřížka */}
        {ticks.map((t, idx) => {
          const y = yFor(t);
          const showLabel = idx % labelStep === 0 || idx === ticks.length - 1;
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={t === 0 ? '#64748b' : '#e2e8f0'}
                strokeWidth={t === 0 ? 2 : 1.2}
              />
              {showLabel && (
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[11px] font-bold"
                >
                  {t}
                </text>
              )}
            </g>
          );
        })}

        {/* Svislá pomocná vodítka pro jednotlivé kategorie */}
        {puzzle.categories.map((cat, cIdx) => {
          const x = xFor(cIdx);
          const key = cellKey(0, cIdx);
          const isEditable = key in puzzle.chartEditable;
          const val = getValue(cIdx);
          const expected = puzzle.series[0].values[cIdx];
          const isRight = checked && isEditable && val === expected;
          const isWrong = checked && isEditable && val !== expected;

          return (
            <g key={cat}>
              <line
                x1={x}
                y1={padT}
                x2={x}
                y2={padT + plotH}
                stroke={isEditable ? '#bae6fd' : '#f1f5f9'}
                strokeWidth={isEditable ? 2 : 1}
                strokeDasharray={isEditable ? '4 4' : undefined}
              />
              {isEditable && (
                <rect
                  x={x - colHitW / 2}
                  y={padT}
                  width={colHitW}
                  height={plotH}
                  rx={8}
                  fill={
                    isRight
                      ? 'rgba(16, 185, 129, 0.08)'
                      : isWrong
                      ? 'rgba(244, 63, 94, 0.08)'
                      : 'rgba(6, 182, 212, 0.08)'
                  }
                  stroke={isRight ? '#10b981' : isWrong ? '#f43f5e' : '#06b6d4'}
                  strokeWidth={1.8}
                  strokeDasharray="5 4"
                  className="cursor-pointer hover:fill-cyan-100/60"
                  onClick={(e) => handleColClick(e, cIdx)}
                />
              )}
              <text
                x={x}
                y={padT + plotH + 22}
                textAnchor="middle"
                className="fill-slate-700 text-[11.5px] font-bold"
              >
                {cat}
              </text>
            </g>
          );
        })}

        {/* Svislá osa */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#64748b" strokeWidth={2} />

        {/* Spojnice */}
        <polyline
          fill="none"
          stroke={lineColor}
          strokeWidth={3.2}
          strokeLinejoin="round"
          strokeLinecap="round"
          points={pointsStr}
          className="pointer-events-none"
        />

        {/* Body na spojnici */}
        {puzzle.categories.map((cat, cIdx) => {
          const x = xFor(cIdx);
          const val = getValue(cIdx);
          const y = yFor(val);
          const key = cellKey(0, cIdx);
          const isEditable = key in puzzle.chartEditable;
          const expected = puzzle.series[0].values[cIdx];
          const isRight = checked && isEditable && val === expected;
          const isWrong = checked && isEditable && val !== expected;

          return (
            <g key={`pt-${cat}`} className="pointer-events-none">
              {isEditable && (
                <circle
                  cx={x}
                  cy={y}
                  r={12}
                  fill="none"
                  stroke={isRight ? '#10b981' : isWrong ? '#f43f5e' : '#06b6d4'}
                  strokeWidth={2.5}
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={isEditable ? 7 : 6}
                fill="#ffffff"
                stroke={isEditable ? (isRight ? '#10b981' : isWrong ? '#f43f5e' : lineColor) : '#e11d48'}
                strokeWidth={3}
              />
              {isEditable && (
                <text
                  x={x}
                  y={Math.max(padT + 12, y - 15)}
                  textAnchor="middle"
                  className={`font-mono text-[11px] font-black ${
                    isRight ? 'fill-emerald-700' : isWrong ? 'fill-rose-700' : 'fill-cyan-800'
                  }`}
                >
                  {val}
                </text>
              )}
            </g>
          );
        })}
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
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: lineColor }} />
                <span>{puzzle.categories[cIdx]}:</span>
                <button
                  type="button"
                  aria-label={`Snížit bod ${puzzle.categories[cIdx]}`}
                  onClick={() => onChartChange(key, Math.max(0, val - puzzle.step))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono font-black min-w-[1.5rem] text-center">{val}</span>
                <button
                  type="button"
                  aria-label={`Zvýšit bod ${puzzle.categories[cIdx]}`}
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
