'use client';

import { useId, useMemo } from 'react';
import { buildFullSvg, buildIconSvg } from '@/lib/svgBuilder';
import { resolveColors } from '@/data/palettes';
import type { ColorOverrides, ColorTokens, Palette, ThemeMode, WordmarkConfig } from '@/types/logo';

interface Props {
  inner: string;
  colors: ColorTokens;
  wordmark: WordmarkConfig;
  theme: ThemeMode;
  variant: 'full' | 'icon';
  /** Tinggi (full) / sisi (icon) dalam px. */
  size?: number;
  className?: string;
}

export function LogoPreview({ inner, colors, wordmark, theme, variant, size, className }: Props) {
  const rid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const html = useMemo(() => {
    const opts = { theme, idPrefix: `p${rid}-`, previewFonts: true, size };
    return variant === 'full'
      ? buildFullSvg(inner, colors, wordmark, opts)
      : buildIconSvg(inner, colors, wordmark, opts);
  }, [inner, colors, wordmark, theme, variant, size, rid]);

  return (
    <div
      className={`logo-svg ${className ?? ''}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Uji keterbacaan 16/32/64px, di latar terang dan gelap sekaligus. */
export function SizeTest({
  inner,
  palette,
  overrides,
  wordmark,
}: {
  inner: string;
  palette: Palette;
  overrides: ColorOverrides;
  wordmark: WordmarkConfig;
}) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-line">
      {(['light', 'dark'] as const).map((mode) => (
        <div
          key={mode}
          className={`flex items-end justify-evenly gap-2 px-2 py-4 ${mode === 'dark' ? 'bg-[#141518] text-[#a3a9b4]' : 'bg-white text-[#565d69]'}`}
        >
          {[16, 32, 64].map((px) => (
            <div key={px} className="flex flex-col items-center gap-2">
              <LogoPreview
                inner={inner}
                colors={resolveColors(palette, mode, overrides)}
                wordmark={wordmark}
                theme={mode}
                variant="icon"
                size={px}
              />
              <span className="font-mono text-[11px]">{px}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
