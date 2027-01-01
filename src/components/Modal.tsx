'use client';

import { Modal as VeluneModal } from 'velune-ui';

interface Props {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}

// Dirender hanya saat terbuka (pemanggil yang mengatur mount), jadi open selalu true.
export function Modal({ title, onClose, children, wide }: Props) {
  return (
    <VeluneModal open onClose={onClose} title={title} scrollable maxWidth={wide ? '72rem' : '42rem'} closeLabel="Tutup">
      {children}
    </VeluneModal>
  );
}
