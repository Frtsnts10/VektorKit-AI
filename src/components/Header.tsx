'use client';

import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '@/types/logo';

interface Props {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 64 64" width="30" height="30" fill="none" aria-hidden="true">
            <path d="M32 6 L56 18 L32 30 L8 18 Z" className="fill-indigo-500" />
            <path d="M8 30 L32 42 L56 30" className="stroke-cyan-500" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 42 L32 54 L56 42" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="leading-tight">
            <div className="font-[family-name:var(--font-jakarta)] text-base font-extrabold tracking-tight">
              Vektor<span className="text-indigo-500">Kit</span> AI
            </div>
            <div className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
              Generate → Edit → Uji → Ekspor
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
