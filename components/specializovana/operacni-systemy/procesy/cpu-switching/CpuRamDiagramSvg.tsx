'use client';

import React from 'react';
import { CpuStepInfo } from './cpuSwitchingData';

interface CpuRamDiagramSvgProps {
  step: number;
  isWithIo: boolean;
  current: CpuStepInfo;
}

export const CpuRamDiagramSvg: React.FC<CpuRamDiagramSvgProps> = ({
  step,
  isWithIo,
  current,
}) => {
  const calcInstructions = [
    { addr: 5000, label: '5000: Načti proměnné', y: 108 },
    { addr: 5004, label: '5004: Násobení (MUL)', y: 134 },
    { addr: 5008, label: '5008: Ulož výsledek', y: 160 },
    { addr: 5012, label: '5012: Zobraz výsledek', y: 186 },
  ];

  const wordInstructions = [
    { addr: 1000, label: '1000: Načti formát', y: 108 },
    {
      addr: 1004,
      label: isWithIo ? '1004: Zápis na disk (I/O)' : '1004: Úprava písma',
      y: 134,
      isIoRow: isWithIo,
    },
    { addr: 1008, label: '1008: Kontrola textu', y: 160 },
    { addr: 1012, label: '1012: Vykresli výsledek', y: 186, muted: true },
  ];

  return (
    <div className="w-full flex justify-center overflow-x-auto">
      <svg viewBox="0 0 760 245" className="w-full max-w-[760px] h-auto select-none font-sans">
        {/* VODIČE ZE SBĚRNICE DO RAM */}
        <path
          d="M 270 34 L 147 34 L 147 72"
          fill="none"
          stroke={current.activeEntity === 'CALC' ? '#10b981' : '#cbd5e1'}
          strokeWidth={current.activeEntity === 'CALC' ? '3.5' : '1.5'}
          strokeDasharray={current.activeEntity === 'CALC' ? 'none' : '3 3'}
        />
        {current.activeEntity === 'CALC' && <polygon points="142,67 147,75 152,67" fill="#10b981" />}

        <path
          d="M 490 34 L 612 34 L 612 72"
          fill="none"
          stroke={current.activeEntity === 'WORD' ? '#2563eb' : '#cbd5e1'}
          strokeWidth={current.activeEntity === 'WORD' ? '3.5' : '1.5'}
          strokeDasharray={current.activeEntity === 'WORD' ? 'none' : '3 3'}
        />
        {current.activeEntity === 'WORD' && <polygon points="607,67 612,75 617,67" fill="#2563eb" />}

        <path
          d="M 380 58 L 380 72"
          fill="none"
          stroke={current.activeEntity === 'KERNEL' ? '#f59e0b' : '#cbd5e1'}
          strokeWidth={current.activeEntity === 'KERNEL' ? '3.5' : '1.5'}
          strokeDasharray={current.activeEntity === 'KERNEL' ? 'none' : '3 3'}
        />
        {current.activeEntity === 'KERNEL' && <polygon points="375,67 380,75 385,67" fill="#f59e0b" />}

        {/* PROCESOR CPU */}
        <g>
          <rect
            x="265"
            y="6"
            width="230"
            height="52"
            rx="12"
            fill="#0f172a"
            stroke={
              current.activeEntity === 'CALC'
                ? '#10b981'
                : current.activeEntity === 'WORD'
                ? '#3b82f6'
                : '#f59e0b'
            }
            strokeWidth="2.5"
          />
          <text x="380" y="20" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="900" letterSpacing="1">
            PROCESOR (CPU)
          </text>
          <rect
            x="280"
            y="24"
            width="200"
            height="28"
            rx="6"
            fill={
              current.activeEntity === 'CALC'
                ? '#065f46'
                : current.activeEntity === 'WORD'
                ? '#1e40af'
                : '#78350f'
            }
            stroke={
              current.activeEntity === 'CALC'
                ? '#34d399'
                : current.activeEntity === 'WORD'
                ? '#60a5fa'
                : '#fbbf24'
            }
            strokeWidth="1.5"
          />
          <text x="380" y="42" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="monospace" fontWeight="900">
            PC = {current.pcValue}
          </text>
        </g>

        {/* PAMĚŤOVÝ BLOK VLEVO: PROCES 1 (KALKULAČKA, PID 205) */}
        <g>
          <rect
            x="25"
            y="74"
            width="245"
            height="164"
            rx="12"
            fill={current.activeEntity === 'CALC' ? '#ecfdf5' : '#f8fafc'}
            stroke={current.activeEntity === 'CALC' ? '#10b981' : '#cbd5e1'}
            strokeWidth={current.activeEntity === 'CALC' ? '2.5' : '1'}
          />
          <rect
            x="25"
            y="74"
            width="245"
            height="28"
            rx="10"
            fill={current.activeEntity === 'CALC' ? '#059669' : '#64748b'}
          />
          <text x="147.5" y="92" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
            PROCES 1: Kalkulačka (PID 205)
          </text>

          {calcInstructions.map((inst) => {
            const isActive = current.calcActiveInst === inst.addr;
            const isDone = current.calcCompletedInsts.includes(inst.addr);
            const prefix = isActive ? '➔ ' : isDone ? '✓ ' : '  ';
            return (
              <g key={inst.addr}>
                <rect
                  x="31"
                  y={inst.y}
                  width="233"
                  height="24"
                  rx="5"
                  fill={isActive ? '#a7f3d0' : 'transparent'}
                />
                <text
                  x="38"
                  y={inst.y + 16}
                  fill={isActive ? '#065f46' : isDone ? '#059669' : '#64748b'}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight={isActive ? '900' : 'bold'}
                >
                  {prefix}
                  {inst.label}
                </text>
              </g>
            );
          })}
        </g>

        {/* JÁDRO OS UPROSTŘED (KERNEL A PCB TABULKY) */}
        <g>
          <rect
            x="285"
            y="74"
            width="190"
            height="164"
            rx="12"
            fill={current.activeEntity === 'KERNEL' ? '#fffbeb' : '#f8fafc'}
            stroke={current.activeEntity === 'KERNEL' ? '#f59e0b' : '#cbd5e1'}
            strokeWidth={current.activeEntity === 'KERNEL' ? '2.5' : '1'}
          />
          <rect
            x="285"
            y="74"
            width="190"
            height="28"
            rx="10"
            fill={current.activeEntity === 'KERNEL' ? '#d97706' : '#64748b'}
          />
          <text x="380" y="92" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
            JÁDRO OS (KERNEL)
          </text>

          {/* PCB 1 */}
          <rect
            x="293"
            y="108"
            width="174"
            height="50"
            rx="6"
            fill={step === 4 || step >= 8 ? '#ecfdf5' : '#ffffff'}
            stroke={step === 4 ? '#10b981' : '#cbd5e1'}
            strokeWidth={step === 4 ? '2' : '1'}
          />
          <text x="301" y="123" fill="#065f46" fontSize="9.5" fontWeight="bold">
            PCB 1: Kalkulačka (PID 205)
          </text>
          <text x="301" y="142" fill="#047857" fontSize="9.5" fontFamily="monospace">
            {step < 4 ? 'Čeká v paměti RAM...' : '💾 Uloženo: PC = 5012'}
          </text>

          {/* PCB 2 */}
          <rect
            x="293"
            y="164"
            width="174"
            height="50"
            rx="6"
            fill={step >= 7 ? '#eff6ff' : '#ffffff'}
            stroke={step === 7 || (step === 8 && !isWithIo) ? '#3b82f6' : '#cbd5e1'}
            strokeWidth={step === 7 || (step === 8 && !isWithIo) ? '2' : '1'}
          />
          <text x="301" y="179" fill="#1e40af" fontSize="9.5" fontWeight="bold">
            PCB 2: Word (PID 101)
          </text>
          <text x="301" y="198" fill="#2563eb" fontSize="9.5" fontFamily="monospace">
            {step < 4 && 'Uloženo: PC = 1000'}
            {(step === 4 || step === 5 || step === 6) && '⚡ Načteno do CPU'}
            {step >= 7 && (isWithIo ? '⏸️ Čeká na disk (BLOCKED)' : '💾 Uloženo: PC = 1012')}
          </text>
        </g>

        {/* PAMĚŤOVÝ BLOK VPRAVO: PROCES 2 (WORD, PID 101) */}
        <g>
          <rect
            x="490"
            y="74"
            width="245"
            height="164"
            rx="12"
            fill={current.activeEntity === 'WORD' ? '#eff6ff' : '#f8fafc'}
            stroke={current.activeEntity === 'WORD' ? '#3b82f6' : '#cbd5e1'}
            strokeWidth={current.activeEntity === 'WORD' ? '2.5' : '1'}
          />
          <rect
            x="490"
            y="74"
            width="245"
            height="28"
            rx="10"
            fill={current.activeEntity === 'WORD' ? '#2563eb' : '#64748b'}
          />
          <text x="612.5" y="92" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
            PROCES 2: Word (PID 101)
          </text>

          {wordInstructions.map((inst) => {
            const isActive = !inst.muted && current.wordActiveInst === inst.addr;
            const isDone = !inst.muted && current.wordCompletedInsts.includes(inst.addr);
            const prefix = isActive ? '➔ ' : isDone ? '✓ ' : '  ';
            return (
              <g key={inst.addr}>
                <rect
                  x="496"
                  y={inst.y}
                  width="233"
                  height="24"
                  rx="5"
                  fill={isActive ? (inst.isIoRow ? '#fecdd3' : '#bfdbfe') : 'transparent'}
                />
                <text
                  x="503"
                  y={inst.y + 16}
                  fill={
                    inst.muted
                      ? '#94a3b8'
                      : isActive
                      ? inst.isIoRow
                        ? '#9f1239'
                        : '#1e40af'
                      : isDone
                      ? '#2563eb'
                      : '#64748b'
                  }
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight={inst.muted ? undefined : isActive ? '900' : 'bold'}
                >
                  {prefix}
                  {inst.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
