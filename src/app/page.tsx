'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert } from 'velune-ui';
import { Header } from '@/components/Header';
import { PromptGeneratorBar, type PromptForm } from '@/components/PromptGeneratorBar';
import { ConceptStage, StageSkeleton } from '@/components/ConceptStage';
import { CodeViewerModal } from '@/components/CodeViewerModal';
import { StudioEditorModal } from '@/components/StudioEditorModal';
import { Toast, type ToastState } from '@/components/Toast';
import { DEFAULT_BRAND, DEFAULT_CONCEPTS } from '@/data/defaultConcepts';
import { DEFAULT_CUSTOM, getPalette, resolveColors } from '@/data/palettes';
import { defaultWordmark } from '@/lib/svgBuilder';
import { sanitizeSvg } from '@/lib/sanitizeSvg';
import type { ConceptItem, LogoConcept, PaletteId, ThemeMode } from '@/types/logo';

const STORAGE_KEY = 'vektorkit-ai:v1';

function toItems(concepts: LogoConcept[], brandName: string): ConceptItem[] {
  return concepts.map((concept) => ({
    concept,
    wordmark: defaultWordmark(brandName),
    overrides: {},
    originalSvg: concept.innerSvg,
  }));
}

interface Saved {
  items: ConceptItem[];
  form: PromptForm;
  paletteId: PaletteId;
  custom: { primary: string; accent: string };
}

export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [paletteId, setPaletteId] = useState<PaletteId>('indigo');
  const [custom, setCustom] = useState(DEFAULT_CUSTOM);
  const [form, setForm] = useState<PromptForm>(DEFAULT_BRAND);
  const [items, setItems] = useState<ConceptItem[]>(() => toItems(DEFAULT_CONCEPTS, DEFAULT_BRAND.brandName));
  const [loading, setLoading] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [codeId, setCodeId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Muat tema & proyek terakhir dari localStorage (hanya di klien).
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as Partial<Saved>;
        if (Array.isArray(s.items) && s.items.length) {
          // Sanitasi ulang: jangan percaya data localStorage mentah.
          setItems(
            s.items.map((it) => ({
              ...it,
              originalSvg: sanitizeSvg(it.originalSvg),
              concept: {
                ...it.concept,
                innerSvg: sanitizeSvg(it.concept.innerSvg),
                history: (it.concept.history ?? []).map(sanitizeSvg),
              },
            })),
          );
        }
        if (s.form) setForm(s.form);
        if (s.paletteId) setPaletteId(s.paletteId);
        if (s.custom) setCustom(s.custom);
      }
    } catch {
      /* abaikan data rusak */
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, form, paletteId, custom } satisfies Saved));
    } catch {
      /* storage penuh / diblokir */
    }
  }, [hydrated, items, form, paletteId, custom]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('vk-theme', next);
    } catch {
      /* abaikan */
    }
  };

  const notify = useCallback((message: string, kind: 'success' | 'error' = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, kind });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const palette = useMemo(() => getPalette(paletteId, custom), [paletteId, custom]);

  const generate = async () => {
    setLoading(true);
    // Di layar sempit hasil ada di bawah form, jadi bawa pengguna ke sana.
    if (window.innerWidth < 1024) stageRef.current?.scrollIntoView();
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Generate gagal.');
      setItems(toItems(data.concepts as LogoConcept[], form.brandName.trim()));
      setSelectedId(null);
      setDemoMode(Boolean(data.mock));
      notify(data.mock ? 'Mode Demo: API key belum diatur' : '3 konsep baru siap!');
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Generate gagal.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateItem = (next: ConceptItem) =>
    setItems((list) => list.map((it) => (it.concept.id === next.concept.id ? next : it)));

  const selected =
    items.find((i) => i.concept.id === selectedId) ?? items.find((i) => i.concept.recommended) ?? items[0];
  const editing = items.find((i) => i.concept.id === editingId) ?? null;
  const coding = items.find((i) => i.concept.id === codeId) ?? null;

  return (
    <div className="min-h-screen">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto grid max-w-[1360px] gap-6 px-4 py-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8 lg:px-6">
        <div className="space-y-5 lg:sticky lg:top-20 lg:self-start">
          <h1 className="font-display text-[26px] font-extrabold leading-tight tracking-tight text-balance">
            Rancang identitas vektor dalam hitungan menit
          </h1>
          <PromptGeneratorBar form={form} onChange={setForm} onGenerate={generate} loading={loading} />
        </div>

        <div ref={stageRef} aria-busy={loading} className="min-w-0 scroll-mt-20 space-y-4 max-lg:min-h-dvh">
          {demoMode && (
            <Alert tone="warning" size="sm" title="Mode Demo">
              Konsep ini contoh bawaan karena GEMINI_API_KEY atau ANTHROPIC_API_KEY belum diatur di server.
            </Alert>
          )}
          {loading ? (
            <StageSkeleton />
          ) : (
            <ConceptStage
              items={items}
              selected={selected}
              onSelect={setSelectedId}
              palette={palette}
              paletteId={paletteId}
              onPalette={setPaletteId}
              custom={custom}
              onCustom={setCustom}
              theme={theme}
              onEdit={() => setEditingId(selected.concept.id)}
              onCode={() => setCodeId(selected.concept.id)}
              notify={notify}
            />
          )}
        </div>
      </main>

      {editing && (
        <StudioEditorModal
          item={editing}
          palette={palette}
          theme={theme}
          onChange={updateItem}
          onClose={() => setEditingId(null)}
          notify={notify}
        />
      )}
      {coding && (
        <CodeViewerModal
          item={coding}
          colors={resolveColors(palette, theme, coding.overrides)}
          theme={theme}
          onClose={() => setCodeId(null)}
          notify={notify}
        />
      )}
      <Toast toast={toast} />
    </div>
  );
}
