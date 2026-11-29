'use client';

import { useState } from 'react';
import { Moon, Palette as PaletteIcon, Sun } from 'lucide-react';
import { PALETTES } from '@/data/palettes';
import type { PaletteId, ThemeMode } from '@/types/logo';

interface Props {
  theme: ThemeMode;
  onToggleTheme: () => void;
  paletteId: PaletteId;
  onPalette: (id: PaletteId) => void;
  custom: { primary: string; accent: string };
  onCustom: (c: { primary: string; accent: string }) => void;
}

export function Header({ theme, onToggleTheme, paletteId, onPalette, custom, onCustom }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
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

        <div className="flex items-center gap-2">
          <div className="relative flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900" role="group" aria-label="Palet warna">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onPalette(p.id)}
                title={p.label}
                aria-label={p.label}
                aria-pressed={paletteId === p.id}
                className={`h-6 w-6 rounded-full ring-offset-2 ring-offset-white transition dark:ring-offset-slate-900 ${
                  paletteId === p.id ? 'ring-2 ring-slate-900 dark:ring-white' : 'hover:scale-110'
                }`}
                style={{ background: `linear-gradient(135deg, ${p.light.primary} 50%, ${p.light.accent} 50%)` }}
              />
            ))}
            <button
              type="button"
              onClick={() => {
                onPalette('custom');
                setOpen((o) => !o);
              }}
              aria-expanded={open}
              className={`flex h-6 items-center gap-1 rounded-full px-2 text-xs font-medium transition ${
                paletteId === 'custom'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <PaletteIcon className="h-3.5 w-3.5" /> Custom
            </button>
            {open && (
              <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <label className="mb-2 flex items-center justify-between text-xs">
                  Primary
                  <input type="color" value={custom.primary} onChange={(e) => onCustom({ ...custom, primary: e.target.value })} className="h-7 w-12 cursor-pointer rounded border-0 bg-transparent" />
                </label>
                <label className="flex items-center justify-between text-xs">
                  Accent
                  <input type="color" value={custom.accent} onChange={(e) => onCustom({ ...custom, accent: e.target.value })} className="h-7 w-12 cursor-pointer rounded border-0 bg-transparent" />
                </label>
              </div>
            )}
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
      </div>
    </header>
  );
}
