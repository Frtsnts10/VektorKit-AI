'use client';

import { Loader2, Sparkles } from 'lucide-react';
import { EXAMPLES, LIMITS, STYLES } from '@/data/styles';
import type { VisualStyle } from '@/types/logo';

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
}

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900';

export function PromptGeneratorBar({ form, onChange, onGenerate, loading }: Props) {
  const canGo = form.brandName.trim() && form.description.trim() && !loading;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canGo) onGenerate();
      }}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/50"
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

      <div className="mt-3">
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

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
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
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? 'AI sedang merancang…' : 'Generate 3 Konsep dengan AI'}
        </button>
      </div>
    </form>
  );
}
