import { buildFullSvg, buildIconSvg, buildJsx } from '@/lib/svgBuilder';
import type { ColorTokens, ConceptItem, ThemeMode } from '@/types/logo';

export interface ExportBundle {
  icon: string;
  full: string;
  jsxIcon: string;
  jsxFull: string;
}

/** Hasilkan SVG bersih (tanpa CSS var) untuk disalin / diunduh. */
export function buildExports(item: ConceptItem, colors: ColorTokens, theme: ThemeMode): ExportBundle {
  const opts = { theme };
  const icon = buildIconSvg(item.concept.innerSvg, colors, item.wordmark, { ...opts, size: 64 });
  const full = buildFullSvg(item.concept.innerSvg, colors, item.wordmark, opts);
  return {
    icon,
    full,
    jsxIcon: buildJsx(icon, 'LogoIcon'),
    jsxFull: buildJsx(full, 'Logo'),
  };
}
