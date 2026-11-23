'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  HardDrive,
  MemoryStick,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';

type ThreadState = 'RUNNING' | 'READY' | 'BLOCKED';

interface MultiStepDef {
  title: string;
  pc1Line: 1 | 2;
  t1State: ThreadState;
  pc2Line: 3 | 4 | null;
  t2State: ThreadState;
  framesRendered: number;
  textureInRam: string;
  textureHighlight?: 'writing' | 'reading';
  diskProgress: number;
}

interface SingleStepDef {
  title: string;
  pcLine: 1 | 2 | 3;
  state: ThreadState;
  framesRendered: number;
  windowFrozen: boolean;
  diskProgress: number;
}

const MULTI_STEPS: MultiStepDef[] = [
  {
    title: '1. Vlákno 1 vykresluje hru (RUNNING), Vlákno 2 čeká (READY).',
    pc1Line: 1,
    t1State: 'RUNNING',
    pc2Line: null,
    t2State: 'READY',
    framesRendered: 1,
    textureInRam: '—',
    diskProgress: 0,
  },
  {
    title: '2. Vlákno 2 žádá disk o načtení textury (řádek 3).',
    pc1Line: 2,
    t1State: 'RUNNING',
    pc2Line: 3,
    t2State: 'RUNNING',
    framesRendered: 2,
    textureInRam: '—',
    diskProgress: 5,
  },
  {
    title: '3. Vlákno 2 čeká na disk (BLOCKED), Vlákno 1 ale kreslí dál!',
    pc1Line: 1,
    t1State: 'RUNNING',
    pc2Line: 3,
    t2State: 'BLOCKED',
    framesRendered: 3,
    textureInRam: '—',
    diskProgress: 15,
  },
  {
    title: '4. Disk čte (40 %) – Vlákno 1 plynule počítá fyziku.',
    pc1Line: 2,
    t1State: 'RUNNING',
    pc2Line: 3,
    t2State: 'BLOCKED',
    framesRendered: 40,
    textureInRam: '—',
    diskProgress: 40,
  },
  {
    title: '5. Disk čte (65 %) – Vlákno 1 dál vykresluje snímky.',
    pc1Line: 1,
    t1State: 'RUNNING',
    pc2Line: 3,
    t2State: 'BLOCKED',
    framesRendered: 80,
    textureInRam: '—',
    diskProgress: 65,
  },
  {
    title: '6. Disk čte (90 %) – hra běží bez jediného záseku.',
    pc1Line: 2,
    t1State: 'RUNNING',
    pc2Line: 3,
    t2State: 'BLOCKED',
    framesRendered: 110,
    textureInRam: '—',
    diskProgress: 90,
  },
  {
    title: '7. Disk dočetl (100 %)! Vlákno 2 zapisuje texturu do sdílené RAM.',
    pc1Line: 1,
    t1State: 'RUNNING',
    pc2Line: 4,
    t2State: 'RUNNING',
    framesRendered: 120,
    textureInRam: '"hrad.dds"',
    textureHighlight: 'writing',
    diskProgress: 100,
  },
  {
    title: '8. Vlákno 1 novou texturu ze sdílené RAM okamžitě vykreslí.',
    pc1Line: 1,
    t1State: 'RUNNING',
    pc2Line: null,
    t2State: 'READY',
    framesRendered: 121,
    textureInRam: '"hrad.dds"',
    textureHighlight: 'reading',
    diskProgress: 100,
  },
];

const SINGLE_STEPS: SingleStepDef[] = [
  {
    title: '1. Start: Jediný čítač PC vykreslí 1. snímek.',
    pcLine: 1,
    state: 'RUNNING',
    framesRendered: 1,
    windowFrozen: false,
    diskProgress: 0,
  },
  {
    title: '2. Jediný čítač PC spočítá fyziku.',
    pcLine: 2,
    state: 'RUNNING',
    framesRendered: 1,
    windowFrozen: false,
    diskProgress: 0,
  },
  {
    title: '3. ZÁSEK! Čítač PC uvízl na čtení z disku (BLOCKED) – celá hra stojí.',
    pcLine: 3,
    state: 'BLOCKED',
    framesRendered: 1,
    windowFrozen: true,
    diskProgress: 50,
  },
  {
    title: '4. Disk dočetl – teprve po 2 sekundách se vykreslí 2. snímek.',
    pcLine: 1,
    state: 'RUNNING',
    framesRendered: 2,
    windowFrozen: false,
    diskProgress: 100,
  },
];

