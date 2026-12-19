import { NextResponse } from 'next/server';
import { rateLimited } from '@/lib/rateLimit';
import { formatAiError, getProvider, refineSvg } from '@/lib/aiClient';
import { mockRefine } from '@/lib/mock';
import { cleanInnerSvg, sanitizeSvg } from '@/lib/sanitizeSvg';
import { LIMITS } from '@/data/styles';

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
  const brandName = typeof b.brandName === 'string' ? b.brandName.trim().slice(0, LIMITS.brandName) : '';
  const instruction = typeof b.instruction === 'string' ? b.instruction.trim() : '';
  const currentInnerSvg = typeof b.currentInnerSvg === 'string' ? b.currentInnerSvg : '';

  if (!instruction) return NextResponse.json({ error: 'Instruksi revisi wajib diisi.' }, { status: 400 });
  if (instruction.length > LIMITS.instruction)
    return NextResponse.json({ error: `Instruksi maksimal ${LIMITS.instruction} karakter.` }, { status: 400 });
  if (!currentInnerSvg || currentInnerSvg.length > LIMITS.svg)
    return NextResponse.json({ error: 'SVG saat ini kosong atau terlalu besar.' }, { status: 400 });

  // Sanitasi input juga, agar konten berbahaya tidak diteruskan ke model.
  const safeCurrent = sanitizeSvg(currentInnerSvg);
  if (!safeCurrent) return NextResponse.json({ error: 'SVG saat ini tidak valid.' }, { status: 400 });

  const mock = getProvider() === null;
  let result: { innerSvg: string; changeSummary: string };
  try {
    result = mock
      ? mockRefine(safeCurrent, instruction)
      : await refineSvg({ brandName, currentInnerSvg: safeCurrent, instruction });
  } catch (e) {
    console.error('[refine]', e);
    const { message, status } = formatAiError(e);
    return NextResponse.json({ error: message }, { status });
  }

  const innerSvg = cleanInnerSvg(result.innerSvg);
  if (!innerSvg) {
    return NextResponse.json(
      { error: 'AI menghasilkan SVG yang tidak valid. Coba ubah instruksinya.' },
      { status: 502 },
    );
  }
  return NextResponse.json({
    innerSvg,
    changeSummary: result.changeSummary || 'Revisi diterapkan.',
    mock,
  });
}
