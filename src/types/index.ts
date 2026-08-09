export type Lang = 'RU' | 'ENG';
export type Preset = 'A5' | 'A4' | 'A3' | 'A2' | 'A1' | null;
export type Orientation = 'portrait' | 'landscape';

export const PRESETS: Record<Exclude<Preset, null>, { width: number; height: number }> = {
  A5: { width: 148, height: 210 },
  A4: { width: 210, height: 297 },
  A3: { width: 297, height: 420 },
  A2: { width: 420, height: 594 },
  A1: { width: 594, height: 841 },
};

export interface CreateFramePayload {
  baseName: string;
  bleedStr: string;
  pageWidth: number;
  pageHeight: number;
  bleedPx: number;
  marginPx: number;
  isNet: boolean;
  pagesCount: number;
  pagesDirection: 'vertical' | 'horizontal';
  pagesGap: number;
  facingPages: boolean;
  firstPageSingle: boolean;
}
