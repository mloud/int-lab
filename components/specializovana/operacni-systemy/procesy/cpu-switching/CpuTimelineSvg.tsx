'use client';

import React from 'react';
import { Clock } from 'lucide-react';
import { CpuStepInfo } from './cpuSwitchingData';

interface CpuTimelineSvgProps {
  step: number;
  isWithIo: boolean;
  current: CpuStepInfo;
}

export const CpuTimelineSvg: React.FC<CpuTimelineSvgProps> = ({
  step,
  isWithIo,
  current,
}) => {
  const wordBlockEnd = isWithIo ? 420 : 510;
  const switch2End = isWithIo ? 470 : 560;

  return (
    <div className="pt-1 border-t border-slate-100">
      <div className="flex items-center justify-between mb-1 px-1">
        <span className="text-[11px] font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-indigo-600" />
          <span>Časový průběh na procesoru (CPU)</span>
        </span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1 font-bold text-emerald-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <span>Kalkulačka</span>
          </span>
          <span className="flex items-center gap-1 font-bold text-amber-800">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>Jádro (Režie)</span>
          </span>
          <span className="flex items-center gap-1 font-bold text-blue-800">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <span>Word</span>
          </span>
        </div>
      </div>

      <div className="w-full flex justify-center overflow-x-auto">
        <svg viewBox="0 0 760 105" className="w-full max-w-[760px] h-auto select-none font-sans overflow-visible">
          <defs>
            <marker id="diag-arrow-sm" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0f172a" />
            </marker>
          </defs>

          <text x="88" y="24" textAnchor="end" className="text-[10px] font-black fill-emerald-800">Kalkulačka</text>
          <text x="88" y="50" textAnchor="end" className="text-[10px] font-black fill-amber-800">Jádro OS</text>
          <text x="88" y="76" textAnchor="end" className="text-[10px] font-black fill-blue-800">Word</text>

          <line x1="95" y1="8" x2="95" y2="88" stroke="#0f172a" strokeWidth="2" />
          <line x1="95" y1="88" x2="745" y2="88" stroke="#0f172a" strokeWidth="2" markerEnd="url(#diag-arrow-sm)" />

          <text x="100" y="100" textAnchor="start" className="text-[10px] font-mono font-bold fill-slate-900">0 ms</text>
          <text x="280" y="100" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">20 ms</text>
          <text x={wordBlockEnd} y="100" textAnchor="middle" className="text-[10px] font-mono fill-slate-500">
            {isWithIo ? '30 ms' : '40 ms'}
          </text>
          <text x="440" y="100" textAnchor="middle" className="text-[10px] font-bold fill-slate-700">
            Čas na procesoru (CPU) ➔
          </text>

          {/* ŘÁDEK 1: KALKULAČKA */}
          <g>
            <rect x="100" y="12" width="180" height="18" rx="3" fill="#059669" opacity={step <= 3 ? 1 : 0.4} />
            <text x="190" y="25" textAnchor="middle" className="text-[10px] font-bold fill-white">Kalkulačka</text>

            <rect x={switch2End} y="12" width={isWithIo ? 200 : 140} height="18" rx="3" fill="#059669" opacity={step >= 8 ? 1 : 0.3} />
            <text x={switch2End + (isWithIo ? 100 : 70)} y="25" textAnchor="middle" className="text-[10px] font-bold fill-white">Kalkulačka</text>
          </g>

          {/* ŘÁDEK 2: JÁDRO OS */}
          <g>
            <rect x="280" y="38" width="50" height="18" rx="3" fill="#d97706" opacity={step === 4 ? 1 : 0.35} />
            <text x="305" y="51" textAnchor="middle" className="text-[9px] font-black fill-white">OS</text>

            <rect x={wordBlockEnd} y="38" width="50" height="18" rx="3" fill="#d97706" opacity={(isWithIo && step === 7) || (!isWithIo && step === 8) ? 1 : 0.35} />
            <text x={wordBlockEnd + 25} y="51" textAnchor="middle" className="text-[9px] font-black fill-white">OS</text>
          </g>

          {/* ŘÁDEK 3: WORD */}
          <g>
            <rect x="330" y="64" width={isWithIo ? 90 : 180} height="18" rx="3" fill={isWithIo ? '#e11d48' : '#2563eb'} opacity={step >= 5 && step <= 7 ? 1 : 0.4} />
            <text x={330 + (isWithIo ? 45 : 90)} y="77" textAnchor="middle" className="text-[10px] font-bold fill-white">Word</text>
          </g>

          {/* ČERVENÁ SVISLÁ RYSKA */}
          <g className="transition-all duration-300">
            <line x1={current.timelineX} y1="6" x2={current.timelineX} y2="90" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="3 2" />
            <polygon points={`${current.timelineX - 5},4 ${current.timelineX + 5},4 ${current.timelineX},10`} fill="#dc2626" />
            <rect x={current.timelineX - 26} y="0" width="52" height="14" rx="3" fill="#dc2626" />
            <text x={current.timelineX} y="10" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="900">
              t≈{current.timelineTimeMs}ms
            </text>
          </g>
        </svg>
      </div>

      <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 pt-1">
        <span>💡</span>
        <span>
          <strong>Červená ryska</strong> ukazuje současný čas na CPU – v každém okamžiku běží na procesoru vždy jen jeden program.
        </span>
      </div>
    </div>
  );
};
