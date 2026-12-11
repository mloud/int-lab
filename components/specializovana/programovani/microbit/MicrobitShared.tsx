"use client";

import React, { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { createTaskKit } from '@/components/ui/TaskKit';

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

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin === 'OS2026') {
      setTeacherMode(true);
      setPinMode(false);
      setPin('');
    }
  };

  return (
    <div className="flex justify-end mb-6">
      {teacherMode ? (
        <button
          onClick={() => setTeacherMode(false)}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
        >
          <Unlock className="w-4 h-4" />
          Metodický režim aktivní (Skrýt poznámky)
        </button>
      ) : pinMode ? (
        <form onSubmit={handlePinSubmit} className="flex gap-2">
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="PIN"
            className="w-24 px-3 py-1 text-xs border-2 border-slate-300 rounded-xl outline-none focus:border-emerald-500 font-mono"
            autoFocus
          />
          <button
            type="submit"
            className="px-3 py-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl cursor-pointer"
          >
            OK
          </button>
        </form>
      ) : (
        <button
          onClick={() => setPinMode(true)}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          Pro učitele (PIN)
        </button>
      )}
    </div>
  );
};
