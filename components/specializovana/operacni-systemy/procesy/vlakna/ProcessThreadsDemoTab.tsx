'use client';

import React from 'react';
import { Activity, MemoryStick } from 'lucide-react';
import { ThreadsLiveSplitSimulator } from './simulators/ThreadsLiveSplitSimulator';
import { ThreadsStepperSimulator } from './simulators/ThreadsStepperSimulator';

export const ProcessThreadsDemoTab: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* 1. NOVÝ SIMULÁTOR: ŽIVÝ SPLIT-SCREEN + ČASOVÁ OSA JADER (GANTT) */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              1. Živá ukázka: 1 vlákno vs. 2 vlákna při načítání
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Vyzkoušejte si, proč aplikace s jedním vláknem při načítání dat zamrzne, zatímco se
              dvěma vlákny (UI + načítání zvlášť) zůstane plynulá a okamžitě reaguje.
            </p>
          </div>
        </div>

        <ThreadsLiveSplitSimulator />
      </section>

      {/* ODDĚLOVAČ */}
      <div className="border-t-2 border-dashed border-slate-200" />

      {/* 2. PŮVODNÍ KROKOVACÍ SIMULÁTOR PAMĚTI PROCESU */}
      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <MemoryStick className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              2. Pohled dovnitř RAM: Sdílený kód, data a čítače instrukcí (PC₁, PC₂)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Krok za krokem prozkoumejte, jak dvě vlákna sdílejí tentýž kód a paměť procesu, ale
              každé si drží vlastní čítač instrukcí.
            </p>
          </div>
        </div>

        <ThreadsStepperSimulator />
      </section>
    </div>
  );
};
