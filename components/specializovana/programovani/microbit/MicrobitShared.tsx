"use client";

import React, { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { createTaskKit } from '@/components/ui/TaskKit';
import { verifyPinHash } from '@/lib/crypto';

const { TaskCard: BaseTaskCard, TeacherNote } = createTaskKit({
  tone: 'emerald',
  storageKeyFor: (id) => `intlab_microbit_task_${id}`,
  layout: 'header',
});

export { TeacherNote };

export const TaskCard = ({
  number,
  title,
  children,
  teacherNote,
  showTeacher,
  taskId,
  saveAs,
}: {
  number: string;
  title?: string;
  children: React.ReactNode;
  teacherNote?: React.ReactNode;
  showTeacher?: boolean;
  taskId: string;
  saveAs?: string;
}) => (
  <BaseTaskCard
    number={number}
    title={title}
    teacherNote={teacherNote}
    showTeacher={showTeacher}
    taskId={taskId}
    saveAs={saveAs}
  >
    {children}
  </BaseTaskCard>
);

export const TeacherPinToggle = ({
  teacherMode,
  setTeacherMode,
}: {
  teacherMode: boolean;
  setTeacherMode: (val: boolean) => void;
}) => {
  const [pinMode, setPinMode] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPinHash(pin)) {
      setTeacherMode(true);
      setPinMode(false);
      setPin('');
      setPinError(false);
    } else {
      setPinError(true);
      setPin('');
    }
  };

  return (
    <div className="flex flex-col items-end gap-1.5 mb-6">
      {teacherMode ? (
        <button
          onClick={() => setTeacherMode(false)}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
        >
          <Unlock className="w-4 h-4" />
          Metodický režim aktivní (Skrýt poznámky)
        </button>
      ) : pinMode ? (
        <form onSubmit={handlePinSubmit} className="flex items-center gap-2">
          <input
            type="password"
            value={pin}
            onChange={(e) => { setPin(e.target.value); setPinError(false); }}
            onKeyDown={(e) => { if (e.key === 'Escape') { setPinMode(false); setPin(''); setPinError(false); } }}
            placeholder="PIN"
            className={`w-28 px-3 py-1 text-xs border-2 rounded-xl outline-none font-mono ${pinError ? 'border-rose-400 bg-rose-50' : 'border-slate-300 focus:border-emerald-500'}`}
            autoFocus
          />
          <button
            type="submit"
            className="px-3 py-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl cursor-pointer"
          >
            OK
          </button>
          <button
            type="button"
            onClick={() => { setPinMode(false); setPin(''); setPinError(false); }}
            className="px-1.5 py-1 text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
            title="Zavřít"
          >
            ✕
          </button>
        </form>
      ) : (
        <button
          onClick={() => { setPinMode(true); setPinError(false); }}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          Pro učitele (PIN)
        </button>
      )}
      {pinMode && pinError && (
        <span className="text-xs font-bold text-rose-600">Nesprávný učitelský PIN.</span>
      )}
    </div>
  );
};
