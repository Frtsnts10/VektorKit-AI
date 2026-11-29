export type ThemeMode = 'dark' | 'light';
export type PaletteId = 'indigo' | 'emerald' | 'mono' | 'amber' | 'custom';

export type VisualStyle =
  | 'minimalist-geometric'
  | 'tech-monogram'
  | 'modular-isometric'
  | 'code-developer'
  | 'abstract-emblem';

export interface ColorTokens {
  primary: string;
  accent: string;
  muted: string;
  wordPrimary: string;
  wordAccent: string;
}

export interface LogoConcept {
  id: string;
  number: string; // "Konsep 01", "Konsep 02", "Konsep 03"
  title: string; // Judul konsep singkat (misal: "Modular Stack")
  recommended: boolean;
  philosophy: string; // Penjelasan singkat filosofi (Bahasa Indonesia)
  suitability: string; // Kecocokan penggunaan (Bahasa Indonesia)
  innerSvg: string; // Elemen SVG dalam viewBox 0 0 64 64 memakai token {{PRIMARY}}, dll.
  history: string[]; // Stack innerSvg sebelumnya untuk fitur Undo saat AI Refine / Edit
}

export type FontFamily =
  | 'Plus Jakarta Sans'
  | 'Space Grotesk'
  | 'Inter'
  | 'JetBrains Mono';

export type BadgeBg = 'none' | 'rounded' | 'circle';

export interface WordmarkConfig {
  brandName: string; // Misal: "RakitStack"
  splitIndex: number; // Posisi pemisah warna wordmark (misal: 5 -> "Rakit" | "Stack")
  fontFamily: FontFamily;
  fontWeight: 700 | 800;
  letterSpacing: number; // dalam em, misal -0.035
  iconScale: number; // 0.65 sampai 1.0
  badgeBg: BadgeBg; // Opsional latar kotak/lingkaran untuk App Icon
}

export type ColorOverrides = Partial<
  Pick<ColorTokens, 'primary' | 'accent' | 'muted'>
>;

/** Konsep + seluruh state edit Studio (di luar skema inti LogoConcept). */
export interface ConceptItem {
  concept: LogoConcept;
  wordmark: WordmarkConfig;
  overrides: ColorOverrides;
  originalSvg: string; // untuk "Reset ke Versi Awal"
}

export interface Palette {
  id: PaletteId;
  label: string;
  dark: ColorTokens;
  light: ColorTokens;
}
