'use client';

import { useEffect } from 'react';
import { useToast } from 'velune-ui';

export interface ToastState {
  id: number;
  message: string;
  kind: 'success' | 'error';
}

export function Toast({ toast }: { toast: ToastState | null }) {
  const show = useToast();
  useEffect(() => {
    if (toast) show({ title: toast.message, tone: toast.kind === 'success' ? 'success' : 'danger', duration: 2600 });
    // show berubah tiap render; efek hanya bergantung pada toast baru.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toast?.id]);
  return null;
}
