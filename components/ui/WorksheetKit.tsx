'use client';
import React, { useState, useRef } from 'react';
import {
  PencilLine,
  Copy,
  Check,
  Info,
  ChevronLeft,
  ChevronRight,
  List,
  SquareStack,
  Download,
} from 'lucide-react';
import { WorksheetLayout } from '@/components/common/worksheets/WorksheetLayout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  WorksheetSchema,
  WorksheetState,
  WorksheetTask,
  WorksheetQuestion,
  WorksheetStep,
  EMPTY_WORKSHEET_STATE,
  tableCellKey,
  choiceReasonKey,
  exportWorksheetToWord,
} from '@/lib/wordExport';
import { renderInline } from '@/components/ui/ChapterKit';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';

export type { WorksheetSchema, WorksheetState, WorksheetTask, WorksheetQuestion, WorksheetStep };

/* ------------------------------------------------------------------
 * WorksheetKit – deklarativní pracovní list.
 * Z jednoho WorksheetSchema se vykreslí web (včetně automatického
 * ukládání) i Word dokument. Pracovní listy nemají PIN (Pravidlo 7).
 * ------------------------------------------------------------------ */

const inputClass =
  'w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 text-slate-800 font-medium focus:border-indigo-600 focus:outline-none transition-colors shadow-xs bg-white text-sm';

