import { BADGE_COLORS } from '@/data/palettes';
import type {
  ColorTokens,
  FontFamily,
  ThemeMode,
  WordmarkConfig,
} from '@/types/logo';

/** Ganti token {{PRIMARY}}/{{ACCENT}}/{{MUTED}} dengan warna aktif. */
export function renderThemedSvg(rawInnerSvg: string, colors: ColorTokens): string {
  return rawInnerSvg
    .replace(/\{\{PRIMARY\}\}/g, colors.primary)
    .replace(/\{\{ACCENT\}\}/g, colors.accent)
    .replace(/\{\{MUTED\}\}/g, colors.muted);
}

/** Prefix id (gradient/clipPath) agar tidak bentrok antar SVG di satu halaman. */
export function scopeIds(svg: string, prefix: string): string {
  const ids = new Set<string>();
  svg.replace(/\sid="([\w-]+)"/g, (_m, id: string) => {
    ids.add(id);
    return '';
  });
  let out = svg;
  ids.forEach((id) => {
    out = out
      .replace(new RegExp(`id="${id}"`, 'g'), `id="${prefix}${id}"`)
      .replace(new RegExp(`url\\(#${id}\\)`, 'g'), `url(#${prefix}${id})`);
  });
  return out;
}

const FONT_CSS_VAR: Record<FontFamily, string> = {
  'Plus Jakarta Sans': 'var(--font-jakarta)',
  'Space Grotesk': 'var(--font-space)',
  Inter: 'var(--font-inter)',
  'JetBrains Mono': 'var(--font-mono-brand)',
};

const CHAR_WIDTH: Record<FontFamily, number> = {
  'Plus Jakarta Sans': 0.6,
  'Space Grotesk': 0.58,
  Inter: 0.58,
  'JetBrains Mono': 0.6,
};

export interface BuildOptions {
  theme: ThemeMode;
  /** Prefix id unik (hindari bentrok di halaman). */
  idPrefix?: string;
  /** Pakai CSS variable next/font (hanya untuk preview di halaman). */
  previewFonts?: boolean;
  /** Ukuran tampil (px) — mengisi atribut width/height. */
  size?: number;
}

function iconBody(
  inner: string,
  colors: ColorTokens,
  wm: Pick<WordmarkConfig, 'iconScale' | 'badgeBg'>,
  theme: ThemeMode,
  idPrefix: string,
): string {
  const themed = scopeIds(renderThemedSvg(inner, colors), idPrefix);
  const s = Math.min(1, Math.max(0.4, wm.iconScale));
  const t = (32 - 32 * s).toFixed(2);
  const scaled = `<g transform="translate(${t} ${t}) scale(${s})">${themed}</g>`;
  const bg = BADGE_COLORS[theme];
  if (wm.badgeBg === 'rounded') {
    return `<rect width="64" height="64" rx="16" fill="${bg}"/>${scaled}`;
  }
  if (wm.badgeBg === 'circle') {
    return `<circle cx="32" cy="32" r="32" fill="${bg}"/>${scaled}`;
  }
  return scaled;
}

/** SVG ikon saja (64×64). */
export function buildIconSvg(
  inner: string,
  colors: ColorTokens,
  wm: Pick<WordmarkConfig, 'iconScale' | 'badgeBg'>,
  opts: BuildOptions,
): string {
  const size = opts.size ? ` width="${opts.size}" height="${opts.size}"` : '';
  const body = iconBody(inner, colors, wm, opts.theme, opts.idPrefix ?? '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${size} fill="none">${body}</svg>`;
}

function escapeText(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** SVG full lockup: ikon + wordmark dua warna. */
export function buildFullSvg(
  inner: string,
  colors: ColorTokens,
  wm: WordmarkConfig,
  opts: BuildOptions,
): string {
  const fontSize = 30;
  const gap = 14;
  const name = wm.brandName || ' ';
  const textW =
    name.length * fontSize * (CHAR_WIDTH[wm.fontFamily] + wm.letterSpacing);
  const width = Math.ceil(64 + gap + textW + 6);
  const split = Math.min(Math.max(0, wm.splitIndex), name.length);
  const a = escapeText(name.slice(0, split));
  const b = escapeText(name.slice(split));
  const family = opts.previewFonts
    ? `font-family:${FONT_CSS_VAR[wm.fontFamily]},'${wm.fontFamily}',sans-serif`
    : '';
  const fontAttrs = opts.previewFonts
    ? `style="${family}"`
    : `font-family="'${wm.fontFamily}', sans-serif"`;
  const body = iconBody(inner, colors, wm, opts.theme, opts.idPrefix ?? '');
  const size = opts.size
    ? ` width="${Math.round((opts.size * width) / 64)}" height="${opts.size}"`
    : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 64"${size} fill="none">` +
    body +
    `<text x="${64 + gap}" y="43" ${fontAttrs} font-size="${fontSize}" font-weight="${wm.fontWeight}" letter-spacing="${wm.letterSpacing}em">` +
    `<tspan fill="${colors.wordPrimary}">${a}</tspan><tspan fill="${colors.wordAccent}">${b}</tspan>` +
    `</text></svg>`
  );
}

function toCamel(attr: string): string {
  return attr.replace(/[-:]([a-z])/g, (_m, c: string) => c.toUpperCase());
}

/** Konversi SVG string menjadi komponen React (JSX/TSX). */
export function buildJsx(svg: string, componentName = 'Logo'): string {
  let body = svg
    .replace(/<svg\b([^>]*)>/, (_m, attrs: string) => `<svg${attrs} {...props}>`)
    .replace(/\s([a-zA-Z][\w:-]*)=/g, (_m, a: string) => ` ${toCamel(a)}=`)
    .replace(/\sxmlns=/, ' xmlns=')
    // style="font-family:..." → objek
    .replace(/style="([^"]*)"/g, (_m, css: string) => {
      const obj = css
        .split(';')
        .filter(Boolean)
        .map((d) => {
          const i = d.indexOf(':');
          return `${toCamel(d.slice(0, i).trim())}: ${JSON.stringify(d.slice(i + 1).trim())}`;
        })
        .join(', ');
      return `style={{ ${obj} }}`;
    });
  body = body.replace(/></g, '>\n  <');
  return `import type { SVGProps } from "react";\n\nexport function ${componentName}(props: SVGProps<SVGSVGElement>) {\n  return (\n    ${body.replace(/\n/g, '\n    ')}\n  );\n}\n`;
}

/** Tebakan posisi pemisah warna: batas camelCase, atau di tengah. */
export function guessSplit(name: string): number {
  const m = name.slice(1).search(/[A-Z]/);
  if (m !== -1) return m + 1;
  return Math.ceil(name.length / 2);
}

export function defaultWordmark(brandName: string): WordmarkConfig {
  return {
    brandName,
    splitIndex: guessSplit(brandName),
    fontFamily: 'Plus Jakarta Sans',
    fontWeight: 800,
    letterSpacing: -0.035,
    iconScale: 1,
    badgeBg: 'none',
  };
}
