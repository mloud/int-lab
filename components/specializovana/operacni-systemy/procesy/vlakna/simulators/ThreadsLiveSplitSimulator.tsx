'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  HardDrive,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';

type ThreadMode = 'single' | 'multi';
type TimelineSlot = 'UI' | 'LOAD_BG' | 'LOAD_BLOCK';

const TIMELINE_LENGTH = 20;

const makeInitialTimeline = (): TimelineSlot[] =>
  Array.from({ length: TIMELINE_LENGTH }, () => 'UI');

const SLOT_CONFIG: Record<TimelineSlot, { bg: string; label: string; title: string }> = {
  UI: {
    bg: 'bg-emerald-500 text-white',
    label: 'UI',
    title: 'UI vlákno: plynule vykresluje animaci v okně aplikace',
  },
  LOAD_BG: {
    bg: 'bg-blue-500 text-white',
    label: 'NAČ.',
    title: 'Načítací vlákno (Vlákno 2): zpracovává načítaná data na pozadí',
  },
  LOAD_BLOCK: {
    bg: 'bg-rose-500 text-white',
    label: 'ZÁSEK',
    title: 'Jediné vlákno je zablokováno načítáním – UI nedostává žádný čas',
  },
};

export const ThreadsLiveSplitSimulator: React.FC = () => {
  const [threadMode, setThreadMode] = useState<ThreadMode>('single');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [timeline, setTimeline] = useState<TimelineSlot[]>(makeInitialTimeline);

  const threadModeRef = useRef<ThreadMode>(threadMode);
  const isLoadingRef = useRef<boolean>(isLoading);
  const isPausedRef = useRef<boolean>(isPaused);
  const tickRef = useRef<number>(0);

  threadModeRef.current = threadMode;
  isLoadingRef.current = isLoading;
  isPausedRef.current = isPaused;

  const isFrozen = threadMode === 'single' && isLoading;

  // Plynulá 60 FPS rotace kostky přes requestAnimationFrame
  const cubeRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const frozenNow = threadModeRef.current === 'single' && isLoadingRef.current;

      if (!isPausedRef.current && !frozenNow) {
        angleRef.current = (angleRef.current + 150 * dt) % 360;
        if (cubeRef.current) {
          cubeRef.current.style.transform = `rotate(${angleRef.current}deg)`;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Plynulý posun načítání (cca 3 s) – respektuje tlačítko Pauza
  useEffect(() => {
    if (!isLoading || isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1.7; // ~3 sekundy při 50ms intervalu
        if (next >= 100) {
          setIsLoading(false);
          return 0;
        }
        return next;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [isLoading, isPaused]);

  // Posun časové osy střídání vláken (každých 180 ms)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      tickRef.current += 1;
      const mode = threadModeRef.current;
      const loading = isLoadingRef.current;

      let nextSlot: TimelineSlot = 'UI';
      if (loading) {
        if (mode === 'single') {
          nextSlot = 'LOAD_BLOCK';
        } else {
          // Ve 2-vláknovém režimu se plynule střídá UI vlákno a Načítací vlákno
          nextSlot = tickRef.current % 3 === 0 ? 'LOAD_BG' : 'UI';
        }
      }

      setTimeline((prev) => [...prev.slice(1), nextSlot]);
    }, 180);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleSwitchMode = (newMode: ThreadMode) => {
    setThreadMode(newMode);
    setIsLoading(false);
    setIsPaused(false);
    setProgress(0);
    setTimeline(makeInitialTimeline());
  };

  const handleStartLoad = () => {
    setIsPaused(false);
    setProgress(0);
    setIsLoading(true);
  };

  const handleReset = () => {
    setIsLoading(false);
    setIsPaused(false);
    setProgress(0);
    setTimeline(makeInitialTimeline());
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-indigo-200 p-5 sm:p-7 shadow-xs space-y-6">
      {/* HORNÍ LIŠTA: PŘEPÍNAČ 1 VLÁKNO VS 2 VLÁKNA + TLAČÍTKO NAČÍST */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mr-1">
            <GitBranch className="w-4 h-4 text-indigo-600" />
            Režim:
          </span>
          <div className="inline-flex rounded-2xl bg-slate-100 p-1 border border-slate-200">
            <button
              onClick={() => handleSwitchMode('single')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                threadMode === 'single'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1 vlákno
            </button>
            <button
              onClick={() => handleSwitchMode('multi')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                threadMode === 'multi'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2 vlákna (UI + načítání)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleStartLoad}
            disabled={isLoading}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 shadow-xs transition-all ${
              isLoading
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
            }`}
          >
            <HardDrive className="w-4 h-4" />
            {isLoading ? 'Načítám data...' : 'Spustit načítání dat (3 s)'}
          </button>

          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 cursor-pointer"
            title="Resetovat simulátor"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* HLAVNÍ OKNO APLIKACE */}
      <div
        className={`rounded-3xl border-2 p-5 sm:p-6 space-y-5 transition-colors ${
          threadMode === 'single'
            ? 'border-rose-200 bg-rose-50/35'
            : 'border-emerald-200 bg-emerald-50/35'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-black text-slate-900 text-base sm:text-lg uppercase tracking-tight">
              {threadMode === 'single'
                ? 'Aplikace s 1 vláknem'
                : 'Aplikace se 2 vlákny'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              {threadMode === 'single'
                ? 'Jediné vlákno má na starosti okno (UI) i načítání dat. Při načítání se vše zastaví.'
                : 'UI vlákno plynule vykresluje okno. Načítací vlákno samostatně načítá data na pozadí.'}
            </p>
          </div>

          <span
            className={`px-3.5 py-1.5 rounded-full text-xs font-black font-mono shrink-0 ${
              isPaused
                ? 'bg-amber-500 text-slate-950'
                : isFrozen
                ? 'bg-rose-600 text-white'
                : 'bg-emerald-600 text-white'
            }`}
          >
            {isPaused ? 'POZASTAVENO' : isFrozen ? 'ZAMRZLO' : 'BĚŽÍ PLYNULE'}
          </span>
        </div>

        {/* OBRAZOVKA APLIKACE */}
        <div
          className={`relative rounded-2xl border-2 bg-slate-900 p-5 sm:p-7 text-white overflow-hidden ${
            threadMode === 'single' ? 'border-slate-400' : 'border-emerald-400'
          }`}
        >
          <div className="flex items-center gap-5">
            {/* Plynule rotující kostka */}
            <div className="w-24 h-24 rounded-2xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center shrink-0 shadow-inner">
              <div
                ref={cubeRef}
                className="w-14 h-14 rounded-xl bg-gradient-to-tr from-emerald-400 via-teal-300 to-cyan-400 shadow-lg border-2 border-white/40 flex items-center justify-center will-change-transform"
              >
                <div className="w-3.5 h-3.5 rounded-full bg-slate-900/50" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-base font-black tracking-wide flex items-center gap-2">
                <span>Okno aplikace (UI)</span>
                {!isFrozen && !isPaused && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>
              <div className="text-xs sm:text-sm text-slate-300">
                {threadMode === 'single'
                  ? 'Klikni na Spustit načítání dat a sleduj, jak se rotující kostka okamžitě zasekne.'
                  : 'Klikni na Spustit načítání dat – kostka se dál plynule otáčí bez jediného záseku.'}
              </div>
            </div>
          </div>

          {/* Průběh načítání */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-3 text-xs sm:text-sm font-mono">
            <span className="text-slate-300 font-bold shrink-0">Načítání dat:</span>
            {isLoading ? (
              <div className="flex-1 flex items-center gap-3">
                <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                  <div
                    className={`h-full transition-all duration-75 ${
                      threadMode === 'single' ? 'bg-rose-500' : 'bg-blue-400'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="w-11 text-right text-slate-200 font-bold">
                  {Math.round(progress)} %
                </span>
              </div>
            ) : (
              <span className="text-slate-400">Neprobíhá (připraveno)</span>
            )}
          </div>

          {/* Overlay při zamrznutí */}
          {isFrozen && (
            <div className="absolute inset-0 z-10 bg-slate-950/65 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
              <div className="bg-rose-600 text-white px-5 py-3 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2 shadow-xl border border-rose-400">
                <AlertTriangle className="w-5 h-5" />
                Aplikace neodpovídá (UI zamrzlo)
              </div>
            </div>
          )}
        </div>

        {/* ČASOVÁ OSA STŘÍDÁNÍ VLÁKEN (NAVÁZÁNÍ NA PR2) */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-slate-800">
                Časová osa střídání vláken v čase (➔)
              </div>
              <p className="text-xs text-slate-500">
                Stejná časová osa jako při střídání procesů (PR2) – ve skutečnosti takto systém
                střídá <strong>vlákna</strong>, a to i uvnitř jedné aplikace.
              </p>
            </div>

            <button
              onClick={() => setIsPaused((p) => !p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer shrink-0 ${
                isPaused
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
              title="Zastavit časovou osu pro vysvětlení"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {isPaused ? 'Pokračovat' : 'Pauza'}
            </button>
          </div>

          {/* Samotný pruh časových slotů */}
          <div className="flex gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 overflow-hidden">
            {timeline.map((slot, i) => {
              const cfg = SLOT_CONFIG[slot];
              return (
                <div
                  key={i}
                  title={cfg.title}
                  className={`flex-1 min-w-0 h-10 rounded-lg flex items-center justify-center text-[10px] font-mono font-black select-none transition-colors duration-100 ${cfg.bg}`}
                >
                  {cfg.label}
                </div>
              );
            })}
          </div>

          {/* Kompaktní legenda pod osou */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] font-bold text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
                UI vlákno (vykreslování okna)
              </span>
              {threadMode === 'multi' ? (
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-blue-500 inline-block" />
                  Načítací vlákno (na pozadí)
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded bg-rose-500 inline-block" />
                  Vlákno blokováno načítáním (UI stojí)
                </span>
              )}
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {threadMode === 'multi' && isLoading
                ? 'UI ⇄ NAČ. se střídají'
                : threadMode === 'single' && isLoading
                ? 'UI nedostává žádný čas'
                : 'Běží UI vlákno'}
            </span>
          </div>
        </div>

        {/* STAV VLÁKEN UVNITŘ APLIKACE */}
        {threadMode === 'single' ? (
          <div
            className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
              isLoading
                ? 'bg-rose-50 border-rose-300'
                : 'bg-white border-slate-200'
            }`}
          >
            <div>
              <div className="font-black text-slate-900 text-sm">
                VLÁKNO 1 (UI + Načítání dohromady)
              </div>
              <div className="text-xs sm:text-sm text-slate-600">
                {isLoading
                  ? 'Právě načítá data – nemá čas překreslovat rotující kostku v okně!'
                  : 'Plynule vykresluje rotující kostku v okně aplikace.'}
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono font-black self-start sm:self-center shrink-0 ${
                isLoading ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
              }`}
            >
              {isLoading ? 'ZANEPRÁZDNĚNO (NAČÍTÁ)' : 'OBSLUHUJE UI'}
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border-2 border-emerald-300 bg-white p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-black text-slate-900 text-sm">
                  VLÁKNO 1 (UI vlákno)
                </div>
                <div className="text-xs sm:text-sm text-slate-600">
                  Stále plynule otáčí kostkou bez jakéhokoliv záseku.
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-black bg-emerald-600 text-white shrink-0">
                BĚŽÍ UI
              </span>
            </div>

            <div
              className={`rounded-2xl border-2 p-4 flex items-center justify-between gap-3 transition-colors ${
                isLoading
                  ? 'border-blue-400 bg-blue-50/70'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="font-black text-slate-900 text-sm">
                  VLÁKNO 2 (Načítací vlákno)
                </div>
                <div className="text-xs sm:text-sm text-slate-600">
                  {isLoading
                    ? `Samostatně načítá data (${Math.round(progress)} %) – střídá se s UI.`
                    : 'Čeká v klidu na pozadí, až spustíš načítání dat.'}
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono font-black shrink-0 ${
                  isLoading
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {isLoading ? 'NAČÍTÁ' : 'VOLNÉ'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