const STATE_BADGE: Record<ThreadState, string> = {
  RUNNING: 'bg-emerald-600 text-white',
  READY: 'bg-blue-600 text-white',
  BLOCKED: 'bg-rose-600 text-white',
};

const INSTRUCTIONS = [
  { line: 1, code: '1: VYKRESLI SNÍMEK' },
  { line: 2, code: '2: SPOČÍTEJ FYZIKU' },
  { line: 3, code: '3: NAČTI TEXTURU Z DISKU' },
  { line: 4, code: '4: ULOŽ TEXTURU DO RAM' },
] as const;

export const ProcessThreadsDemoTab: React.FC = () => {
  const [mode, setMode] = useState<'multi' | 'single'>('multi');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const totalSteps = mode === 'multi' ? MULTI_STEPS.length : SINGLE_STEPS.length;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1 >= totalSteps ? 0 : prev + 1));
    }, 2200);
    return () => clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const switchMode = (newMode: 'multi' | 'single') => {
    setIsPlaying(false);
    setMode(newMode);
    setStepIdx(0);
  };

  const mStep = MULTI_STEPS[Math.min(stepIdx, MULTI_STEPS.length - 1)];
  const sStep = SINGLE_STEPS[Math.min(stepIdx, SINGLE_STEPS.length - 1)];

  return (
    <div className="space-y-5 animate-in fade-in duration-500">
      {/* Přepínač režimu */}
      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={() => switchMode('multi')}
          className={`px-4 py-2 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
            mode === 'multi'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          2 vlákna (Plynulé)
        </button>

        <button
          onClick={() => switchMode('single')}
          className={`px-4 py-2 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
            mode === 'single'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          1 vlákno (Zamrzne)
        </button>
      </div>

      {/* KROKOVACÍ PANEL */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                setIsPlaying(false);
                setStepIdx(0);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((p) => (p <= 0 ? totalSteps - 1 : p - 1));
              }}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className={`px-3.5 py-1.5 rounded-xl text-white text-xs font-black flex items-center gap-1 cursor-pointer ${
                isPlaying ? 'bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pauza' : 'Přehrát'}
            </button>
            <button
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((p) => (p + 1 >= totalSteps ? 0 : p + 1));
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              Další <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(idx);
                }}
                className={`w-7 h-7 rounded-lg font-black text-xs transition-all cursor-pointer ${
                  stepIdx === idx
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Stručný 1řádkový popis kroku */}
        <div className="bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-200 font-bold text-slate-900 text-xs sm:text-sm">
          {mode === 'multi' ? mStep.title : sStep.title}
        </div>

        {/* SCHÉMA PROCESU V RAM */}
        <div className="bg-blue-50 border-4 border-blue-200 rounded-3xl p-4 sm:p-5">
          {/* Hlavička */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-blue-200">
            <div className="flex items-center gap-1.5 font-black text-blue-950 uppercase text-xs">
              <MemoryStick className="w-4 h-4 text-blue-600" />
              <span>PROCES: 3D_Hra.exe (PID 2048) v RAM</span>
            </div>

            {mode === 'single' && sStep.windowFrozen ? (
              <span className="bg-rose-600 text-white px-2.5 py-0.5 rounded-full text-[11px] font-black flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> HRA ZAMRZLA
              </span>
            ) : (
              <span className="bg-emerald-600 text-white px-2.5 py-0.5 rounded-full text-[11px] font-black flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> BĚŽÍ PLYNULE
              </span>
            )}
          </div>

          {/* 3 SDÍLENÉ ZDROJE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
            {/* 1. SDÍLENÝ KÓD */}
            <div className="lg:col-span-5 bg-white rounded-2xl border-2 border-emerald-200 p-3">
              <div className="font-mono font-black text-emerald-700 text-[10px] mb-1.5">
                [ SDÍLENÝ KÓD ]
              </div>
              <div className="space-y-1 font-mono text-[11px]">
                {INSTRUCTIONS.map((inst) => {
                  const isPc1 = mode === 'multi' && mStep.pc1Line === inst.line;
                  const isPc2 = mode === 'multi' && mStep.pc2Line === inst.line;
                  const isSinglePc = mode === 'single' && sStep.pcLine === inst.line;

                  return (
                    <div
                      key={inst.line}
                      className={`py-1 px-2 rounded-lg border flex items-center justify-between gap-1 ${
                        isPc1
                          ? 'bg-emerald-600 text-white border-emerald-700 font-bold'
                          : isPc2
                          ? mStep.t2State === 'BLOCKED'
                            ? 'bg-rose-600 text-white border-rose-700 font-bold'
                            : 'bg-amber-500 text-slate-950 border-amber-600 font-bold'
                          : isSinglePc
                          ? sStep.state === 'BLOCKED'
                            ? 'bg-rose-600 text-white border-rose-700 font-bold'
                            : 'bg-emerald-600 text-white border-emerald-700 font-bold'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      <span>{inst.code}</span>
                      {isPc1 && (
                        <span className="bg-white text-emerald-900 px-1.5 rounded text-[9px] font-black">
                          ◀ PC₁
                        </span>
                      )}
                      {isPc2 && (
                        <span className="bg-white text-slate-900 px-1.5 rounded text-[9px] font-black">
                          ◀ PC₂
                        </span>
                      )}
                      {isSinglePc && (
                        <span className="bg-white text-slate-900 px-1.5 rounded text-[9px] font-black">
                          ◀ PC
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. SDÍLENÁ DATA */}
            <div className="lg:col-span-4 bg-white rounded-2xl border-2 border-amber-300 p-3 flex flex-col justify-center gap-2">
              <div className="font-mono font-black text-amber-700 text-[10px]">
                [ SDÍLENÁ DATA ]
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-slate-600">Snímek:</span>
                <span className="font-mono font-black text-sm text-slate-900">
                  {mode === 'multi' ? mStep.framesRendered : sStep.framesRendered}
                </span>
              </div>
              <div
                className={`rounded-xl px-2.5 py-1.5 border flex items-center justify-between ${
                  mode === 'multi' && mStep.textureHighlight === 'writing'
                    ? 'bg-amber-200 border-amber-500 font-bold text-amber-950'
                    : mode === 'multi' && mStep.textureHighlight === 'reading'
                    ? 'bg-emerald-100 border-emerald-500 font-bold text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span>Textura:</span>
                <span className="font-mono font-bold">
                  {mode === 'multi' ? mStep.textureInRam : '—'}
                </span>
              </div>
            </div>

            {/* 3. DISK */}
            <div className="lg:col-span-3 bg-white rounded-2xl border-2 border-blue-200 p-3 flex flex-col justify-center gap-2">
              <div className="font-mono font-black text-blue-700 text-[10px]">
                [ DISK ]
              </div>
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span className="flex items-center gap-1">
                  <HardDrive className="w-3.5 h-3.5 text-blue-600" /> textura.pak
                </span>
                <span className="font-mono text-[11px] text-blue-700">
                  {mode === 'multi' ? mStep.diskProgress : sStep.diskProgress} %
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{
                    width: `${mode === 'multi' ? mStep.diskProgress : sStep.diskProgress}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* ŠIPKY */}
          <div className="py-2 text-center text-[11px] font-black text-blue-800">
            ▲ &nbsp;&nbsp; sahají sem vlákna &nbsp;&nbsp; ▲
          </div>

          {/* KARTIČKY VLÁKEN */}
          {mode === 'multi' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-white rounded-2xl border-2 border-emerald-400 p-3 flex items-center justify-between">
                <div>
                  <div className="font-black text-slate-900">VLÁKNO 1 (TID 101)</div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    Grafika &amp; fyzika • PC₁ = řádek {mStep.pc1Line}
                  </div>
                </div>
                <span
                  className={`font-mono font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
                    STATE_BADGE[mStep.t1State]
                  }`}
                >
                  {mStep.t1State}
                </span>
              </div>

              <div
                className={`bg-white rounded-2xl border-2 p-3 flex items-center justify-between ${
                  mStep.t2State === 'BLOCKED'
                    ? 'border-rose-400 bg-rose-50/40'
                    : mStep.t2State === 'RUNNING'
                    ? 'border-amber-400'
                    : 'border-slate-300'
                }`}
              >
                <div>
                  <div className="font-black text-slate-900">VLÁKNO 2 (TID 102)</div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    Načítání z disku • PC₂ = {mStep.pc2Line ? `řádek ${mStep.pc2Line}` : '—'}
                  </div>
                </div>
                <span
                  className={`font-mono font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
                    STATE_BADGE[mStep.t2State]
                  }`}
                >
                  {mStep.t2State}
                </span>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto bg-white rounded-2xl border-2 border-rose-300 p-3 flex items-center justify-between text-xs">
              <div>
                <div className="font-black text-slate-900">JEDINÉ VLÁKNO (TID 101)</div>
                <div className="text-[11px] text-slate-500 font-mono">
                  PC = řádek {sStep.pcLine}
                </div>
              </div>
              <span
                className={`font-mono font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
                  STATE_BADGE[sStep.state]
                }`}
              >
                {sStep.state}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
