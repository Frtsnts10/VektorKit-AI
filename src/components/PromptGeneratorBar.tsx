'use client';

import { useState } from 'react';
import { Loader2, Palette as PaletteIcon, Sparkles } from 'lucide-react';
import { PALETTES } from '@/data/palettes';
import { EXAMPLES, LIMITS, STYLES } from '@/data/styles';
import type { PaletteId, VisualStyle } from '@/types/logo';

export interface PromptForm {
  brandName: string;
  description: string;
  style: VisualStyle;
}

interface Props {
  form: PromptForm;
  onChange: (f: PromptForm) => void;
  onGenerate: () => void;
  loading: boolean;
  paletteId: PaletteId;
  onPalette: (id: PaletteId) => void;
  custom: { primary: string; accent: string };
  onCustom: (c: { primary: string; accent: string }) => void;
}

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900';

export function PromptGeneratorBar({
  form,
  onChange,
  onGenerate,
  loading,
  paletteId,
  onPalette,
  custom,
  onCustom,
}: Props) {
  const [openPalette, setOpenPalette] = useState(false);
  const canGo = form.brandName.trim() && form.description.trim() && !loading;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canGo) onGenerate();
      }}
      className="shrink-0 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_2fr]">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Nama Brand</span>
          <input
            className={input}
            value={form.brandName}
            maxLength={LIMITS.brandName}
            placeholder="contoh: RakitStack"
            onChange={(e) => onChange({ ...form, brandName: e.target.value })}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Deskripsi Singkat / Konsep</span>
          <input
            className={input}
            value={form.description}
            maxLength={LIMITS.description}
            placeholder="contoh: Platform rekomendasi tech stack untuk developer pemula"
            onChange={(e) => onChange({ ...form, description: e.target.value })}
          />
        </label>
      </div>

      <div className="mt-2.5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="mb-1.5 block text-sm font-medium">Gaya Visual</span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Gaya visual">
            {STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={form.style === s.id}
                title={s.hint}
                onClick={() => onChange({ ...form, style: s.id })}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  form.style === s.id
                    ? 'border-indigo-500 bg-indigo-500 text-white'
                    : 'border-slate-300 text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-medium">Palet Warna</span>
          <div
            className="relative inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
            role="group"
            aria-label="Palet warna"
          >
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onPalette(p.id);
                  setOpenPalette(false);
                }}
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
                setOpenPalette((o) => !o);
              }}
              aria-expanded={openPalette}
              className={`flex h-6 items-center gap-1 rounded-full px-2 text-xs font-medium transition ${
                paletteId === 'custom'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <PaletteIcon className="h-3.5 w-3.5" /> Custom
            </button>
            {openPalette && (
              <div className="absolute left-0 top-full z-40 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:left-auto sm:right-0 dark:border-slate-700 dark:bg-slate-900">
                <label className="mb-2 flex items-center justify-between text-xs">
                  Primary
                  <input
                    type="color"
                    value={custom.primary}
                    onChange={(e) => onCustom({ ...custom, primary: e.target.value })}
                    className="h-7 w-12 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
                <label className="flex items-center justify-between text-xs">
                  Accent
                  <input
                    type="color"
                    value={custom.accent}
                    onChange={(e) => onCustom({ ...custom, accent: e.target.value })}
                    className="h-7 w-12 cursor-pointer rounded border-0 bg-transparent"
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Coba contoh:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => onChange({ brandName: ex.brandName, description: ex.description, style: ex.style })}
              className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {ex.label}
            </button>
          ))}
        </div>
        <button
          type="submit"
          disabled={!canGo}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? 'AI sedang merancang…' : 'Generate 3 Konsep dengan AI'}
        </button>
      </div>
    </form>
  );
}
