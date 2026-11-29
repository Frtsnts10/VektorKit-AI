'use client';

import { useMemo, useState } from 'react';
import { Check, Loader2, RotateCcw, Sparkles, Undo2 } from 'lucide-react';
import { Modal } from '@/components/Modal';
import { LogoPreview, SizeStrip } from '@/components/LogoPreview';
import { resolveColors } from '@/data/palettes';
import { LIMITS, REFINE_CHIPS } from '@/data/styles';
import { cleanInnerSvg } from '@/lib/sanitizeSvg';
import type { BadgeBg, ConceptItem, FontFamily, Palette, ThemeMode, WordmarkConfig } from '@/types/logo';

type Tab = 'visual' | 'refine' | 'raw';

interface Props {
  item: ConceptItem;
  palette: Palette;
  theme: ThemeMode;
  onChange: (item: ConceptItem) => void;
  onClose: () => void;
  notify: (message: string, kind?: 'success' | 'error') => void;
}

const FONTS: FontFamily[] = ['Plus Jakarta Sans', 'Space Grotesk', 'Inter', 'JetBrains Mono'];
const BADGES: { id: BadgeBg; label: string }[] = [
  { id: 'none', label: 'Transparan' },
  { id: 'rounded', label: 'Kotak Membulat' },
  { id: 'circle', label: 'Lingkaran' },
];

const field =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-950';
const label = 'mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300';

