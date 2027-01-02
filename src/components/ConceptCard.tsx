'use client';

import { Badge, Button, Card } from 'velune-ui';
import { Code2, Copy, Download, Pencil, Star } from 'lucide-react';
import { LogoPreview, SizeStrip } from '@/components/LogoPreview';
import { buildExports } from '@/lib/exports';
import { copyText, downloadSvg, slugify } from '@/lib/downloadSvg';
import type { ColorTokens, ConceptItem, ThemeMode } from '@/types/logo';

interface Props {
  item: ConceptItem;
  colors: ColorTokens;
  theme: ThemeMode;
  onEdit: () => void;
  onCode: () => void;
  notify: (message: string, kind?: 'success' | 'error') => void;
}

export function ConceptCard({ item, colors, theme, onEdit, onCode, notify }: Props) {
  const { concept, wordmark } = item;
  const slug = slugify(wordmark.brandName);

  const copy = async (kind: 'icon' | 'full') => {
    const ex = buildExports(item, colors, theme);
    const ok = await copyText(kind === 'icon' ? ex.icon : ex.full);
    notify(ok ? `${kind === 'icon' ? 'Icon' : 'Full'} SVG disalin ke clipboard` : 'Gagal menyalin', ok ? 'success' : 'error');
  };
  const download = (kind: 'icon' | 'full') => {
    const ex = buildExports(item, colors, theme);
    downloadSvg(kind === 'icon' ? `${slug}-icon` : `${slug}-logo`, kind === 'icon' ? ex.icon : ex.full);
    notify('File .svg diunduh');
  };

  return (
    <Card variant="glass" className="flex flex-col overflow-hidden !p-0">
      <div className="flex items-center justify-between px-4 pt-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {concept.number}
          </div>
          <h3 className="text-base font-bold">{concept.title}</h3>
        </div>
        {concept.recommended && (
          <Badge tone="warning"><Star className="mr-1 inline h-3 w-3" />Rekomendasi</Badge>
        )}
      </div>

      <div
        className={`dot-grid m-4 flex min-h-40 items-center justify-center rounded-xl border border-slate-200 p-6 dark:border-slate-800 ${
          theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'
        }`}
      >
        <LogoPreview inner={concept.innerSvg} colors={colors} wordmark={wordmark} theme={theme} variant="full" size={64} />
      </div>

      <div className="px-4">
        <div className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
          Uji Keterbacaan Ukuran Kecil
        </div>
        <SizeStrip inner={concept.innerSvg} colors={colors} wordmark={wordmark} theme={theme} />
      </div>

      <div className="space-y-2 px-4 pt-4 text-sm">
        <p>
          <span className="font-semibold">Filosofi. </span>
          <span className="text-slate-600 dark:text-slate-300">{concept.philosophy}</span>
        </p>
        <p>
          <span className="font-semibold">Kecocokan. </span>
          <span className="text-slate-600 dark:text-slate-300">{concept.suitability}</span>
        </p>
      </div>

      <div className="mt-auto space-y-2 p-4">
        <Button variant="primary" fullWidth onClick={onEdit} leftIcon={<Pencil className="h-4 w-4" />}>
          Edit di Studio
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={() => copy('icon')} leftIcon={<Copy className="h-3.5 w-3.5" />}>Copy Icon SVG</Button>
          <Button variant="outline" size="sm" onClick={() => copy('full')} leftIcon={<Copy className="h-3.5 w-3.5" />}>Copy Full SVG</Button>
          <Button variant="outline" size="sm" onClick={() => download('full')} leftIcon={<Download className="h-3.5 w-3.5" />}>Download .svg</Button>
          <Button variant="outline" size="sm" onClick={onCode} leftIcon={<Code2 className="h-3.5 w-3.5" />}>Lihat Kode</Button>
        </div>
        <Button variant="ghost" size="sm" fullWidth onClick={() => download('icon')}>
          Unduh ikon saja (.svg)
        </Button>
      </div>
    </Card>
  );
}

export function ConceptSkeleton() {
  return (
    <div className="skeleton rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50" aria-hidden="true">
      <div className="h-3 w-16 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-5 w-32 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-40 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="h-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}
