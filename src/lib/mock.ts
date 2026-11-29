import { DEFAULT_CONCEPTS } from '@/data/defaultConcepts';
import { STYLES } from '@/data/styles';
import type { VisualStyle } from '@/types/logo';
import type { RawConcept } from '@/lib/aiClient';

/** Mode demo: dipakai saat API key belum dikonfigurasi. */
export function mockConcepts(brandName: string, style: VisualStyle): RawConcept[] {
  const styleLabel = STYLES.find((s) => s.id === style)?.label ?? style;
  // Putar urutan sesuai gaya agar hasil terasa berbeda antar gaya.
  const shift = Math.max(0, STYLES.findIndex((s) => s.id === style)) % 3;
  const rotated = [...DEFAULT_CONCEPTS.slice(shift), ...DEFAULT_CONCEPTS.slice(0, shift)];
  return rotated.map((c, i) => ({
    title: c.title,
    recommended: i === 0,
    philosophy: `[Mode Demo · ${styleLabel}] ${c.philosophy}`,
    suitability: c.suitability.replace(/brand/gi, `brand ${brandName}`),
    innerSvg: c.innerSvg,
  }));
}

/** Revisi sederhana berbasis kata kunci (mode demo). */
export function mockRefine(
  svg: string,
  instruction: string,
): { innerSvg: string; changeSummary: string } {
  const ins = instruction.toLowerCase();
  let out = svg;
  const notes: string[] = [];

  if (/tebal|bold|tegas/.test(ins)) {
    out = out.replace(/stroke-width="([\d.]+)"/g, (_m, w: string) => `stroke-width="${Math.min(10, Number(w) + 1.5)}"`);
    notes.push('ketebalan garis ditambah');
  }
  if (/tipis|ramping|halus/.test(ins)) {
    out = out.replace(/stroke-width="([\d.]+)"/g, (_m, w: string) => `stroke-width="${Math.max(1.5, Number(w) - 1.5)}"`);
    notes.push('ketebalan garis dikurangi');
  }
  if (/bulat|membulat|round|lembut/.test(ins)) {
    out = out
      .replace(/<rect\b(?![^>]*\brx=)/g, '<rect rx="10"')
      .replace(/\brx="([\d.]+)"/g, (_m, r: string) => `rx="${Math.min(28, Number(r) + 6)}"`)
      .replace(/stroke-linejoin="[^"]*"/g, 'stroke-linejoin="round"')
      .replace(/stroke-linecap="[^"]*"/g, 'stroke-linecap="round"');
    notes.push('sudut dibuat lebih membulat');
  }
  if (/minimal|sederhana|simpel/.test(ins)) {
    out = out.replace(/<rect\b[^>]*fill-opacity="[^"]*"[^>]*\/>/g, '').replace(/stroke-dasharray="[^"]*"/g, '');
    notes.push('elemen dekoratif dikurangi');
  }
  if (/aksen|dinamis|dinamik|energi/.test(ins)) {
    out += '<circle cx="52" cy="12" r="4" fill="{{ACCENT}}"/>';
    notes.push('aksen titik dinamis ditambahkan');
  }
  if (!notes.length) {
    out = out.replace(/stroke-width="([\d.]+)"/g, (_m, w: string) => `stroke-width="${Number(w) + 0.5}"`);
    notes.push('penyesuaian ringan diterapkan');
  }
  return {
    innerSvg: out,
    changeSummary: `[Mode Demo] ${notes.join(', ')}.`.replace(/^(\[Mode Demo\] )(.)/, (_m, a: string, b: string) => a + b.toUpperCase()),
  };
}
