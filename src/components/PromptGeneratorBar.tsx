'use client';

import { Sparkles } from 'lucide-react';
import { Button, Input } from 'velune-ui';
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
        <Input
            label="Nama Brand"
            value={form.brandName}
            maxLength={LIMITS.brandName}
            placeholder="contoh: RakitStack"
            onChange={(e) => onChange({ ...form, brandName: e.target.value })}
          />
        <Input
            label="Deskripsi Singkat / Konsep"
            value={form.description}
            maxLength={LIMITS.description}
            placeholder="contoh: Platform rekomendasi tech stack untuk developer pemula"
            onChange={(e) => onChange({ ...form, description: e.target.value })}
          />
      </div>

      <div className="mt-3">
        <span className="mb-1.5 block text-sm font-medium">Gaya Visual</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Gaya visual">
          {STYLES.map((s) => (
            <Button
              key={s.id}
              type="button"
              size="sm"
              variant={form.style === s.id ? 'primary' : 'outline'}
              role="radio"
              aria-checked={form.style === s.id}
              title={s.hint}
              onClick={() => onChange({ ...form, style: s.id })}
            >
              {s.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Coba contoh:</span>
          {EXAMPLES.map((ex) => (
            <Button
              key={ex.label}
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onChange({ brandName: ex.brandName, description: ex.description, style: ex.style })}
            >
              {ex.label}
            </Button>
          ))}
        </div>
        <Button type="submit" variant="primary" disabled={!canGo} loading={loading} leftIcon={<Sparkles className="h-4 w-4" />}>
          {loading ? 'AI sedang merancang…' : 'Generate 3 Konsep dengan AI'}
        </Button>
      </div>
    </form>
  );
}
