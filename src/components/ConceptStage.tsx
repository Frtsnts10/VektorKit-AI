'use client';

import { useState } from 'react';
import { Button, Tabs } from 'velune-ui';
import { Code2, Copy, Download, Pencil } from 'lucide-react';
import { LogoPreview, SizeTest } from '@/components/LogoPreview';
import { PaletteSwitcher, type PaletteProps } from '@/components/PaletteSwitcher';
import { resolveColors } from '@/data/palettes';
import { buildExports } from '@/lib/exports';
import { copyText, downloadSvg, slugify } from '@/lib/downloadSvg';
import type { ConceptItem, Palette, ThemeMode } from '@/types/logo';

interface Props extends PaletteProps {
  items: ConceptItem[];
  selected: ConceptItem;
  onSelect: (id: string) => void;
  palette: Palette;
  theme: ThemeMode;
  onEdit: () => void;
  onCode: () => void;
  notify: (message: string, kind?: 'success' | 'error') => void;
}

const HANDLES = ['-left-1 -top-1', '-right-1 -top-1', '-bottom-1 -left-1', '-bottom-1 -right-1'];

export function ConceptStage({ items, selected, onSelect, palette, theme, onEdit, onCode, notify, ...paletteProps }: Props) {
  // Varian yang tampil di kanvas adalah varian yang disalin dan diunduh.
  const [variant, setVariant] = useState<'full' | 'icon'>('full');
  const { concept, wordmark } = selected;
  const colors = resolveColors(palette, theme, selected.overrides);
  const name = variant === 'icon' ? 'Ikon' : 'Logo lengkap';

  const copy = async () => {
    const ok = await copyText(buildExports(selected, colors, theme)[variant]);
    notify(ok ? `SVG ${name.toLowerCase()} disalin` : 'Gagal menyalin', ok ? 'success' : 'error');
  };
  const download = () => {
    const slug = slugify(wordmark.brandName);
    downloadSvg(variant === 'icon' ? `${slug}-icon` : `${slug}-logo`, buildExports(selected, colors, theme)[variant]);
    notify(`SVG ${name.toLowerCase()} diunduh`);
  };

  return (
    <div className="space-y-6">
      <fieldset className="grid grid-cols-3 gap-2 sm:gap-3">
        <legend className="sr-only">Pilih konsep</legend>
        {items.map((it) => (
          <label
            key={it.concept.id}
            className="flex cursor-pointer flex-col gap-2 rounded-lg border-2 border-line bg-panel p-3 has-checked:border-signal has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-signal sm:flex-row sm:items-center sm:gap-3"
          >
            <input
              type="radio"
              name="concept"
              className="sr-only"
              checked={it === selected}
              onChange={() => onSelect(it.concept.id)}
            />
            <LogoPreview
              className="shrink-0"
              inner={it.concept.innerSvg}
              colors={resolveColors(palette, theme, it.overrides)}
              wordmark={it.wordmark}
              theme={theme}
              variant="icon"
              size={40}
            />
            <span className="min-w-0 text-sm leading-snug">
              <span className="block font-semibold break-words">{it.concept.title}</span>
              {it.concept.recommended && <span className="block text-xs text-ink-2">Rekomendasi</span>}
            </span>
          </label>
        ))}
      </fieldset>

      <section aria-label={`Kanvas ${concept.title}`} className="rounded-lg border border-line bg-panel">
        <div className="flex flex-wrap items-center justify-between gap-2 p-3">
          <div className="w-60">
            <Tabs
              label="Varian logo"
              size="sm"
              items={[
                { value: 'full', label: 'Logo lengkap' },
                { value: 'icon', label: 'Ikon' },
              ]}
              value={variant}
              onChange={(v) => setVariant(v as 'full' | 'icon')}
            />
          </div>
          <PaletteSwitcher {...paletteProps} />
        </div>

        <div className="dot-grid flex min-h-60 items-center justify-center border-y border-line bg-canvas p-8 sm:min-h-[380px]">
          <div className="relative border border-signal p-3 sm:p-5">
            {HANDLES.map((pos) => (
              <span key={pos} aria-hidden="true" className={`absolute h-2 w-2 border border-signal bg-panel ${pos}`} />
            ))}
            <LogoPreview
              inner={concept.innerSvg}
              colors={colors}
              wordmark={wordmark}
              theme={theme}
              variant={variant}
              size={variant === 'icon' ? 160 : 112}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 p-3 sm:flex">
          <Button variant="primary" className="col-span-3 sm:mr-auto" onClick={onEdit} leftIcon={<Pencil className="h-4 w-4" />}>
            Edit di Studio
          </Button>
          <Button variant="outline" onClick={copy} leftIcon={<Copy className="h-4 w-4" />}>Salin</Button>
          <Button variant="outline" onClick={download} leftIcon={<Download className="h-4 w-4" />}>Unduh</Button>
          <Button variant="outline" onClick={onCode} leftIcon={<Code2 className="h-4 w-4" />}>Kode</Button>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-2 xl:gap-8">
        <section>
          <h2 className="mb-2 text-sm font-semibold">Uji ukuran kecil</h2>
          <SizeTest inner={concept.innerSvg} palette={palette} overrides={selected.overrides} wordmark={wordmark} />
        </section>
        <section className="space-y-3 text-sm leading-relaxed">
          <div>
            <h2 className="font-semibold">Filosofi</h2>
            <p className="max-w-[65ch] text-ink-2">{concept.philosophy}</p>
          </div>
          <div>
            <h2 className="font-semibold">Cocok untuk</h2>
            <p className="max-w-[65ch] text-ink-2">{concept.suitability}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export function StageSkeleton() {
  return (
    <div className="skeleton space-y-6" aria-hidden="true">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[70px] rounded-lg border-2 border-line bg-panel" />
        ))}
      </div>
      <div className="h-[420px] rounded-lg border border-line bg-panel sm:h-[510px]" />
    </div>
  );
}
