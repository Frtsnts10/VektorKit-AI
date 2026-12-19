'use client';

import { useId, useMemo } from 'react';
import { buildFullSvg, buildIconSvg } from '@/lib/svgBuilder';
import type { ColorTokens, ThemeMode, WordmarkConfig } from '@/types/logo';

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

/** Strip uji keterbacaan: 16px favicon, 32px app, 64px badge. */
export function SizeStrip({
  inner,
  colors,
  wordmark,
  theme,
}: Omit<Props, 'variant' | 'size' | 'className'>) {
  const items = [
    { px: 16, label: 'Favicon 16px' },
    { px: 32, label: 'App 32px' },
    { px: 64, label: 'Badge 64px' },
  ];
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map((it) => (
        <div
          key={it.px}
          className="flex flex-col items-center gap-1.5 rounded-lg border border-slate-200 bg-white/60 px-2 py-2 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex h-16 items-center justify-center">
            <LogoPreview
              inner={inner}
              colors={colors}
              wordmark={wordmark}
              theme={theme}
              variant="icon"
              size={it.px}
            />
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">{it.label}</span>
        </div>
      ))}
    </div>
  );
}
