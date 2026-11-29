/**
 * Sanitizer SVG berbasis allowlist (tanpa DOM, jalan di server & klien).
 * Input: "inner SVG" (elemen di dalam <svg viewBox="0 0 64 64">).
 * Hanya tag & atribut yang aman yang dipertahankan; semua yang lain dibuang
 * (<script>, <foreignObject>, on*, href, style, javascript:, dsb).
 */

const ALLOWED_TAGS = new Set([
  'g',
  'path',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'defs',
  'lineargradient',
  'radialgradient',
  'stop',
  'clippath',
  'mask',
]);

// Nama tag dengan huruf kapital yang benar saat di-render ulang.
const TAG_CASE: Record<string, string> = {
  lineargradient: 'linearGradient',
  radialgradient: 'radialGradient',
  clippath: 'clipPath',
};

const ALLOWED_ATTRS = new Set([
  'd',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'width',
  'height',
  'points',
  'transform',
  'fill',
  'fill-opacity',
  'fill-rule',
  'clip-rule',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'opacity',
  'id',
  'offset',
  'stop-color',
  'stop-opacity',
  'gradientunits',
  'gradienttransform',
  'clip-path',
  'mask',
  'maskunits',
]);

const ATTR_CASE: Record<string, string> = {
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  maskunits: 'maskUnits',
};

const TAG_RE = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
const ATTR_RE = /([a-zA-Z][a-zA-Z0-9:_-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

const HEX_RE = /#[0-9a-fA-F]{3,8}\b/g;

export const MAX_SVG_LENGTH = 8000;

function safeValue(name: string, value: string): string | null {
  const v = value.trim();
  if (/[<>]/.test(v)) return null;
  if (/javascript:|data:|vbscript:|expression\s*\(/i.test(v)) return null;
  // url() hanya boleh merujuk ke id internal.
  const urls = v.match(/url\(([^)]*)\)/gi);
  if (urls) {
    for (const u of urls) {
      if (!/^url\(\s*['"]?#[\w-]+['"]?\s*\)$/i.test(u)) return null;
    }
  }
  if (name === 'id' && !/^[\w-]+$/.test(v)) return null;
  return v;
}

function escapeAttr(v: string): string {
  return v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

export function sanitizeSvg(input: string): string {
  if (typeof input !== 'string') return '';
  let src = input.slice(0, MAX_SVG_LENGTH * 2);

  // Buang komentar, CDATA, DOCTYPE, PI.
  src = src
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '')
    .replace(/<![^>]*>/g, '')
    .replace(/<\?[\s\S]*?\?>/g, '');

  // Buang seluruh blok berbahaya beserta isinya.
  src = src.replace(
    /<(script|foreignobject|style|iframe|object|embed|animate|set|use|image|a|text)\b[\s\S]*?<\/\1\s*>/gi,
    '',
  );

  // Jika pembungkus <svg> ikut terkirim, ambil isinya saja.
  src = src.replace(/<\/?svg\b[^>]*>/gi, '');

  const out: string[] = [];
  const stack: string[] = [];

  src.replace(TAG_RE, (_m, slash: string, rawName: string, rest: string) => {
    const name = rawName.toLowerCase();
    if (!ALLOWED_TAGS.has(name)) return '';
    const display = TAG_CASE[name] ?? name;

    if (slash) {
      const idx = stack.lastIndexOf(name);
      if (idx === -1) return '';
      while (stack.length > idx) {
        const t = stack.pop() as string;
        out.push(`</${TAG_CASE[t] ?? t}>`);
      }
      return '';
    }

    const selfClosing = /\/\s*$/.test(rest);
    const attrs: string[] = [];
    const seen = new Set<string>();
    rest.replace(ATTR_RE, (_a, n: string, dq?: string, sq?: string) => {
      const attr = n.toLowerCase();
      if (attr.startsWith('on')) return '';
      if (!ALLOWED_ATTRS.has(attr) || seen.has(attr)) return '';
      const val = safeValue(attr, dq ?? sq ?? '');
      if (val === null) return '';
      seen.add(attr);
      attrs.push(`${ATTR_CASE[attr] ?? attr}="${escapeAttr(val)}"`);
      return '';
    });

    const open = `<${display}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
    if (selfClosing) {
      out.push(`${open}/>`);
    } else {
      out.push(`${open}>`);
      stack.push(name);
    }
    return '';
  });

  while (stack.length) {
    const t = stack.pop() as string;
    out.push(`</${TAG_CASE[t] ?? t}>`);
  }

  const result = out.join('');
  return result.length > MAX_SVG_LENGTH ? '' : result;
}

/**
 * AI dilarang memakai hex permanen. Jika tetap ada, petakan hex unik
 * (urutan kemunculan) ke {{PRIMARY}}, {{ACCENT}}, {{MUTED}}.
 */
export function enforceTokens(svg: string): string {
  const map = new Map<string, string>();
  const tokens = ['{{PRIMARY}}', '{{ACCENT}}', '{{MUTED}}'];
  return svg.replace(HEX_RE, (hex) => {
    const key = hex.toLowerCase();
    if (!map.has(key)) map.set(key, tokens[Math.min(map.size, tokens.length - 1)]);
    return map.get(key) as string;
  });
}

export function hasVisibleShape(svg: string): boolean {
  return /<(path|rect|circle|ellipse|line|polyline|polygon)\b/.test(svg);
}

/** Sanitasi + token enforcement + validasi minimal. Kembalikan '' jika tidak layak. */
export function cleanInnerSvg(input: string): string {
  const s = enforceTokens(sanitizeSvg(input));
  return hasVisibleShape(s) ? s : '';
}
