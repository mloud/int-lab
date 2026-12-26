'use client';

import React from 'react';
import { SimpleProcessState } from './cpuSwitchingData';

interface CpuStateDiagramSvgProps {
  step: number;
  calcState: SimpleProcessState;
  wordState: SimpleProcessState;
}

export const CpuStateDiagramSvg: React.FC<CpuStateDiagramSvgProps> = ({
  step,
  calcState,
  wordState,
}) => {
  return (
    <div className="pt-3 pb-2 border-t border-slate-100">
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse"></span>
          <span>Stavový diagram procesů (Aktuální stav v tomto kroku)</span>
        </span>
        <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
          <span>
            🟢 Kalkulačka:{' '}
            <strong className={calcState === 'RUNNING' ? 'text-emerald-700 font-black' : 'text-blue-700 font-black'}>
              {calcState}
            </strong>
          </span>
          <span>
            🔵 Word:{' '}
            <strong
              className={
                wordState === 'RUNNING'
                  ? 'text-emerald-700 font-black'
                  : wordState === 'BLOCKED'
                  ? 'text-amber-700 font-black'
                  : 'text-blue-700 font-black'
              }
            >
              {wordState}
            </strong>
          </span>
        </div>
      </div>

      <div className="w-full flex justify-center overflow-x-auto">
        <svg viewBox="0 0 760 170" className="w-full max-w-[760px] h-auto select-none font-sans">
          <defs>
            <marker id="arrow-st-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8" />
            </marker>
            <marker id="arrow-st-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
            </marker>
            <marker id="arrow-st-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#3b82f6" />
            </marker>
            <marker id="arrow-st-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b" />
            </marker>
          </defs>

          {/* 1. Uzel: NEW */}
          <rect x="15" y="20" width="100" height="56" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="65" y="44" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="900">NEW</text>
          <text x="65" y="60" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="bold">Nový proces</text>

          {/* Šipka NEW -> READY */}
          <path d="M 115 48 L 155 48" fill="none" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow-st-slate)" />
          <text x="135" y="41" textAnchor="middle" fill="#64748b" fontSize="7.5" fontWeight="bold">Zavedení</text>

          {/* 2. Uzel: READY */}
          <rect
            x="160"
            y="14"
            width="180"
            height="70"
            rx="14"
            fill={calcState === 'READY' || wordState === 'READY' ? '#eff6ff' : '#f8fafc'}
            stroke={calcState === 'READY' || wordState === 'READY' ? '#3b82f6' : '#cbd5e1'}
            strokeWidth={calcState === 'READY' || wordState === 'READY' ? '2.5' : '1.5'}
          />
          <text x="250" y="32" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="900">PŘIPRAVEN (READY)</text>
          <text x="250" y="44" textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="bold">Fronta čekajících na CPU:</text>

          <g>
            {calcState === 'READY' && (
              <>
                <rect x="168" y="50" width="76" height="22" rx="5" fill="#d1fae5" stroke="#10b981" strokeWidth="1.2" />
                <text x="206" y="64" textAnchor="middle" fill="#065f46" fontSize="8.5" fontWeight="bold">Kalkulačka (205)</text>
              </>
            )}
            {wordState === 'READY' && (
              <>
                <rect x={calcState === 'READY' ? '252' : '205'} y="50" width="76" height="22" rx="5" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.2" />
                <text x={calcState === 'READY' ? '290' : '243'} y="64" textAnchor="middle" fill="#1e40af" fontSize="8.5" fontWeight="bold">Word (101)</text>
              </>
            )}
            {calcState !== 'READY' && wordState !== 'READY' && (
              <text x="250" y="62" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Fronta je prázdná</text>
            )}
          </g>

          {/* Šipka READY -> RUNNING */}
          <path
            d="M 340 38 L 415 38"
            fill="none"
            stroke={step === 1 || step === 4 || step === 7 ? '#10b981' : '#cbd5e1'}
            strokeWidth={step === 1 || step === 4 || step === 7 ? '3' : '1.5'}
            markerEnd={step === 1 || step === 4 || step === 7 ? 'url(#arrow-st-green)' : 'url(#arrow-st-slate)'}
          />
          <text x="377" y="30" textAnchor="middle" fill={step === 1 || step === 4 || step === 7 ? '#059669' : '#64748b'} fontSize="8" fontWeight="bold">Přidělení CPU ➔</text>

          {/* Šipka RUNNING -> READY */}
          <path
            d="M 415 60 L 340 60"
            fill="none"
            stroke={step === 3 ? '#3b82f6' : '#cbd5e1'}
            strokeWidth={step === 3 ? '3' : '1.5'}
            strokeDasharray="4 2"
            markerEnd={step === 3 ? 'url(#arrow-st-blue)' : 'url(#arrow-st-slate)'}
          />
          <text x="377" y="73" textAnchor="middle" fill={step === 3 ? '#2563eb' : '#94a3b8'} fontSize="8" fontWeight="bold">◂ Vypršel čas (Timer)</text>

          {/* 3. Uzel: RUNNING */}
          <rect
            x="420"
            y="14"
            width="180"
            height="70"
            rx="14"
            fill={calcState === 'RUNNING' || wordState === 'RUNNING' ? '#ecfdf5' : '#f8fafc'}
            stroke={calcState === 'RUNNING' || wordState === 'RUNNING' ? '#10b981' : '#cbd5e1'}
            strokeWidth={calcState === 'RUNNING' || wordState === 'RUNNING' ? '2.5' : '1.5'}
          />
          <text x="510" y="32" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="900">BĚŽÍCÍ (RUNNING)</text>
          <text x="510" y="44" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="bold">Právě počítá na jádře CPU:</text>

          {calcState === 'RUNNING' && (
            <g>
              <rect x="435" y="50" width="150" height="22" rx="5" fill="#059669" />
              <text x="510" y="64" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">🟢 Kalkulačka (PID 205)</text>
            </g>
          )}
          {wordState === 'RUNNING' && (
            <g>
              <rect x="435" y="50" width="150" height="22" rx="5" fill="#2563eb" />
              <text x="510" y="64" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">🔵 Word (PID 101)</text>
            </g>
          )}
          {calcState !== 'RUNNING' && wordState !== 'RUNNING' && (
            <g>
              <rect x="435" y="50" width="150" height="22" rx="5" fill="#d97706" />
              <text x="510" y="64" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">⚙️ Jádro OS (Přepíná kontext)</text>
            </g>
          )}

          {/* Šipka RUNNING -> BLOCKED */}
          <path
            d="M 510 84 L 510 115 L 475 115"
            fill="none"
            stroke={step === 6 ? '#f59e0b' : '#cbd5e1'}
            strokeWidth={step === 6 ? '3' : '1.5'}
            markerEnd={step === 6 ? 'url(#arrow-st-amber)' : 'url(#arrow-st-slate)'}
          />
          <text x="525" y="103" textAnchor="start" fill={step === 6 ? '#d97706' : '#64748b'} fontSize="8" fontWeight="bold">Žádost o I/O (Disk) ▾</text>

          {/* 4. Uzel: BLOCKED */}
          <rect
            x="245"
            y="104"
            width="225"
            height="60"
            rx="14"
            fill={wordState === 'BLOCKED' ? '#fffbeb' : '#f8fafc'}
            stroke={wordState === 'BLOCKED' ? '#f59e0b' : '#cbd5e1'}
            strokeWidth={wordState === 'BLOCKED' ? '2.5' : '1.5'}
          />
          <text x="357" y="124" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="900">BLOKOVANÝ (BLOCKED)</text>
          <text x="357" y="136" textAnchor="middle" fill="#d97706" fontSize="8" fontWeight="bold">Čeká na dokončení pomalé I/O operace:</text>

          {wordState === 'BLOCKED' ? (
            <g>
              <rect x="260" y="142" width="195" height="18" rx="4" fill="#d97706" />
              <text x="357" y="154" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="bold">🟡 Word (PID 101) – Čeká na načtení z disku</text>
            </g>
          ) : (
            <text x="357" y="154" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Žádný proces nečeká na I/O</text>
          )}

          {/* Šipka BLOCKED -> READY */}
          <path
            d="M 245 125 L 210 125 L 210 88"
            fill="none"
            stroke={step === 9 ? '#3b82f6' : '#cbd5e1'}
            strokeWidth={step === 9 ? '3' : '1.5'}
            strokeDasharray="4 2"
            markerEnd={step === 9 ? 'url(#arrow-st-blue)' : 'url(#arrow-st-slate)'}
          />
          <text x="195" y="112" textAnchor="end" fill={step === 9 ? '#2563eb' : '#64748b'} fontSize="8" fontWeight="bold">▴ I/O hotovo (zpět do Ready)</text>

          {/* Šipka RUNNING -> TERMINATED */}
          <path d="M 600 48 L 640 48" fill="none" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow-st-slate)" />
          <text x="620" y="41" textAnchor="middle" fill="#64748b" fontSize="7.5" fontWeight="bold">Konec</text>

          {/* 5. Uzel: TERMINATED */}
          <rect x="645" y="20" width="100" height="56" rx="12" fill="#fff1f2" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="695" y="44" textAnchor="middle" fill="#9f1239" fontSize="10.5" fontWeight="900">EXIT</text>
          <text x="695" y="60" textAnchor="middle" fill="#f43f5e" fontSize="8.5" fontWeight="bold">Ukončený</text>
        </svg>
      </div>
    </div>
  );
};
