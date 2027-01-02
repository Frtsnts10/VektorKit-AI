'use client';

import { useMemo, useState } from 'react';
import { Check, RotateCcw, Sparkles, Undo2 } from 'lucide-react';
import { Alert, Button, ColorPicker, Input, Select, Slider, Tabs, Textarea } from 'velune-ui';
import { Modal } from '@/components/Modal';
import { LogoPreview, SizeTest } from '@/components/LogoPreview';
import { PALETTES, resolveColors } from '@/data/palettes';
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
    { id: 'visual', label: 'Visual' },
    { id: 'refine', label: 'AI Refine' },
    { id: 'raw', label: 'Kode SVG' },
  ];

  const swatch = (key: 'primary' | 'accent' | 'muted', text: string) => (
    <ColorPicker
      label={text}
      size="sm"
      value={colors[key]}
      swatches={PALETTES.map((p) => p[theme][key])}
      onChange={(hex) => onChange({ ...item, overrides: { ...item.overrides, [key]: hex } })}
    />
  );

  return (
    <Modal title={`Studio: ${concept.title}`} onClose={onClose} wide>
      <div className="grid gap-x-8 gap-y-4 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr]">
        {/* Pratinjau tetap terlihat saat kontrol digulir */}
        <div className="sticky top-0 z-10 bg-panel pb-2 lg:static lg:pb-0">
          <div className="dot-grid flex min-h-32 items-center justify-center rounded-lg border border-line bg-canvas p-6 lg:min-h-80">
            <LogoPreview inner={previewInner} colors={colors} wordmark={wordmark} theme={theme} variant="full" size={96} />
          </div>
          {tab === 'raw' && rawDraft !== null && (
            <p className="mt-2 text-xs text-amber-700 dark:text-amber-400">Pratinjau draf kode, belum diterapkan.</p>
          )}
        </div>

        {/* Kanan: editor */}
        <div className="flex min-w-0 flex-col lg:row-span-2">
          <div>
            <Tabs label="Panel editor" size="sm" items={tabs.map((t) => ({ value: t.id, label: t.label }))} value={tab} onChange={(v) => setTab(v as Tab)} />
          </div>

          <div className="space-y-5 pt-5">
            {tab === 'visual' && (
              <>
                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">Warna</h3>
                    <Button variant="ghost" size="sm" onClick={() => onChange({ ...item, overrides: {} })}>
                      Kembali ke palet
                    </Button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {swatch('primary', 'Primary')}
                    {swatch('accent', 'Accent')}
                    {swatch('muted', 'Muted')}
                  </div>
                </section>

                <section className="space-y-3">
                  <h3 className="text-sm font-semibold">Wordmark</h3>
                  <div>
                    <Input
                      label="Teks wordmark"
                      value={wordmark.brandName}
                      maxLength={LIMITS.brandName}
                      onChange={(e) => {
                        const brandName = e.target.value;
                        setWordmark({ brandName, splitIndex: Math.min(wordmark.splitIndex, brandName.length) });
                      }}
                    />
                  </div>
                  <Slider
                    size="sm"
                    label={`Pemisah warna: “${wordmark.brandName.slice(0, wordmark.splitIndex)}” | “${wordmark.brandName.slice(wordmark.splitIndex)}”`}
                    min={0}
                    max={wordmark.brandName.length}
                    step={1}
                    value={Math.min(wordmark.splitIndex, wordmark.brandName.length)}
                    format={(v) => String(v)}
                    onChange={(v) => setWordmark({ splitIndex: v })}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Select size="sm" label="Font" value={wordmark.fontFamily} options={FONTS.map((f) => ({ value: f, label: f }))} onChange={(e) => setWordmark({ fontFamily: e.target.value as FontFamily })} />
                    <Select size="sm" label="Ketebalan" value={String(wordmark.fontWeight)} options={[{ value: '700', label: 'Bold 700' }, { value: '800', label: 'ExtraBold 800' }]} onChange={(e) => setWordmark({ fontWeight: Number(e.target.value) as 700 | 800 })} />
                  </div>
                  <Slider size="sm" label="Letter spacing" min={-0.08} max={0.1} step={0.005} value={wordmark.letterSpacing} format={(v) => `${v.toFixed(3)}em`} onChange={(v) => setWordmark({ letterSpacing: v })} />
                  <Slider size="sm" label="Ukuran ikon" min={0.65} max={1} step={0.01} value={wordmark.iconScale} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => setWordmark({ iconScale: v })} />
                  <fieldset>
                    <legend className="mb-1 text-xs font-medium">Latar App Icon</legend>
                    <div className="flex flex-wrap gap-2">
                      {BADGES.map((b) => (
                        <Button
                          key={b.id}
                          type="button"
                          size="sm"
                          variant={wordmark.badgeBg === b.id ? 'primary' : 'outline'}
                          aria-pressed={wordmark.badgeBg === b.id}
                          onClick={() => setWordmark({ badgeBg: b.id })}
                        >
                          {b.label}
                        </Button>
                      ))}
                    </div>
                  </fieldset>
                </section>
              </>
            )}

            {tab === 'refine' && (
              <>
                <section>
                  <Textarea
                    label="Instruksi revisi"
                    rows={3}
                    maxLength={LIMITS.instruction}
                    value={instruction}
                    placeholder="contoh: buat sudut lebih membulat dan garis lebih tebal"
                    onChange={(e) => setInstruction(e.target.value)}
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {REFINE_CHIPS.map((c) => (
                      <Button key={c} type="button" size="sm" variant="outline" disabled={refining} onClick={() => refine(c)}>
                        {c}
                      </Button>
                    ))}
                  </div>
                </section>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="primary"
                    loading={refining}
                    disabled={!instruction.trim()}
                    leftIcon={<Sparkles className="h-4 w-4" />}
                    onClick={() => refine(instruction)}
                  >
                    {refining ? 'Merevisi…' : 'Terapkan Revisi'}
                  </Button>
                  <Button variant="outline" disabled={concept.history.length === 0 || refining} onClick={undo} leftIcon={<Undo2 className="h-4 w-4" />}>
                    Undo ({concept.history.length})
                  </Button>
                </div>
                {lastSummary && (
                  <Alert tone="success" size="sm" title={lastSummary} />
                )}
              </>
            )}

            {tab === 'raw' && (
              <>
                <section>
                  <Textarea
                    label="innerSvg (viewBox 0 0 64 64, token {{PRIMARY}} {{ACCENT}} {{MUTED}})"
                    rows={12}
                    spellCheck={false}
                    className="font-[family-name:var(--font-mono-brand)] text-xs"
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
                  <Button
                    variant="primary"
                    disabled={!draftClean}
                    leftIcon={<Check className="h-4 w-4" />}
                    onClick={() => {
                      if (!draftClean) return;
                      commitSvg(draftClean);
                      setRawDraft(null);
                      notify('Kode SVG diterapkan');
                    }}
                  >
                    Terapkan
                  </Button>
                  <Button variant="outline" disabled={concept.history.length === 0} onClick={undo} leftIcon={<Undo2 className="h-4 w-4" />}>
                    Undo
                  </Button>
                  <Button
                    variant="outline"
                    leftIcon={<RotateCcw className="h-4 w-4" />}
                    onClick={() => {
                      if (item.originalSvg !== concept.innerSvg) commitSvg(item.originalSvg);
                      setRawDraft(null);
                      notify('Dikembalikan ke versi awal');
                    }}
                  >
                    Reset ke Versi Awal
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>

        <section>
          <h3 className="mb-2 text-sm font-semibold">Uji ukuran kecil</h3>
          <SizeTest inner={previewInner} palette={palette} overrides={item.overrides} wordmark={wordmark} />
        </section>
      </div>
    </Modal>
  );
}
