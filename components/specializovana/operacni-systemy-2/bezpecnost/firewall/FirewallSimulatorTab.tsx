'use client';

import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Database,
  ArrowRight,
  DoorOpen,
  Lock,
} from 'lucide-react';
import { HTTPS_SIM_STEPS, SimDirection } from './firewallSimulatorData';
import { HttpsFirewallDiagram } from './HttpsFirewallDiagram';

const BADGE_STYLE: Record<SimDirection, string> = {
  priprava: 'bg-blue-100 text-blue-900 border-blue-200',
  odchozi: 'bg-blue-600 text-white border-blue-600',
  server: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  'prichozi-ok': 'bg-emerald-600 text-white border-emerald-600',
  'prichozi-blok': 'bg-rose-600 text-white border-rose-600',
};

export default function FirewallSimulatorTab() {
  const [stepIndex, setStepIndex] = useState(0);
  const step = HTTPS_SIM_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === HTTPS_SIM_STEPS.length - 1;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Hlavní interaktivní karta simulátoru */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
        {/* Hlavička */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-slate-800">
                Simulátor: HTTPS komunikace z pohledu klienta
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Krokuj cestu paketu a sleduj dočasný port i paměť stavového firewallu
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStepIndex(0)}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Od začátku
          </button>
        </div>

        {/* Rychlá lišta kroků 1..5 */}
        <div className="flex flex-wrap gap-2">
          {HTTPS_SIM_STEPS.map((item, idx) => {
            const active = idx === stepIndex;
            const passed = idx < stepIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : passed
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:border-indigo-300'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className="font-mono font-black">{item.id}.</span>
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Aktivní krok: nadpis + stručné vysvětlení */}
        <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/60 border-2 border-indigo-200/80 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-black text-base text-slate-900">{step.title}</div>
            <span
              className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${BADGE_STYLE[step.direction]}`}
            >
              {step.badgeText}
            </span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{step.explanation}</p>
        </div>

        {/* Krokovatelné SVG schéma (vizuálně navazuje na Teorii) */}
        <HttpsFirewallDiagram stepIndex={stepIndex} />

        {/* Živá inspekce: Hlavička paketu + Paměť stavového firewallu */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. Hlavička paketu */}
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                Hlavička paketu
              </span>
              {step.packet && (
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-200 text-slate-800">
                  {step.packet.protocol}
                </span>
              )}
            </div>

            {step.packet && (
              <>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-black">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 border border-blue-200">
                    {step.packet.src}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-900 border border-indigo-200">
                    {step.packet.dst}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{step.packet.note}</p>
              </>
            )}
          </div>

          {/* 2. Paměť stavového firewallu */}
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500">
              <Database className="w-3.5 h-3.5 text-rose-600" />
              Stavová tabulka firewallu (paměť spojení)
            </div>

            {step.stateEntry ? (
              <div
                className={`p-2.5 rounded-xl border text-xs space-y-1 ${
                  step.stateEntry.status === 'shoda'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : step.stateEntry.status === 'nenalezeno'
                      ? 'bg-rose-50 border-rose-300 text-rose-950'
                      : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="font-mono font-bold text-[11px] sm:text-xs flex flex-wrap items-center gap-1.5">
                  <span>{step.stateEntry.client}</span>
                  <span className="text-slate-400">↔</span>
                  <span>{step.stateEntry.server}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">
                    {step.stateEntry.protocol}
                  </span>
                </div>
                <div className="font-black text-[11px]">{step.stateEntry.statusLabel}</div>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl border border-dashed border-slate-300 bg-white text-xs text-slate-400 font-medium">
                (zatím prázdná — žádný odchozí požadavek)
              </div>
            )}

            <p className="text-xs text-slate-600 leading-relaxed">{step.firewallNote}</p>
          </div>
        </div>

        {/* Ovládací tlačítka krokování */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-black border-2 border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Předchozí krok
          </button>

          <span className="text-xs font-black text-slate-400 uppercase tracking-wider">
            Krok {stepIndex + 1} / {HTTPS_SIM_STEPS.length}
          </span>

          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.min(HTTPS_SIM_STEPS.length - 1, i + 1))}
            disabled={isLast}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl text-sm font-black bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm cursor-pointer"
          >
            Další krok
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dvě krátké shrnující karty pro klíčové pojmy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-white border-2 border-indigo-100 shadow-xs space-y-2">
          <div className="flex items-center gap-2 font-black text-base text-indigo-950">
            <DoorOpen className="w-4 h-4 text-indigo-600 shrink-0" />
            Co je dočasný port?
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Náhodné vysoké číslo portu (obvykle <code>49152–65535</code>), které OS na chvíli přidělí klientské aplikaci (např. prohlížeči). Díky němu ví, kterému oknu má doručit vracející se odpověď ze serveru.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white border-2 border-emerald-100 shadow-xs space-y-2">
          <div className="flex items-center gap-2 font-black text-base text-emerald-950">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            Co je stavový (Stateful) firewall?
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Firewall s pamětí (<strong>stavovou tabulkou</strong>). Zapamatuje si každé tvé odchozí spojení, takže <strong>odpověď ze serveru pustí dovnitř</strong>, ale cizí nevyžádané pakety zvenčí stále zablokuje.
          </p>
        </div>
      </div>
    </div>
  );
}
