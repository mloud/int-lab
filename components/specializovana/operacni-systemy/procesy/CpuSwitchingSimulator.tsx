'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ArrowRight, ArrowLeft, Zap } from 'lucide-react';
import { getCpuProcessStates, getCpuSwitchingStepInfo } from './cpu-switching/cpuSwitchingData';
import { CpuRamDiagramSvg } from './cpu-switching/CpuRamDiagramSvg';
import { CpuStateDiagramSvg } from './cpu-switching/CpuStateDiagramSvg';
import { CpuTimelineSvg } from './cpu-switching/CpuTimelineSvg';

export interface CpuSwitchingSimulatorProps {
  /**
   * 'quantum-only': Standardní vypršení časového kvanta (pro Multitasking)
   * 'with-io': Word narazí na I/O diskovou operaci a vzdá se CPU dříve (pro Stavy procesů)
   */
  mode?: 'quantum-only' | 'with-io';
  showStateDiagram?: boolean;
  showTimeline?: boolean;
  title?: string;
  subtitle?: string;
}

export default function CpuSwitchingSimulator({
  mode = 'quantum-only',
  showStateDiagram,
  showTimeline,
}: CpuSwitchingSimulatorProps) {
  const [step, setStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed] = useState<number>(2500);

  const isWithIo = mode === 'with-io';
  const showStates = showStateDiagram ?? isWithIo;
  const showTime = showTimeline ?? !isWithIo;
  const totalSteps = 9;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev >= totalSteps ? 1 : prev + 1));
    }, speed);
    return () => clearInterval(timer);
  }, [isPlaying, speed, totalSteps]);

  const handleNext = () => {
    setIsPlaying(false);
    setStep((prev) => (prev >= totalSteps ? 1 : prev + 1));
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStep((prev) => (prev <= 1 ? totalSteps : prev - 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStep(1);
  };

  const current = getCpuSwitchingStepInfo(step, isWithIo);
  const { calcState, wordState } = getCpuProcessStates(step, isWithIo);

  return (
    <div className="w-full space-y-3 animate-in fade-in duration-300">
      {/* KOMPAKTNÍ ŘÍDICÍ A STAVOVÁ LIŠTA */}
      <div
        className={`p-3 sm:p-4 rounded-2xl border-2 transition-all shadow-xs flex flex-col md:flex-row items-center justify-between gap-3 ${
          current.activeEntity === 'CALC'
            ? 'bg-emerald-50/90 border-emerald-300'
            : current.activeEntity === 'WORD'
            ? 'bg-blue-50/90 border-blue-300'
            : 'bg-amber-50/95 border-amber-300'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-white text-sm shadow-sm shrink-0 ${
              current.activeEntity === 'CALC'
                ? 'bg-emerald-600'
                : current.activeEntity === 'WORD'
                ? 'bg-blue-600'
                : 'bg-amber-600'
            }`}
          >
            {step}/{totalSteps}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                  current.activeEntity === 'CALC'
                    ? 'bg-emerald-200 text-emerald-900'
                    : current.activeEntity === 'WORD'
                    ? 'bg-blue-200 text-blue-900'
                    : 'bg-amber-200 text-amber-900'
                }`}
              >
                {current.activeEntity === 'CALC' && 'Proces 1: Kalkulačka'}
                {current.activeEntity === 'WORD' && 'Proces 2: Word'}
                {current.activeEntity === 'KERNEL' && 'Jádro OS (Přepnutí)'}
              </span>

              {current.isInterrupt && (
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1 animate-pulse">
                  <Zap className="w-3 h-3 text-rose-600" />
                  <span>{current.interruptReason}</span>
                </span>
              )}
            </div>

            <h4 className="font-black text-slate-900 text-xs sm:text-sm tracking-tight truncate mt-0.5">
              {current.badgeTitle}
            </h4>
            <p className="text-[11px] sm:text-xs text-slate-600 truncate max-w-xl">
              {current.badgeDesc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="font-mono text-xs font-black px-3 py-2 rounded-xl bg-white border border-slate-300 shadow-xs text-slate-800 flex items-center gap-1.5">
            <span className="text-slate-400 font-sans text-[10px]">PC:</span>
            <span
              className={
                current.activeEntity === 'CALC'
                  ? 'text-emerald-700'
                  : current.activeEntity === 'WORD'
                  ? 'text-blue-700'
                  : 'text-amber-700'
              }
            >
              {current.pcValue}
            </span>
          </div>

          <button
            type="button"
            onClick={handlePrev}
            disabled={step === 1}
            className={`p-2 rounded-xl border transition-all ${
              step === 1
                ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300 shadow-xs cursor-pointer'
            }`}
            title="Předchozí krok"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs flex items-center gap-2 transition-all shadow-md hover:scale-105 active:scale-95 uppercase tracking-wider cursor-pointer"
          >
            <span>{step === totalSteps ? 'Znovu ↻' : 'Další krok'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-xl text-white transition-all shadow-xs cursor-pointer ${
              isPlaying ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
            title={isPlaying ? 'Pozastavit' : 'Automatický běh'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            title="Resetovat na krok 1"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* SPOJENÉ SCHÉMA CPU/RAM, STAVOVÝ DIAGRAM A ČASOVÁ OSA */}
      <div className="bg-white p-3 sm:p-4 rounded-3xl border-2 border-slate-200 shadow-sm space-y-3">
        <CpuRamDiagramSvg step={step} isWithIo={isWithIo} current={current} />
        {showStates && <CpuStateDiagramSvg step={step} calcState={calcState} wordState={wordState} />}
        {showTime && <CpuTimelineSvg step={step} isWithIo={isWithIo} current={current} />}
      </div>
    </div>
  );
}
