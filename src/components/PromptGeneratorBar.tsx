'use client';

import { Sparkles } from 'lucide-react';
import { Button, Input, Textarea } from 'velune-ui';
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
      className="space-y-4"
    >
      <Input
        label="Nama brand"
        value={form.brandName}
        maxLength={LIMITS.brandName}
        placeholder="contoh: RakitStack"
        onChange={(e) => onChange({ ...form, brandName: e.target.value })}
      />
      <Textarea
        label="Deskripsi singkat"
        rows={3}
        value={form.description}
        maxLength={LIMITS.description}
        placeholder="contoh: Platform rekomendasi tech stack untuk developer pemula"
        onChange={(e) => onChange({ ...form, description: e.target.value })}
      />

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Gaya visual</legend>
        <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
          {STYLES.map((s) => (
            <label
              key={s.id}
              className="flex cursor-pointer items-start gap-3 px-3 py-2.5 has-checked:bg-signal/10 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-signal"
            >
              <input
                type="radio"
                name="style"
                className="mt-0.5 h-4 w-4 shrink-0 accent-signal"
                checked={form.style === s.id}
                onChange={() => onChange({ ...form, style: s.id })}
              />
              <span className="text-sm leading-snug">
                <span className="block font-medium">{s.label}</span>
                <span className="block text-xs text-ink-2">{s.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Button type="submit" variant="primary" fullWidth disabled={!canGo} loading={loading} leftIcon={<Sparkles className="h-4 w-4" />}>
        {loading ? 'AI sedang merancang…' : 'Buat 3 konsep'}
      </Button>

      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-2">
        <span className="w-full">Atau mulai dari contoh:</span>
        {EXAMPLES.map((ex) => (
          <Button
            key={ex.label}
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onChange({ brandName: ex.brandName, description: ex.description, style: ex.style })}
          >
            {ex.label}
          </Button>
        ))}
      </div>
    </form>
  );
}
