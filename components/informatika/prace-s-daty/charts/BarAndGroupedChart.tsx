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

export const BarAndGroupedChart: React.FC<ChartSubProps> = ({
  puzzle,
  chartValues,
  checked,
  onChartChange,
}) => {
  const W = 480;
  const H = 260;
  const padL = 44;
  const padR = 16;
  const padT = 22;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const numCats = puzzle.categories.length;
  const numSeries = puzzle.series.length;
  const groupW = plotW / numCats;
  const innerPad = Math.max(8, groupW * 0.14);
  const availGroupW = groupW - innerPad * 2;
  const barGap = numSeries > 1 ? 6 : 0;
  const barW = Math.min(54, (availGroupW - barGap * (numSeries - 1)) / numSeries);

  const ticks: number[] = [];
  for (let v = 0; v <= puzzle.maxValue; v += puzzle.step) {
    ticks.push(v);
  }
  const labelStep = ticks.length > 9 ? 2 : 1;

  const valueToY = (val: number) => padT + plotH - (val / puzzle.maxValue) * plotH;

  const getValue = (sIdx: number, cIdx: number): number => {
    const key = cellKey(sIdx, cIdx);
    if (key in puzzle.chartEditable) {
      return chartValues[key] ?? puzzle.chartEditable[key];
    }
    return puzzle.series[sIdx].values[cIdx];
  };

  const handleSlotClick = (
    e: React.MouseEvent<SVGRectElement>,
    sIdx: number,
    cIdx: number
  ) => {
    const key = cellKey(sIdx, cIdx);
    if (!(key in puzzle.chartEditable)) return;
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const clickYInViewBox = ((e.clientY - rect.top) / rect.height) * H;
    const ratio = Math.max(0, Math.min(1, (padT + plotH - clickYInViewBox) / plotH));
    const rawVal = ratio * puzzle.maxValue;
    const snapped = Math.max(
      0,
      Math.min(puzzle.maxValue, Math.round(rawVal / puzzle.step) * puzzle.step)
    );
    onChartChange(key, snapped);
  };

  const editableKeys = Object.keys(puzzle.chartEditable);

  return (
    <div className="space-y-4 w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[500px] mx-auto block select-none"
        role="img"
        aria-label={`Interaktivní graf: ${puzzle.title}`}
      >
        {/* Vodorovná mřížka */}
        {ticks.map((t, idx) => {
          const y = valueToY(t);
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

        {/* Svislá osa */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#64748b" strokeWidth={2} />

        {/* Sloupce po kategoriích */}
        {puzzle.categories.map((cat, cIdx) => {
          const groupCenterX = padL + cIdx * groupW + groupW / 2;
          const totalBarsW = numSeries * barW + (numSeries - 1) * barGap;
          const startX = groupCenterX - totalBarsW / 2;

          return (
            <g key={cat}>
              {puzzle.series.map((s, sIdx) => {
                const key = cellKey(sIdx, cIdx);
                const isEditable = key in puzzle.chartEditable;
                const val = getValue(sIdx, cIdx);
                const expected = s.values[cIdx];
                const x = startX + sIdx * (barW + barGap);
                const y = valueToY(val);
                const barH = Math.max(0, padT + plotH - y);
                const isRight = checked && isEditable && val === expected;
                const isWrong = checked && isEditable && val !== expected;

                return (
                  <g key={key}>
                    {/* Interaktivní klikací oblast celého sloupce */}
                    {isEditable && (
                      <rect
                        x={x - 3}
                        y={padT}
                        width={barW + 6}
                        height={plotH}
                        rx={8}
                        fill={
                          isRight
                            ? 'rgba(16, 185, 129, 0.08)'
                            : isWrong
                            ? 'rgba(244, 63, 94, 0.08)'
                            : 'rgba(6, 182, 212, 0.08)'
                        }
                        stroke={
                          isRight ? '#10b981' : isWrong ? '#f43f5e' : '#06b6d4'
                        }
                        strokeWidth={2}
                        strokeDasharray="5 4"
                        className="cursor-pointer transition-colors hover:fill-cyan-100/60"
                        onClick={(e) => handleSlotClick(e, sIdx, cIdx)}
                      />
                    )}

                    {/* Samotný barevný sloupec */}
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={barH}
                      rx={barH > 4 ? 6 : 2}
                      fill={s.color}
                      opacity={isEditable ? 0.92 : 0.95}
                      className={isEditable ? 'cursor-pointer transition-all duration-150' : ''}
                      onClick={isEditable ? (e) => handleSlotClick(e, sIdx, cIdx) : undefined}
                    />

                    {/* Štítek aktuální hodnoty pouze u upravitelného sloupce */}
                    {isEditable && (
                      <text
                        x={x + barW / 2}
                        y={Math.max(padT + 14, y - 6)}
                        textAnchor="middle"
                        className={`font-mono text-[11px] font-black pointer-events-none ${
                          isRight
                            ? 'fill-emerald-700'
                            : isWrong
                            ? 'fill-rose-700'
                            : 'fill-cyan-800'
                        }`}
                      >
                        {val}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Popisek kategorie pod osou X */}
              <text
                x={groupCenterX}
                y={padT + plotH + 22}
                textAnchor="middle"
                className="fill-slate-700 text-[11.5px] font-bold"
              >
                {cat}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Přímé krokové ovládání pro upravitelné sloupce */}
      {editableKeys.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {editableKeys.map((key) => {
            const [sIdx, cIdx] = key.split(':').map(Number);
            const val = getValue(sIdx, cIdx);
            const expected = puzzle.series[sIdx].values[cIdx];
            const isRight = checked && val === expected;
            const isWrong = checked && val !== expected;
            const label =
              numSeries > 1
                ? `${puzzle.categories[cIdx]} · ${puzzle.series[sIdx].name}`
                : puzzle.categories[cIdx];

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
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: puzzle.series[sIdx].color }}
                />
                <span>{label}:</span>
                <button
                  type="button"
                  aria-label={`Snížit ${label}`}
                  onClick={() => onChartChange(key, Math.max(0, val - puzzle.step))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-mono font-black min-w-[1.5rem] text-center">{val}</span>
                <button
                  type="button"
                  aria-label={`Zvýšit ${label}`}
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
