import type {
  ColorOverrides,
  ColorTokens,
  Palette,
  PaletteId,
  ThemeMode,
} from '@/types/logo';

const WORD_DARK = '#f8fafc';
const WORD_LIGHT = '#0f172a';

export const PALETTES: Palette[] = [
  {
    id: 'indigo',
    label: 'Indigo & Cyan',
    dark: {
      primary: '#818cf8',
      accent: '#22d3ee',
      muted: '#4338ca',
      wordPrimary: WORD_DARK,
      wordAccent: '#22d3ee',
    },
    light: {
      primary: '#4f46e5',
      accent: '#0891b2',
      muted: '#c7d2fe',
      wordPrimary: WORD_LIGHT,
      wordAccent: '#0891b2',
    },
  },
  {
    id: 'emerald',
    label: 'Emerald & Teal',
    dark: {
      primary: '#34d399',
      accent: '#2dd4bf',
      muted: '#047857',
      wordPrimary: WORD_DARK,
      wordAccent: '#2dd4bf',
    },
    light: {
      primary: '#059669',
      accent: '#0d9488',
      muted: '#a7f3d0',
      wordPrimary: WORD_LIGHT,
      wordAccent: '#0d9488',
    },
  },
  {
    id: 'mono',
    label: 'Monochrome Dev',
    dark: {
      primary: '#f4f4f5',
      accent: '#a1a1aa',
      muted: '#52525b',
      wordPrimary: WORD_DARK,
      wordAccent: '#a1a1aa',
    },
    light: {
      primary: '#18181b',
      accent: '#52525b',
      muted: '#d4d4d8',
      wordPrimary: WORD_LIGHT,
      wordAccent: '#52525b',
    },
  },
  {
    id: 'amber',
    label: 'Amber & Orange',
    dark: {
      primary: '#fbbf24',
      accent: '#fb923c',
      muted: '#b45309',
      wordPrimary: WORD_DARK,
      wordAccent: '#fb923c',
    },
    light: {
      primary: '#d97706',
      accent: '#ea580c',
      muted: '#fde68a',
      wordPrimary: WORD_LIGHT,
      wordAccent: '#ea580c',
    },
  },
];

export const DEFAULT_CUSTOM = { primary: '#ec4899', accent: '#8b5cf6' };

export function getPalette(
  id: PaletteId,
  custom: { primary: string; accent: string },
): Palette {
  if (id !== 'custom') {
    return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
  }
  const build = (mode: ThemeMode): ColorTokens => ({
    primary: custom.primary,
    accent: custom.accent,
    muted: mode === 'dark' ? '#475569' : '#cbd5e1',
    wordPrimary: mode === 'dark' ? WORD_DARK : WORD_LIGHT,
    wordAccent: custom.accent,
  });
  return {
    id: 'custom',
    label: 'Custom',
    dark: build('dark'),
    light: build('light'),
  };
}

/** Gabungkan palet aktif + tema + override warna per konsep. */
export function resolveColors(
  palette: Palette,
  theme: ThemeMode,
  overrides: ColorOverrides = {},
): ColorTokens {
  const base = palette[theme];
  return {
    ...base,
    ...overrides,
    wordAccent: overrides.accent ?? base.wordAccent,
  };
}

/** Warna latar kanvas preview untuk tiap tema. */
export const BADGE_COLORS: Record<ThemeMode, string> = {
  dark: '#0f172a',
  light: '#f1f5f9',
};
