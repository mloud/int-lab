'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Terminal,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  ArrowRight,
  Trophy,
  Send,
} from 'lucide-react';
import { SimSecurityEvent, TerminalBlock } from './eventLogSimTypes';
import { SIM_MISSIONS } from './eventLogSimData';
import { executeSimCommand } from './eventLogSimParser';

const QUICK_SYNTAX_PILLS = [
  { label: 'help', value: 'help' },
  { label: 'log', value: 'log' },
  { label: 'log id=...', value: 'log id=' },
  { label: 'log ip=...', value: 'log ip=' },
  { label: 'log ucet=...', value: 'log ucet=' },
  { label: 'log cas=02:13-02:19', value: 'log cas=02:13-02:19' },
  { label: 'clear', value: 'clear' },
];

export default function EventLogSimulatorTab() {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [blocks, setBlocks] = useState<TerminalBlock[]>([
    {
      id: 1,
      command: 'help',
      kind: 'info',
      message: [
        'Vítej v terminálu bezpečnostního auditu (stanice PC-UCETNI-04 — Protokol Zabezpečení).',
        'Napiš "log" pro výpis všech událostí, nebo použij filtry: log id=4625, log ip=..., log ucet=..., log cas=02:13-02:19.',
        'Kliknutím na libovolný řádek (nebo příkazem detail <číslo>) zobrazíš podrobnosti události.',
      ].join('\n'),
    },
  ]);
  const [selectedEvent, setSelectedEvent] = useState<SimSecurityEvent | null>(null);

  // Stav 4 vyšetřovacích misí
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [wrongAttempt, setWrongAttempt] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});

  const nextBlockId = useRef(2);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [blocks]);

  const runCommand = (cmdText: string) => {
    const cleaned = cmdText.trim();
    if (!cleaned) return;

    setCmdHistory((prev) => [cleaned, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const res = executeSimCommand(cleaned, nextBlockId.current++);
    if (res === 'CLEAR') {
      setBlocks([]);
      setSelectedEvent(null);
    } else {
      setBlocks((prev) => [...prev, res]);
      if (res.kind === 'detail' && res.detailEvent) {
        setSelectedEvent(res.detailEvent);
      }
    }
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  const checkMission = (missionId: string) => {
    const mission = SIM_MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;
    const entered = (answers[missionId] || '').trim().toLowerCase();
    if (!entered) return;

    const isOk = mission.acceptedAnswers.some((acc) => acc.toLowerCase() === entered);
    if (isOk) {
      setSolved((prev) => ({ ...prev, [missionId]: true }));
      setWrongAttempt((prev) => ({ ...prev, [missionId]: false }));
    } else {
      setWrongAttempt((prev) => ({ ...prev, [missionId]: true }));
    }
  };

  const resetMissions = () => {
    setAnswers({});
    setSolved({});
    setWrongAttempt({});
    setShowHint({});
  };

  const solvedCount = SIM_MISSIONS.filter((m) => solved[m.id]).length;
  const allSolved = solvedCount === SIM_MISSIONS.length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Horní kontext incidentu */}
      <div className="p-4 sm:p-5 bg-slate-900 text-white rounded-3xl border-2 border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-400 font-black text-xs uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" />
            Vyšetřování incidentu • Stanice PC-UCETNI-04 (Protokol Zabezpečení)
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Ráno účetní nahlásila pomalý počítač. Použij příkazovou řádku, vyfiltruj bezpečnostní log, odliš běžný provoz od útoku a splň všechny 4 mise vpravo.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-3 py-1.5 bg-white/10 rounded-xl text-xs font-black text-white">
            Splněno: {solvedCount} / {SIM_MISSIONS.length}
          </span>
          {solvedCount > 0 && (
            <button
              type="button"
              onClick={resetMissions}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-slate-300 transition-colors cursor-pointer"
              title="Resetovat mise"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Hlavní 2sloupcové rozložení: vlevo terminál + detail, vpravo mise */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEVÝ PANEL: TERMINÁL */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-950 text-slate-100 rounded-3xl border-2 border-slate-800 shadow-xl overflow-hidden flex flex-col">
            {/* Lišta okna */}
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-mono font-bold text-slate-300">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>C:\Audit&gt; Security Log CLI</span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">20 záznamů v paměti</span>
            </div>

            {/* Výstup terminálu */}
            <div className="p-4 h-[420px] overflow-y-auto font-mono text-xs space-y-4">
              {blocks.map((block) => (
                <div key={block.id} className="space-y-1.5">
                  <div className="text-emerald-400 font-bold">
                    <span className="text-slate-500">C:\Audit&gt; </span>
                    {block.command}
                  </div>

                  {block.kind === 'info' && (
                    <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed pl-2 border-l-2 border-slate-700">
                      {block.message}
                    </pre>
                  )}

                  {block.kind === 'error' && (
                    <div className="text-rose-400 pl-2 border-l-2 border-rose-500">
                      {block.message}
                    </div>
                  )}

                  {block.kind === 'events' && block.events && (
                    <div className="space-y-1">
                      <div className="text-[11px] text-slate-400">
                        Nalezeno záznamů: <strong className="text-white">{block.events.length}</strong>{' '}
                        {block.events.length > 0 && '(klikni na řádek pro detail)'}
                      </div>
                      {block.events.length === 0 ? (
                        <div className="text-amber-300 pl-2">Žádné události neodpovídají filtru.</div>
                      ) : (
                        <div className="border border-slate-800 rounded-xl overflow-x-auto">
                          <table className="w-full text-left border-collapse text-[11px]">
                            <thead>
                              <tr className="bg-slate-900 text-slate-400 border-b border-slate-800">
                                <th className="px-2 py-1.5">#</th>
                                <th className="px-2 py-1.5">Čas</th>
                                <th className="px-2 py-1.5">ID</th>
                                <th className="px-2 py-1.5">Událost</th>
                                <th className="px-2 py-1.5">Účet</th>
                                <th className="px-2 py-1.5">IP adresa</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/80">
                              {block.events.map((ev) => {
                                const isFailure = ev.audit === 'Audit Failure';
                                const isCriticalId = ev.eventId === 1102 || ev.eventId === 4732;
                                const isSelected = selectedEvent?.rowId === ev.rowId;
                                return (
                                  <tr
                                    key={`${block.id}-${ev.rowId}`}
                                    onClick={() => setSelectedEvent(ev)}
                                    className={`cursor-pointer transition-colors ${
                                      isSelected
                                        ? 'bg-blue-600/30 text-white'
                                        : 'hover:bg-slate-800/80'
                                    }`}
                                  >
                                    <td className="px-2 py-1.5 text-slate-500">{ev.rowId}</td>
                                    <td className="px-2 py-1.5 whitespace-nowrap text-slate-300">
                                      {ev.time}
                                    </td>
                                    <td className="px-2 py-1.5 font-black">
                                      <span
                                        className={`px-1.5 py-0.5 rounded ${
                                          isCriticalId
                                            ? 'bg-rose-500/30 text-rose-300'
                                            : isFailure
                                            ? 'bg-amber-500/20 text-amber-300'
                                            : 'bg-slate-800 text-cyan-300'
                                        }`}
                                      >
                                        {ev.eventId}
                                      </span>
                                    </td>
                                    <td className="px-2 py-1.5 text-slate-200">{ev.title}</td>
                                    <td className="px-2 py-1.5 text-amber-200">{ev.account}</td>
                                    <td className="px-2 py-1.5 text-slate-300 whitespace-nowrap">
                                      {ev.sourceIp}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {block.kind === 'detail' && block.detailEvent && (
                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-700 text-slate-200 space-y-1">
                      <div className="text-cyan-300 font-bold">
                        Detail záznamu #{block.detailEvent.rowId} — Event ID {block.detailEvent.eventId} ({block.detailEvent.title})
                      </div>
                      <div>Čas: {block.detailEvent.time} | Audit: {block.detailEvent.audit}</div>
                      <div>Účet: {block.detailEvent.account} | IP: {block.detailEvent.sourceIp}</div>
                      {block.detailEvent.logonType && (
                        <div>Typ přihlášení: {block.detailEvent.logonType}</div>
                      )}
                      {block.detailEvent.targetGroup && (
                        <div className="text-rose-300 font-bold">
                          Cílová skupina: {block.detailEvent.targetGroup}
                        </div>
                      )}
                      <div className="text-slate-300 pt-1 border-t border-slate-800">
                        {block.detailEvent.description}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Rychlé pilulky syntaxe (bez prozrazení odpovědí) */}
            <div className="px-3 py-2 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase text-slate-500 mr-1">Syntaxe:</span>
              {QUICK_SYNTAX_PILLS.map((pill) => (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => {
                    if (pill.value.endsWith('=')) {
                      setInput(pill.value);
                      inputRef.current?.focus();
                    } else {
                      runCommand(pill.value);
                    }
                  }}
                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md font-mono text-[11px] border border-slate-700 transition-colors cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Vstupní řádek příkazu */}
            <div className="px-3 py-2.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-emerald-400 shrink-0">
                C:\Audit&gt;
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Zadej příkaz (např. log, log id=4625, help)..."
                className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-hidden placeholder:text-slate-600"
              />
              <button
                type="button"
                onClick={() => runCommand(input)}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Send className="w-3 h-3" /> Spustit
              </button>
            </div>
          </div>

          {/* Panel detailu vybraného řádku po kliknutí myší */}
          {selectedEvent && (
            <div className="p-4 bg-white rounded-2xl border-2 border-blue-200 shadow-xs space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <span className="font-black text-slate-900">
                  Detail události #{selectedEvent.rowId} — Event ID{' '}
                  <code className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300">
                    {selectedEvent.eventId}
                  </code>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    selectedEvent.audit === 'Audit Failure'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {selectedEvent.audit}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
                <div>
                  <span className="text-slate-400 block font-sans">Čas</span>
                  <strong className="text-slate-900">{selectedEvent.time}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans">Účet</span>
                  <strong className="text-slate-900">{selectedEvent.account}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans">Zdrojová IP</span>
                  <strong className="text-slate-900">{selectedEvent.sourceIp}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans">
                    {selectedEvent.targetGroup ? 'Cílová skupina' : 'Typ přihlášení'}
                  </span>
                  <strong className={selectedEvent.targetGroup ? 'text-rose-700' : 'text-slate-900'}>
                    {selectedEvent.targetGroup || selectedEvent.logonType || '—'}
                  </strong>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
                {selectedEvent.description}
              </p>
            </div>
          )}
        </div>

        {/* PRAVÝ PANEL: 4 VYŠETŘOVACÍ MISE */}
        <div className="lg:col-span-5 space-y-3.5">
          {SIM_MISSIONS.map((m) => {
            const isSolved = Boolean(solved[m.id]);
            const isWrong = Boolean(wrongAttempt[m.id]);
            const hintVisible = Boolean(showHint[m.id]);

            return (
              <div
                key={m.id}
                className={`p-4 rounded-2xl border-2 transition-all space-y-2.5 ${
                  isSolved
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : 'bg-white border-slate-200 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                        isSolved ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'
                      }`}
                    >
                      {isSolved ? '✓' : m.number}
                    </span>
                    <h4 className="font-black text-sm text-slate-900">{m.title}</h4>
                  </div>
                  {!isSolved && (
                    <button
                      type="button"
                      onClick={() => setShowHint((p) => ({ ...p, [m.id]: !p[m.id] }))}
                      className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" /> Nápověda
                    </button>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{m.prompt}</p>

                {hintVisible && !isSolved && (
                  <div className="px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-xl font-mono text-[11px] text-indigo-900">
                    💡 {m.hint}
                  </div>
                )}

                {isSolved ? (
                  <div className="p-2.5 bg-white/90 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{m.successFeedback}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={answers[m.id] || ''}
                      onChange={(e) => {
                        setAnswers((p) => ({ ...p, [m.id]: e.target.value }));
                        setWrongAttempt((p) => ({ ...p, [m.id]: false }));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') checkMission(m.id);
                      }}
                      placeholder={m.placeholder}
                      className={`flex-1 px-3 py-2 rounded-xl border text-xs font-mono focus:outline-hidden ${
                        isWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-300 bg-slate-50 focus:border-blue-500 focus:bg-white'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => checkMission(m.id)}
                      className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition-colors cursor-pointer"
                    >
                      Ověřit
                    </button>
                  </div>
                )}

                {isWrong && !isSolved && (
                  <div className="text-[11px] font-bold text-rose-600 flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> To nesedí — zkus přesněji vyfiltrovat log v terminálu.
                  </div>
                )}
              </div>
            );
          })}

          {/* Finální odhalená časová osa incidentu po splnění všech 4 misí */}
          {allSolved && (
            <div className="p-5 bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl shadow-lg space-y-3 animate-in zoom-in duration-300">
              <div className="flex items-center gap-2 font-black text-base">
                <Trophy className="w-5 h-5 text-amber-300" />
                Incident vyšetřen! Časová osa útoku:
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold">
                <span className="px-2 py-1 bg-white/20 rounded-lg">02:13 4625 (5×)</span>
                <ArrowRight className="w-3.5 h-3.5" />
                <span className="px-2 py-1 bg-white/20 rounded-lg">02:14:52 4624 + 4672</span>
                <ArrowRight className="w-3.5 h-3.5" />
                <span className="px-2 py-1 bg-white/20 rounded-lg">02:16 4720 + 4732</span>
                <ArrowRight className="w-3.5 h-3.5" />
                <span className="px-2 py-1 bg-rose-500 rounded-lg">02:18:05 1102</span>
              </div>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Stanici je nutné odpojit od sítě, změnit heslo účtu <strong>admin</strong>, smazat zadní vrátka <strong>svc_backup</strong> a obnovit čistou zálohu starší než 02:14.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
