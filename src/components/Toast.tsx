'use client';

import { CheckCircle2, AlertCircle } from 'lucide-react';

export interface ToastState {
  id: number;
  message: string;
  kind: 'success' | 'error';
}

export function Toast({ toast }: { toast: ToastState | null }) {
  if (!toast) return null;
  const Icon = toast.kind === 'success' ? CheckCircle2 : AlertCircle;
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
    >
      <div
        className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm shadow-lg ${
          toast.kind === 'success'
            ? 'border-emerald-500/30 bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100'
            : 'border-rose-500/30 bg-rose-50 text-rose-900 dark:bg-rose-950 dark:text-rose-100'
        }`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {toast.message}
      </div>
    </div>
  );
}