const QuestionField: React.FC<{
  question: WorksheetQuestion;
  answers: Record<string, string>;
  onChange: (key: string, value: string) => void;
}> = ({ question, answers, onChange }) => {
  if (question.type === 'table') {
    return (
      <div className="space-y-2">
        {question.label && (
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">{renderInline(question.label)}</label>
        )}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
              <tr>{question.columns.map(c => <th key={c} className="p-3 text-left font-black uppercase tracking-wider">{c}</th>)}</tr>
            </thead>
            <tbody>
              {question.rows.map((rowLabel, r) => (
                <tr key={rowLabel} className="border-t border-slate-100 hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-700">{renderInline(rowLabel)}</td>
                  {question.columns.slice(1).map((_, c) => {
                    const key = tableCellKey(question.id, r, c);
                    return (
                      <td key={key} className="p-2">
                        <input
                          type="text"
                          value={answers[key] || ''}
                          onChange={e => onChange(key, e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:border-indigo-600 focus:outline-none text-xs"
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (question.type === 'choice') {
    const selected = answers[question.id] || '';
    const reasonKey = choiceReasonKey(question.id);
    return (
      <div className="space-y-3">
        {question.label && (
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">{renderInline(question.label)}</label>
        )}
        {question.description && (
          <p className="text-xs text-slate-500 leading-relaxed">{renderInline(question.description)}</p>
        )}
        <div className={`grid grid-cols-1 ${question.options.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-2.5`}>
          {question.options.map(option => {
            const isSelected = selected === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onChange(question.id, isSelected ? '' : option)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-50 border-indigo-600 text-indigo-950 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className="leading-snug">{renderInline(option)}</span>
              </button>
            );
          })}
        </div>
        {question.reasonLabel && (
          <div className="space-y-1.5 pt-1">
            <label className="block text-[11px] font-bold text-slate-600">{renderInline(question.reasonLabel)}</label>
            <input
              type="text"
              value={answers[reasonKey] || ''}
              onChange={e => onChange(reasonKey, e.target.value)}
              placeholder={question.reasonPlaceholder}
              className={inputClass}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {question.label && (
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">{renderInline(question.label)}</label>
      )}
      {question.description && (
        <p className="text-xs text-slate-500 leading-relaxed">{renderInline(question.description)}</p>
      )}
      {question.type === 'textarea' ? (
        <textarea
          value={answers[question.id] || ''}
          onChange={e => onChange(question.id, e.target.value)}
          placeholder={question.placeholder}
          className={`${inputClass} min-h-[90px] resize-none`}
        />
      ) : (
        <input
          type="text"
          value={answers[question.id] || ''}
          onChange={e => onChange(question.id, e.target.value)}
          placeholder={question.placeholder}
          className={inputClass}
        />
      )}
      {question.solution && (
        <details className="text-xs bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 cursor-pointer">
          <summary className="font-bold text-emerald-800">Zobrazit vzorový postup řešení</summary>
          <p className="mt-2 text-emerald-900 leading-relaxed">{renderInline(question.solution)}</p>
        </details>
      )}
    </div>
  );
};

const CopyableCodeBox: React.FC<{ code: string; label?: string }> = ({ code, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mt-2 rounded-xl border border-slate-300 bg-slate-900 text-slate-100 overflow-hidden shadow-xs">
      <div className="px-3 py-1.5 bg-slate-800 border-b border-slate-700 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono font-bold text-slate-300">
          {label || 'Kód / šablona ke zkopírování'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-700 hover:bg-slate-600 text-[11px] font-bold text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Zkopírováno' : 'Kopírovat'}</span>
        </button>
      </div>
      <pre className="p-3 text-xs font-mono leading-relaxed whitespace-pre-wrap break-words select-all">
        {code}
      </pre>
    </div>
  );
};

const WorksheetTaskCard: React.FC<{
  task: WorksheetTask;
  state: WorksheetState;
  onAnswer: (key: string, value: string) => void;
  onToggle: (key: string) => void;
}> = ({ task, state, onAnswer, onToggle }) => {
  const steps = task.steps ?? [];
  const allDone = steps.length > 0 && steps.every(s => state.checked[s.id]);

  return (
    <div className={`p-6 sm:p-8 rounded-3xl bg-white border-2 space-y-6 transition-all shadow-sm ${
      task.bonus ? 'border-amber-300 bg-amber-50/20' : allDone ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
    }`}>
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className={`w-7 h-7 rounded-full ${task.bonus ? 'bg-amber-500' : 'bg-blue-600'} text-white flex items-center justify-center font-black text-xs shrink-0`}>
            {task.number}
          </span>
          <div>
            <h3 className="text-lg font-black text-slate-800 tracking-tight">{task.title}</h3>
            {task.subtitle && <p className="text-xs text-slate-500 font-medium mt-0.5">{task.subtitle}</p>}
          </div>
        </div>
        {task.bonus && (
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[11px] font-black uppercase tracking-wider shrink-0">
            ★ Bonus
          </span>
        )}
      </div>

      {steps.length > 0 && (
        <div className="space-y-2.5 text-xs text-slate-700">
          {steps.map(step => {
            const checked = !!state.checked[step.id];
            return (
              <div
                key={step.id}
                className={`p-3 rounded-xl border transition-colors ${
                  checked ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950' : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-700'
                }`}
              >
                <label
                  onClick={() => onToggle(step.id)}
                  className="flex items-start gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {}} // obslouženo rodičovským labelem/kliknutím
                    className="w-4 h-4 mt-0.5 rounded text-blue-600 focus:ring-blue-500 shrink-0 cursor-pointer"
                  />
                  <div className="flex-1 space-y-1">
                    <span className="font-bold block leading-relaxed">{renderInline(step.text)}</span>
                    {step.explanation && (
                      <span className="text-xs text-slate-500 block leading-relaxed">{renderInline(step.explanation)}</span>
                    )}
                  </div>
                </label>
                {step.code && (
                  <div className="pl-7">
                    <CopyableCodeBox code={step.code} label={step.codeLabel} />
                  </div>
                )}
                {step.questions && step.questions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-200/80 sm:pl-7 space-y-4">
                    {step.questions.map(q => (
                      <QuestionField key={q.id} question={q} answers={state.answers} onChange={onAnswer} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {task.note && (
        <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 leading-relaxed flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>{renderInline(task.note)}</div>
        </div>
      )}

      {(task.questions ?? []).length > 0 && (
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <PencilLine className="w-3.5 h-3.5 text-blue-600" /> Vstupní pole pro odpověď:
          </div>
          {(task.questions ?? []).map(q => (
            <QuestionField key={q.id} question={q} answers={state.answers} onChange={onAnswer} />
          ))}
        </div>
      )}
    </div>
  );
};

/** Výchozí režim zobrazení úloh ('stepper' = 1 aktivní úloha, 'all' = vše pod sebou). */
const DEFAULT_WORKSHEET_VIEW_MODE: 'stepper' | 'all' = 'stepper';

type TaskProgressStatus = 'done' | 'in_progress' | 'empty';

const getTaskProgressStatus = (task: WorksheetTask, state: WorksheetState): TaskProgressStatus => {
  const steps = task.steps ?? [];
  const questions: WorksheetQuestion[] = [
    ...steps.flatMap(s => s.questions ?? []),
    ...(task.questions ?? []),
  ];

  const answerKeys: string[] = [];
  for (const q of questions) {
    if (q.type === 'table') {
      q.rows.forEach((_, r) => {
        q.columns.slice(1).forEach((__, c) => {
          answerKeys.push(tableCellKey(q.id, r, c));
        });
      });
    } else if (q.type === 'choice') {
      answerKeys.push(q.id);
      if (q.reasonLabel) answerKeys.push(choiceReasonKey(q.id));
    } else {
      answerKeys.push(q.id);
    }
  }

  const totalItems = steps.length + answerKeys.length;
  if (totalItems === 0) return 'empty';

  const doneSteps = steps.filter(s => !!state.checked[s.id]).length;
  const doneAnswers = answerKeys.filter(k => (state.answers[k] ?? '').trim().length > 0).length;
  const doneTotal = doneSteps + doneAnswers;

  if (doneTotal === 0) return 'empty';
  if (doneTotal === totalItems) return 'done';
  return 'in_progress';
};

/** Celý pracovní list vykreslený z jednoho schématu. */
export const DeclarativeWorksheet: React.FC<{ schema: WorksheetSchema }> = ({ schema }) => {
  const [state, setState] = useLocalStorage<WorksheetState>(schema.storageKey, EMPTY_WORKSHEET_STATE);
  const [viewMode, setViewMode] = useState<'stepper' | 'all'>(DEFAULT_WORKSHEET_VIEW_MODE);
  const [activeIndex, setActiveIndex] = useState(0);
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);
  const topBarRef = useRef<HTMLDivElement>(null);

  const setAnswer = (key: string, value: string) =>
    setState(prev => ({ ...prev, answers: { ...prev.answers, [key]: value } }));
  const toggleStep = (key: string) =>
    setState(prev => ({ ...prev, checked: { ...prev.checked, [key]: !prev.checked[key] } }));

  const handleClearAll = () => {
    setClearConfirmOpen(true);
  };

  const goToTask = (idx: number) => {
    const clamped = Math.max(0, Math.min(schema.tasks.length - 1, idx));
    setActiveIndex(clamped);
    topBarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const hasMultipleTasks = schema.tasks.length > 1;
  const safeIndex = Math.min(activeIndex, Math.max(0, schema.tasks.length - 1));
  const currentTask = schema.tasks[safeIndex];

  return (
    <WorksheetLayout
      title={schema.title}
      studentName={state.studentName}
      onStudentNameChange={name => setState(prev => ({ ...prev, studentName: name }))}
      onDownload={() => exportWorksheetToWord(schema, state)}
      onClearAll={handleClearAll}
    >
      <div className="space-y-6">
        {schema.intro && (
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-xs">
            {renderInline(schema.intro)}
          </div>
        )}

        {/* Navigační lišta úloh (Stepper + volitelný přepínač Po jednom / Vše) */}
        {hasMultipleTasks && (
          <div
            ref={topBarRef}
            className="p-3.5 sm:p-4 bg-white rounded-2xl border-2 border-slate-200 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                {viewMode === 'stepper'
                  ? `Aktivní úloha ${safeIndex + 1} z ${schema.tasks.length}`
                  : `Zobrazeno všech ${schema.tasks.length} úloh`}
              </div>

              <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setViewMode('stepper')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'stepper'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <SquareStack className="w-3.5 h-3.5" />
                  <span>Po jednom</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'all'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Vše</span>
                </button>
              </div>
            </div>

            {viewMode === 'stepper' && (
              <div className="flex flex-wrap items-center gap-2">
                {schema.tasks.map((t, idx) => {
                  const status = getTaskProgressStatus(t, state);
                  const isActive = idx === safeIndex;
                  const baseStyle = isActive
                    ? t.bonus
                      ? 'bg-amber-500 text-white border-amber-600 ring-2 ring-amber-200'
                      : 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-200'
                    : status === 'done'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                    : status === 'in_progress'
                    ? 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                    : t.bonus
                    ? 'bg-amber-50/40 text-amber-700 border-amber-200 hover:bg-amber-50'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';

                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => goToTask(idx)}
                      title={`${t.number}. ${t.title}`}
                      className={`min-w-[2.4rem] h-9 px-2.5 rounded-xl border-2 font-black text-xs inline-flex items-center justify-center gap-1 transition-all cursor-pointer ${baseStyle}`}
                    >
                      <span>{t.number}</span>
                      {status === 'done' && !isActive && <Check className="w-3 h-3 text-emerald-600" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Obsah úloh: buď 1 aktivní karta (stepper), nebo všechny pod sebou */}
        {hasMultipleTasks && viewMode === 'stepper' && currentTask ? (
          <div className="space-y-4">
            <WorksheetTaskCard
              key={currentTask.id}
              task={currentTask}
              state={state}
              onAnswer={setAnswer}
              onToggle={toggleStep}
            />

            {/* Spodní navigace Předchozí / Další úloha */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => goToTask(safeIndex - 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Předchozí úloha</span>
              </button>

              {safeIndex < schema.tasks.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToTask(safeIndex + 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    Další úloha ({schema.tasks[safeIndex + 1].number})
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('all')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                  >
                    <List className="w-4 h-4" />
                    <span>Přehled všech úloh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportWorksheetToWord(schema, state)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-sm transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Stáhnout Word (.doc)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          schema.tasks.map(task => (
            <WorksheetTaskCard key={task.id} task={task} state={state} onAnswer={setAnswer} onToggle={toggleStep} />
          ))
        )}
      </div>

      <ConfirmDialog
        open={clearConfirmOpen}
        title="Vymazat pracovní list?"
        message="Opravdu chcete smazat všechny vyplněné odpovědi v tomto pracovním listu?"
        confirmLabel="Vymazat list"
        tone="danger"
        onCancel={() => setClearConfirmOpen(false)}
        onConfirm={() => {
          setClearConfirmOpen(false);
          setState(EMPTY_WORKSHEET_STATE);
          setActiveIndex(0);
        }}
      />
    </WorksheetLayout>
  );
};
