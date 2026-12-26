import type { AccentIndex } from '../types';

export interface AccentStyle {
  main: string;
  lip: string;
  soft: string;
  onSoft: string;
  border: string;
}

export const ACCENT_PALETTE: Record<AccentIndex, AccentStyle> = {
  0: { main: '#C63F2C', lip: '#962D1E', soft: '#FFEAE5', onSoft: '#6B1B12', border: '#F5C4BC' },
  1: { main: '#147A58', lip: '#0E5C42', soft: '#E5F6EF', onSoft: '#0A4733', border: '#B4E3CE' },
  2: { main: '#265EC4', lip: '#1A4594', soft: '#E8F1FF', onSoft: '#103470', border: '#BCD4FA' },
  3: { main: '#945C00', lip: '#704500', soft: '#FFF4D6', onSoft: '#4A2E00', border: '#F2D89B' },
  4: { main: '#5B41C7', lip: '#422C9A', soft: '#F0EDFF', onSoft: '#2D1B73', border: '#D1C7FA' },
};

export function getAccent(index: AccentIndex): AccentStyle {
  return ACCENT_PALETTE[index] || ACCENT_PALETTE[0];
}
