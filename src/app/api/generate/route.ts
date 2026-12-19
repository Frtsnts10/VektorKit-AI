import { NextResponse } from 'next/server';
import { rateLimited } from '@/lib/rateLimit';
import { formatAiError, generateConcepts, getProvider } from '@/lib/aiClient';
import { mockConcepts } from '@/lib/mock';
import { cleanInnerSvg } from '@/lib/sanitizeSvg';
import { LIMITS, STYLE_IDS } from '@/data/styles';
import type { LogoConcept, VisualStyle } from '@/types/logo';
import type { RawConcept } from '@/lib/aiClient';

export const maxDuration = 60;

export async function POST(req: Request) {
  if (rateLimited(req))
    return NextResponse.json({ error: 'Terlalu banyak permintaan. Coba lagi sebentar.' }, { status: 429 });
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Body permintaan bukan JSON yang valid.' }, { status: 400 });
  }
  const b = (body ?? {}) as Record<string, unknown>;
  const brandName = typeof b.brandName === 'string' ? b.brandName.trim() : '';
  const description = typeof b.description === 'string' ? b.description.trim() : '';
  const style = b.style as VisualStyle;

  if (!brandName) return NextResponse.json({ error: 'Nama brand wajib diisi.' }, { status: 400 });
  if (brandName.length > LIMITS.brandName)
    return NextResponse.json({ error: `Nama brand maksimal ${LIMITS.brandName} karakter.` }, { status: 400 });
  if (!description) return NextResponse.json({ error: 'Deskripsi wajib diisi.' }, { status: 400 });
  if (description.length > LIMITS.description)
    return NextResponse.json({ error: `Deskripsi maksimal ${LIMITS.description} karakter.` }, { status: 400 });
  if (!STYLE_IDS.includes(style))
    return NextResponse.json({ error: 'Gaya visual tidak dikenal.' }, { status: 400 });

  const mock = getProvider() === null;
  let raw: RawConcept[];
  try {
    raw = mock
      ? mockConcepts(brandName, style)
      : await generateConcepts({ brandName, description, style });
  } catch (e) {
    console.error('[generate]', e);
    const { message, status } = formatAiError(e);
    return NextResponse.json({ error: message }, { status });
  }

  const valid = raw
    .map((c) => ({ ...c, innerSvg: cleanInnerSvg(c.innerSvg) }))
    .filter((c) => c.innerSvg && c.title)
    .slice(0, 3);

  if (valid.length < 3) {
    return NextResponse.json(
      { error: 'AI menghasilkan SVG yang tidak valid. Silakan coba generate lagi.' },
      { status: 502 },
    );
  }

  // Pastikan tepat satu rekomendasi.
  let rec = valid.findIndex((c) => c.recommended);
  if (rec === -1) rec = 0;
  const stamp = Date.now().toString(36);
  const concepts: LogoConcept[] = valid.map((c, i) => ({
    id: `c-${stamp}-${i + 1}`,
    number: `Konsep 0${i + 1}`,
    title: c.title,
    recommended: i === rec,
    philosophy: c.philosophy,
    suitability: c.suitability,
    innerSvg: c.innerSvg,
    history: [],
  }));

  return NextResponse.json({ concepts, mock });
}
