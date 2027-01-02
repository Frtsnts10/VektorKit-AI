'use client';

import { IconButton } from 'velune-ui';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '@/types/logo';

interface Props {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-panel">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 64 64" width="28" height="28" fill="none" aria-hidden="true">
            <path d="M32 6 L56 18 L32 30 L8 18 Z" className="fill-indigo-500" />
            <path d="M8 30 L32 42 L56 30" className="stroke-cyan-500" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 42 L32 54 L56 42" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-display text-base font-extrabold tracking-tight">VektorKit AI</span>
        </div>
        <IconButton label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'} onClick={onToggleTheme}>
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </IconButton>
      </div>
    </header>
  );
}
