'use client';

import React from 'react';
import { DataMatchPuzzle } from './dataMatchTypes';
import { BarAndGroupedChart } from './charts/BarAndGroupedChart';
import { HorizontalBarChart } from './charts/HorizontalBarChart';
import { LineInteractiveChart } from './charts/LineInteractiveChart';
import { PieInteractiveChart } from './charts/PieInteractiveChart';

interface DataMatchChartProps {
  puzzle: DataMatchPuzzle;
  chartValues: Record<string, number>;
  checked: boolean;
  onChartChange: (key: string, value: number) => void;
}

export const DataMatchChart: React.FC<DataMatchChartProps> = ({
  puzzle,
  chartValues,
  checked,
  onChartChange,
}) => {
  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-center gap-4 h-full">
      {/* Barevná legenda u sdružených grafů */}
      {puzzle.series.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-700">
          {puzzle.series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-sm inline-block border border-black/10"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.name}</span>
            </span>
          ))}
        </div>
      )}

      <div className="flex-1 flex items-center justify-center">
        {(puzzle.chartType === 'bar' || puzzle.chartType === 'grouped-bar') && (
          <BarAndGroupedChart
            puzzle={puzzle}
            chartValues={chartValues}
            checked={checked}
            onChartChange={onChartChange}
          />
        )}
        {puzzle.chartType === 'hbar' && (
          <HorizontalBarChart
            puzzle={puzzle}
            chartValues={chartValues}
            checked={checked}
            onChartChange={onChartChange}
          />
        )}
        {puzzle.chartType === 'line' && (
          <LineInteractiveChart
            puzzle={puzzle}
            chartValues={chartValues}
            checked={checked}
            onChartChange={onChartChange}
          />
        )}
        {puzzle.chartType === 'pie' && (
          <PieInteractiveChart
            puzzle={puzzle}
            chartValues={chartValues}
            checked={checked}
            onChartChange={onChartChange}
          />
        )}
      </div>
    </div>
  );
};
