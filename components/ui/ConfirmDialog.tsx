'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, Info, Trash2, X } from 'lucide-react';

export type ConfirmDialogTone = 'danger' | 'warning' | 'info';

export interface ConfirmDialogRequest {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: ConfirmDialogTone;
  mode?: 'confirm' | 'alert';
  onConfirm?: () => void;
}

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: ConfirmDialogTone;
  mode?: 'confirm' | 'alert';
  onConfirm: () => void;
  onCancel: () => void;
}

const TONE_STYLES: Record<
  ConfirmDialogTone,
  { iconBg: string; iconColor: string; btn: string; border: string }
> = {
  danger: {
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/25',
    border: 'border-rose-100',
  },
  warning: {
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    btn: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/25',
    border: 'border-amber-100',
  },
  info: {
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    btn: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25',
    border: 'border-indigo-100',
  },
};

/**
 * Sdílený skleněný dialog IntLab nahrazující nativní okna alert() a confirm().
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Zrušit',
  tone = 'danger',
  mode = 'confirm',
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  const style = TONE_STYLES[tone];
  const Icon = tone === 'danger' ? Trash2 : tone === 'warning' ? AlertTriangle : Info;
  const primaryLabel = confirmLabel || (mode === 'alert' ? 'Rozumím' : 'Potvrdit');

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intlab-confirm-title"
      onClick={onCancel}
    >
      <div
        className={`relative w-full max-w-md bg-white/95 backdrop-blur-xl rounded-[2rem] border-2 ${style.border} shadow-2xl p-6 text-left animate-in zoom-in-95 duration-150`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Zavřít dialog"
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-2xl ${style.iconBg} ${style.iconColor} flex items-center justify-center shrink-0`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0 pr-5">
            <h3 id="intlab-confirm-title" className="text-lg font-black text-slate-900 leading-snug">
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed font-medium">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          {mode === 'confirm' && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              {cancelLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onConfirm}
            autoFocus
            className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer active:scale-95 ${style.btn}`}
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ConfirmDialogHost: React.FC<{
  request: ConfirmDialogRequest | null;
  onClose: () => void;
}> = ({ request, onClose }) => {
  if (!request) return null;
  return (
    <ConfirmDialog
      open
      title={request.title}
      message={request.message}
      confirmLabel={request.confirmLabel}
      cancelLabel={request.cancelLabel}
      tone={request.tone}
      mode={request.mode}
      onCancel={onClose}
      onConfirm={() => {
        const cb = request.onConfirm;
        onClose();
        if (cb) cb();
      }}
    />
  );
};
