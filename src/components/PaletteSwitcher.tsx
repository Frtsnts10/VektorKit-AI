'use client';

import { useState } from 'react';
import { Button, ColorPicker } from 'velune-ui';
import { PALETTES } from '@/data/palettes';
import type { PaletteId } from '@/types/logo';

export interface PaletteProps {
  paletteId: PaletteId;
  onPalette: (id: PaletteId) => void;
  custom: { primary: string; accent: string };
  onCustom: (c: { primary: string; accent: string }) => void;
}

export function PaletteSwitcher({ paletteId, onPalette, custom, onCustom }: PaletteProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative flex items-center gap-1"
      role="group"
      aria-label="Palet warna"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => {
            onPalette(p.id);
            setOpen(false);
          }}
          title={p.label}
          aria-label={p.label}
          aria-pressed={paletteId === p.id}
          className="grid h-9 w-9 place-items-center rounded-md border-2 border-transparent aria-pressed:border-signal"
        >
          <span
            className="h-6 w-6 rounded"
            style={{ background: `linear-gradient(135deg, ${p.light.primary} 50%, ${p.light.accent} 50%)` }}
          />
        </button>
      ))}
      <Button
        size="sm"
        variant={paletteId === 'custom' ? 'primary' : 'ghost'}
        aria-expanded={open}
        onClick={() => {
          onPalette('custom');
          setOpen((o) => !o);
        }}
      >
        Kustom
      </Button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-2 w-64 space-y-4 rounded-lg border border-line bg-panel p-4 shadow-lg">
          <ColorPicker label="Primary" size="sm" value={custom.primary} onChange={(hex) => onCustom({ ...custom, primary: hex })} />
          <ColorPicker label="Accent" size="sm" value={custom.accent} onChange={(hex) => onCustom({ ...custom, accent: hex })} />
        </div>
      )}
    </div>
  );
}
