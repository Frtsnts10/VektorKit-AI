'use client';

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

const btn =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800';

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
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:min-h-0 lg:max-h-full dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex shrink-0 items-center justify-between px-4 pt-3">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {concept.number}
          </div>
          <h3 className="text-base font-bold">{concept.title}</h3>
        </div>
        {concept.recommended && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            <Star className="h-3 w-3" /> Rekomendasi
          </span>
        )}
      </div>

      <div
        className={`dot-grid mx-4 my-2.5 flex min-h-24 shrink-0 items-center justify-center rounded-xl border border-slate-200 p-3 dark:border-slate-800 ${
          theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'
        }`}
      >
        <LogoPreview inner={concept.innerSvg} colors={colors} wordmark={wordmark} theme={theme} variant="full" size={64} />
      </div>

      <div className="shrink-0 px-4">
        <div className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
          Uji Keterbacaan Ukuran Kecil
        </div>
        <SizeStrip inner={concept.innerSvg} colors={colors} wordmark={wordmark} theme={theme} />
      </div>

      <div className="no-scrollbar max-h-48 min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 pt-3 text-sm leading-relaxed">
        <p>
          <span className="font-semibold">Filosofi. </span>
          <span className="text-slate-600 dark:text-slate-300">{concept.philosophy}</span>
        </p>
        <p>
          <span className="font-semibold">Kecocokan. </span>
          <span className="text-slate-600 dark:text-slate-300">{concept.suitability}</span>
        </p>
      </div>

      <div className="mt-auto shrink-0 space-y-1.5 p-3.5 pt-2.5">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <Pencil className="h-4 w-4" /> Edit di Studio
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className={btn} onClick={() => copy('icon')}>
            <Copy className="h-3.5 w-3.5" /> Copy Icon SVG
          </button>
          <button type="button" className={btn} onClick={() => copy('full')}>
            <Copy className="h-3.5 w-3.5" /> Copy Full SVG
          </button>
          <button type="button" className={btn} onClick={() => download('full')}>
            <Download className="h-3.5 w-3.5" /> Download .svg
          </button>
          <button type="button" className={btn} onClick={onCode}>
            <Code2 className="h-3.5 w-3.5" /> Lihat Kode
          </button>
        </div>
        <button
          type="button"
          onClick={() => download('icon')}
          className="w-full text-center text-xs text-slate-500 underline-offset-2 hover:underline dark:text-slate-400"
        >
          Unduh ikon saja (.svg)
        </button>
      </div>
    </article>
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
