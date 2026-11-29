'use client';

import { useMemo, useState } from 'react';
import { Copy, Download } from 'lucide-react';
import { Modal } from '@/components/Modal';
import { buildExports } from '@/lib/exports';
import { copyText, downloadSvg, slugify } from '@/lib/downloadSvg';
import type { ColorTokens, ConceptItem, ThemeMode } from '@/types/logo';

type Tab = 'icon' | 'full' | 'jsx';

interface Props {
  item: ConceptItem;
  colors: ColorTokens;
  theme: ThemeMode;
  onClose: () => void;
  notify: (message: string, kind?: 'success' | 'error') => void;
}

export function CodeViewerModal({ item, colors, theme, onClose, notify }: Props) {
  const [tab, setTab] = useState<Tab>('icon');
  const ex = useMemo(() => buildExports(item, colors, theme), [item, colors, theme]);
  const code = tab === 'icon' ? ex.icon : tab === 'full' ? ex.full : ex.jsxFull;
  const slug = slugify(item.wordmark.brandName);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'icon', label: 'Icon SVG' },
    { id: 'full', label: 'Full SVG' },
    { id: 'jsx', label: 'React JSX' },
  ];

  return (
    <Modal title={`Kode — ${item.concept.title}`} onClose={onClose}>
      <div className="p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                  tab === t.id ? 'bg-white shadow dark:bg-slate-700' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={async () => notify((await copyText(code)) ? 'Kode disalin' : 'Gagal menyalin', 'success')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              <Copy className="h-3.5 w-3.5" /> Salin
            </button>
            {tab !== 'jsx' && (
              <button
                type="button"
                onClick={() => {
                  downloadSvg(tab === 'icon' ? `${slug}-icon` : `${slug}-logo`, code);
                  notify('File .svg diunduh');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
              >
                <Download className="h-3.5 w-3.5" /> .svg
              </button>
            )}
          </div>
        </div>
        <pre className="max-h-[55vh] overflow-auto rounded-lg bg-slate-950 p-4 font-[family-name:var(--font-mono-brand)] text-xs leading-relaxed text-slate-200">
          <code>{code}</code>
        </pre>
        {tab !== 'jsx' && (
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Wordmark memakai font {item.wordmark.fontFamily}. Pasang font tersebut (atau ubah ke path) bila SVG dipakai di luar browser.
          </p>
        )}
      </div>
    </Modal>
  );
}
