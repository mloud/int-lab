'use client';

import React from 'react';
import { Check, X } from 'lucide-react';
import { DataMatchPuzzle, cellKey } from './dataMatchTypes';

interface DataMatchTableProps {
  puzzle: DataMatchPuzzle;
  tableInputs: Record<string, string>;
  checked: boolean;
  onInputChange: (key: string, value: string) => void;
  onEnterKey?: () => void;
}

export const DataMatchTable: React.FC<DataMatchTableProps> = ({
  puzzle,
  tableInputs,
  checked,
  onInputChange,
  onEnterKey,
}) => {
  const missingSet = new Set(puzzle.tableMissing);

  const renderValueCell = (seriesIdx: number, catIdx: number) => {
    const key = cellKey(seriesIdx, catIdx);
    const expected = puzzle.series[seriesIdx].values[catIdx];
    const isMissing = missingSet.has(key);

    if (!isMissing) {
      return (
        <span className="font-mono font-black text-base text-slate-900">
          {expected}
        </span>
      );
    }

    const raw = tableInputs[key] ?? '';
    const parsed = raw.trim() === '' ? NaN : Number(raw.trim().replace(',', '.'));
    const isCorrect = checked && !Number.isNaN(parsed) && parsed === expected;
    const isWrong = checked && !isCorrect;

    return (
      <div className="inline-flex items-center justify-center gap-1.5">
        <input
          type="text"
          inputMode="numeric"
          aria-label={`Doplň hodnotu pro ${puzzle.categories[catIdx]} (${puzzle.series[seriesIdx].name})`}
          value={raw}
          placeholder="?"
          onChange={(e) => {
            const clean = e.target.value.replace(/[^0-9.,-]/g, '');
            onInputChange(key, clean);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onEnterKey) onEnterKey();
          }}
          className={`w-16 h-10 text-center font-mono font-black text-base rounded-xl border-2 focus:outline-none transition-all ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
              : isWrong
              ? 'bg-rose-50 border-rose-500 text-rose-900'
              : 'bg-cyan-50/70 border-cyan-400 text-slate-900 focus:border-cyan-600 focus:bg-white shadow-2xs'
          }`}
        />
        {isCorrect && <Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" />}
        {isWrong && <X className="w-4 h-4 text-rose-600 shrink-0 stroke-[3]" />}
      </div>
    );
  };

  const renderColorDot = (color?: string) =>
    color ? (
      <span
        className="inline-block w-3 h-3 rounded-full shrink-0 border border-black/15"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
    ) : null;

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-sm flex items-center justify-center h-full">
      <div className="w-full overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white">
          {puzzle.tableLayout === 'vertical' && (
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-800 border-b-2 border-slate-200">
                <tr>
                  <th className="p-3 text-left font-black text-xs uppercase tracking-wider">
                    {puzzle.categoryHeader}
                  </th>
                  <th className="p-3 text-center font-black text-xs uppercase tracking-wider">
                    {puzzle.valueHeader}
                    {puzzle.unit ? ` (${puzzle.unit})` : ''}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {puzzle.categories.map((cat, catIdx) => (
                  <tr key={cat} className="hover:bg-slate-50/70">
                    <td className="p-3 font-bold text-slate-800">
                      <div className="flex items-center gap-2">
                        {renderColorDot(puzzle.categoryColors?.[catIdx])}
                        <span>{cat}</span>
                      </div>
                    </td>
                    <td className="p-2.5 text-center">{renderValueCell(0, catIdx)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {puzzle.tableLayout === 'horizontal' && (
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-800 border-b-2 border-slate-200">
                <tr>
                  <th className="p-3 text-left font-black text-xs uppercase tracking-wider bg-slate-200/60">
                    {puzzle.categoryHeader}
                  </th>
                  {puzzle.categories.map((cat, catIdx) => (
                    <th key={cat} className="p-3 text-center font-black text-xs text-slate-800">
                      <div className="inline-flex items-center justify-center gap-1.5">
                        {renderColorDot(puzzle.categoryColors?.[catIdx])}
                        <span>{cat}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 font-black text-xs uppercase tracking-wider text-slate-700 bg-slate-50 border-r border-slate-200">
                    {puzzle.valueHeader}
                  </td>
                  {puzzle.categories.map((cat, catIdx) => (
                    <td key={cat} className="p-3 text-center border-l border-slate-100">
                      {renderValueCell(0, catIdx)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}

          {puzzle.tableLayout === 'matrix' && !puzzle.matrixSeriesAsRows && (
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-800 border-b-2 border-slate-200">
                <tr>
                  <th className="p-3 text-left font-black text-xs uppercase tracking-wider bg-slate-200/60">
                    {puzzle.categoryHeader}
                  </th>
                  {puzzle.series.map((s) => (
                    <th key={s.name} className="p-3 text-center font-black text-xs text-slate-800">
                      <div className="inline-flex items-center justify-center gap-1.5">
                        {renderColorDot(s.color)}
                        <span>{s.name}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {puzzle.categories.map((cat, catIdx) => (
                  <tr key={cat} className="hover:bg-slate-50/70">
                    <td className="p-3 font-bold text-slate-800 bg-slate-50/70 border-r border-slate-200">
                      {cat}
                    </td>
                    {puzzle.series.map((s, sIdx) => (
                      <td key={s.name} className="p-3 text-center border-l border-slate-100">
                        {renderValueCell(sIdx, catIdx)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {puzzle.tableLayout === 'matrix' && puzzle.matrixSeriesAsRows && (
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-800 border-b-2 border-slate-200">
                <tr>
                  <th className="p-3 text-left font-black text-xs uppercase tracking-wider bg-slate-200/60">
                    {puzzle.categoryHeader}
                  </th>
                  {puzzle.categories.map((cat) => (
                    <th key={cat} className="p-3 text-center font-black text-xs text-slate-800">
                      {cat}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {puzzle.series.map((s, sIdx) => (
                  <tr key={s.name} className="hover:bg-slate-50/70">
                    <td className="p-3 font-bold text-slate-800 bg-slate-50/70 border-r border-slate-200">
                      <div className="flex items-center gap-2">
                        {renderColorDot(s.color)}
                        <span>{s.name}</span>
                      </div>
                    </td>
                    {puzzle.categories.map((cat, catIdx) => (
                      <td key={cat} className="p-3 text-center border-l border-slate-100">
                        {renderValueCell(sIdx, catIdx)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
    </div>
  );
};