export function StudioEditorModal({ item, palette, theme, onChange, onClose, notify }: Props) {
  const [tab, setTab] = useState<Tab>('visual');
  const [instruction, setInstruction] = useState('');
  const [refining, setRefining] = useState(false);
  const [lastSummary, setLastSummary] = useState('');
  const [rawDraft, setRawDraft] = useState<string | null>(null);

  const { concept, wordmark } = item;
  const colors = resolveColors(palette, theme, item.overrides);

  const draftClean = useMemo(() => (rawDraft === null ? null : cleanInnerSvg(rawDraft)), [rawDraft]);
  const previewInner = tab === 'raw' && draftClean ? draftClean : concept.innerSvg;

  const setWordmark = (patch: Partial<WordmarkConfig>) =>
    onChange({ ...item, wordmark: { ...wordmark, ...patch } });

  const commitSvg = (innerSvg: string) =>
    onChange({
      ...item,
      concept: {
        ...concept,
        innerSvg,
        history: [...concept.history, concept.innerSvg].slice(-20),
      },
    });

  const undo = () => {
    const prev = concept.history[concept.history.length - 1];
    if (prev === undefined) return;
    onChange({ ...item, concept: { ...concept, innerSvg: prev, history: concept.history.slice(0, -1) } });
    setRawDraft(null);
    setLastSummary('');
    notify('Kembali ke versi sebelumnya');
  };

  const refine = async (text: string) => {
    const ins = text.trim();
    if (!ins || refining) return;
    setRefining(true);
    try {
      const res = await fetch('/api/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brandName: wordmark.brandName, currentInnerSvg: concept.innerSvg, instruction: ins }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Revisi gagal.');
      const clean = cleanInnerSvg(data.innerSvg);
      if (!clean) throw new Error('Hasil revisi tidak valid.');
      commitSvg(clean);
      setLastSummary(data.changeSummary || 'Revisi diterapkan.');
      setInstruction('');
      notify('Revisi diterapkan');
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Revisi gagal.', 'error');
    } finally {
      setRefining(false);
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'visual', label: 'Visual & Tipografi' },
    { id: 'refine', label: 'AI Refine' },
    { id: 'raw', label: 'Kode SVG' },
  ];

  const swatch = (key: 'primary' | 'accent' | 'muted', text: string) => (
    <label className="flex flex-col items-center gap-1 text-xs">
      <input
        type="color"
        value={colors[key]}
        onChange={(e) => onChange({ ...item, overrides: { ...item.overrides, [key]: e.target.value } })}
        className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-transparent p-0.5 dark:border-slate-700"
        aria-label={`Warna ${text}`}
      />
      {text}
    </label>
  );

  return (
    <Modal title={`Studio — ${concept.title}`} onClose={onClose} wide>
      <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
        {/* Kiri: preview */}
        <div className="space-y-4 border-b border-slate-200 p-4 lg:border-b-0 lg:border-r dark:border-slate-800">
          <div
            className={`dot-grid flex min-h-56 items-center justify-center rounded-xl border border-slate-200 p-8 dark:border-slate-800 ${
              theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'
            }`}
          >
            <LogoPreview inner={previewInner} colors={colors} wordmark={wordmark} theme={theme} variant="full" size={96} />
          </div>
          <SizeStrip inner={previewInner} colors={colors} wordmark={wordmark} theme={theme} />
          {tab === 'raw' && rawDraft !== null && (
            <p className="text-xs text-amber-600 dark:text-amber-400">Pratinjau draf kode — belum diterapkan.</p>
          )}
        </div>

        {/* Kanan: editor */}
        <div className="flex min-h-0 flex-col">
          <div className="flex gap-1 border-b border-slate-200 p-2 dark:border-slate-800" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition ${
                  tab === t.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="space-y-4 p-4">
            {tab === 'visual' && (
              <>
                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-bold">Warna</h3>
                    <button
                      type="button"
                      onClick={() => onChange({ ...item, overrides: {} })}
                      className="text-xs text-slate-500 underline-offset-2 hover:underline dark:text-slate-400"
                    >
                      Kembali ke palet
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {swatch('primary', 'Primary')}
                    {swatch('accent', 'Accent')}
                    {swatch('muted', 'Muted')}
                  </div>
                </section>

                <section className="space-y-3">
                  <h3 className="text-sm font-bold">Wordmark</h3>
                  <div>
                    <label className={label} htmlFor="wm-name">Teks wordmark</label>
                    <input
                      id="wm-name"
                      className={field}
                      value={wordmark.brandName}
                      maxLength={LIMITS.brandName}
                      onChange={(e) => {
                        const brandName = e.target.value;
                        setWordmark({ brandName, splitIndex: Math.min(wordmark.splitIndex, brandName.length) });
                      }}
                    />
                  </div>
                  <div>
                    <label className={label} htmlFor="wm-split">
                      Pemisah warna: “{wordmark.brandName.slice(0, wordmark.splitIndex)}” | “{wordmark.brandName.slice(wordmark.splitIndex)}”
                    </label>
                    <input
                      id="wm-split"
                      type="range"
                      min={0}
                      max={wordmark.brandName.length}
                      value={Math.min(wordmark.splitIndex, wordmark.brandName.length)}
                      onChange={(e) => setWordmark({ splitIndex: Number(e.target.value) })}
                      className="w-full accent-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={label} htmlFor="wm-font">Font</label>
                      <select id="wm-font" className={field} value={wordmark.fontFamily} onChange={(e) => setWordmark({ fontFamily: e.target.value as FontFamily })}>
                        {FONTS.map((f) => <option key={f}>{f}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={label} htmlFor="wm-weight">Ketebalan</label>
                      <select id="wm-weight" className={field} value={wordmark.fontWeight} onChange={(e) => setWordmark({ fontWeight: Number(e.target.value) as 700 | 800 })}>
                        <option value={700}>Bold 700</option>
                        <option value={800}>ExtraBold 800</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={label} htmlFor="wm-ls">Letter spacing: {wordmark.letterSpacing.toFixed(3)}em</label>
                    <input id="wm-ls" type="range" min={-0.08} max={0.1} step={0.005} value={wordmark.letterSpacing} onChange={(e) => setWordmark({ letterSpacing: Number(e.target.value) })} className="w-full accent-indigo-500" />
                  </div>
                  <div>
                    <label className={label} htmlFor="wm-scale">Ukuran ikon: {Math.round(wordmark.iconScale * 100)}%</label>
                    <input id="wm-scale" type="range" min={0.65} max={1} step={0.01} value={wordmark.iconScale} onChange={(e) => setWordmark({ iconScale: Number(e.target.value) })} className="w-full accent-indigo-500" />
                  </div>
                  <fieldset>
                    <legend className={label}>Latar App Icon</legend>
                    <div className="flex flex-wrap gap-2">
                      {BADGES.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          aria-pressed={wordmark.badgeBg === b.id}
                          onClick={() => setWordmark({ badgeBg: b.id })}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                            wordmark.badgeBg === b.id
                              ? 'border-indigo-500 bg-indigo-500 text-white'
                              : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </section>
              </>
            )}

            {tab === 'refine' && (
              <>
                <section>
                  <label className={label} htmlFor="refine-ins">Instruksi revisi</label>
                  <textarea
                    id="refine-ins"
                    rows={3}
                    maxLength={LIMITS.instruction}
                    className={field}
                    value={instruction}
                    placeholder="contoh: buat sudut lebih membulat dan garis lebih tebal"
                    onChange={(e) => setInstruction(e.target.value)}
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {REFINE_CHIPS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        disabled={refining}
                        onClick={() => refine(c)}
                        className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-indigo-400 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </section>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={refining || !instruction.trim()}
                    onClick={() => refine(instruction)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
                  >
                    {refining ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    {refining ? 'Merevisi…' : 'Terapkan Revisi'}
                  </button>
                  <button
                    type="button"
                    disabled={concept.history.length === 0 || refining}
                    onClick={undo}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium disabled:opacity-40 dark:border-slate-700"
                  >
                    <Undo2 className="h-4 w-4" /> Undo ({concept.history.length})
                  </button>
                </div>
                {lastSummary && (
                  <p className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100">
                    <Check className="mr-1 inline h-3.5 w-3.5" />
                    {lastSummary}
                  </p>
                )}
              </>
            )}

            {tab === 'raw' && (
              <>
                <section>
                  <label className={label} htmlFor="raw-svg">
                    innerSvg (viewBox 0 0 64 64, token {'{{PRIMARY}} {{ACCENT}} {{MUTED}}'})
                  </label>
                  <textarea
                    id="raw-svg"
                    rows={12}
                    spellCheck={false}
                    className={`${field} font-[family-name:var(--font-mono-brand)] text-xs`}
                    value={rawDraft ?? concept.innerSvg}
                    onChange={(e) => setRawDraft(e.target.value.slice(0, LIMITS.svg))}
                  />
                  {rawDraft !== null && draftClean === '' && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      SVG tidak valid atau tidak berisi bentuk yang diizinkan (path, rect, circle, …).
                    </p>
                  )}
                  {rawDraft !== null && draftClean && draftClean !== rawDraft.trim() && (
                    <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                      Sebagian tag/atribut tidak aman akan dibersihkan saat diterapkan.
                    </p>
                  )}
                </section>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!draftClean}
                    onClick={() => {
                      if (!draftClean) return;
                      commitSvg(draftClean);
                      setRawDraft(null);
                      notify('Kode SVG diterapkan');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
                  >
                    <Check className="h-4 w-4" /> Terapkan
                  </button>
                  <button
                    type="button"
                    disabled={concept.history.length === 0}
                    onClick={undo}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:opacity-40 dark:border-slate-700"
                  >
                    <Undo2 className="h-4 w-4" /> Undo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.originalSvg !== concept.innerSvg) commitSvg(item.originalSvg);
                      setRawDraft(null);
                      notify('Dikembalikan ke versi awal');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium dark:border-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" /> Reset ke Versi Awal
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
