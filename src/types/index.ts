export type Lang = 'RU' | 'ENG';
export type PresetCategory = 'ISO_A' | 'ISO_B' | 'ISO_C' | 'BUSINESS_CARDS' | 'FLYERS' | 'POSTCARDS' | 'BOOKLETS' | 'BROCHURES';
export type Preset = 
  | 'A6' | 'A5' | 'A4' | 'A3' | 'A2' | 'A1'
  | 'B6' | 'B5' | 'B4' | 'B3' | 'B2' | 'B1'
  | 'C6' | 'C5' | 'C4' | 'C3'
  | 'BC_STD' | 'BC_EURO' | 'BC_US'
  | 'FLYER_DL' | 'FLYER_A5' | 'FLYER_A6'
  | 'POSTCARD_A6' | 'POSTCARD_EURO' | 'POSTCARD_SQ'
  | 'BOOKLET_HALF' | 'BOOKLET_TRI' | 'BOOKLET_WINDOW' | 'BOOKLET_Z' | 'BOOKLET_ROLL'
  | 'BROCHURE_A4' | 'BROCHURE_A5' | 'BROCHURE_SQ'
  | null;

export type Orientation = 'portrait' | 'landscape';

export interface PresetConfig {
  width: number;
  height: number;
  bleed: number;
  margin: number;
  marginFold?: number;
  category: PresetCategory;
}

export const PRESETS: Record<Exclude<Preset, null>, PresetConfig> = {
  // ISO A (Default: Portrait, A6/A5 bleed: 3, A4-A1 bleed: 5)
  A6: { width: 105, height: 148, bleed: 3, margin: 5, category: 'ISO_A' },
  A5: { width: 148, height: 210, bleed: 3, margin: 5, category: 'ISO_A' },
  A4: { width: 210, height: 297, bleed: 5, margin: 10, category: 'ISO_A' },
  A3: { width: 297, height: 420, bleed: 5, margin: 10, category: 'ISO_A' },
  A2: { width: 420, height: 594, bleed: 5, margin: 15, category: 'ISO_A' },
  A1: { width: 594, height: 841, bleed: 5, margin: 20, category: 'ISO_A' },

  // ISO B
  B6: { width: 125, height: 176, bleed: 3, margin: 5, category: 'ISO_B' },
  B5: { width: 176, height: 250, bleed: 5, margin: 10, category: 'ISO_B' },
  B4: { width: 250, height: 353, bleed: 5, margin: 10, category: 'ISO_B' },
  B3: { width: 353, height: 500, bleed: 5, margin: 15, category: 'ISO_B' },
  B2: { width: 500, height: 707, bleed: 5, margin: 15, category: 'ISO_B' },
  B1: { width: 707, height: 1000, bleed: 5, margin: 20, category: 'ISO_B' },

  // ISO C (Envelopes)
  C6: { width: 114, height: 162, bleed: 3, margin: 5, category: 'ISO_C' },
  C5: { width: 162, height: 229, bleed: 3, margin: 5, category: 'ISO_C' },
  C4: { width: 229, height: 324, bleed: 5, margin: 10, category: 'ISO_C' },
  C3: { width: 324, height: 458, bleed: 5, margin: 10, category: 'ISO_C' },

  // Business Cards (Default: Landscape, Order: Std / Euro / US, margin: 5)
  BC_STD: { width: 90, height: 50, bleed: 3, margin: 5, category: 'BUSINESS_CARDS' },
  BC_EURO: { width: 85, height: 55, bleed: 3, margin: 5, category: 'BUSINESS_CARDS' },
  BC_US: { width: 89, height: 51, bleed: 3, margin: 5, category: 'BUSINESS_CARDS' },

  // Flyers (Default: Portrait, margin: 7, bleed: 3)
  FLYER_DL: { width: 99, height: 210, bleed: 3, margin: 7, category: 'FLYERS' },
  FLYER_A5: { width: 148, height: 210, bleed: 3, margin: 7, category: 'FLYERS' },
  FLYER_A6: { width: 105, height: 148, bleed: 3, margin: 7, category: 'FLYERS' },

  // Postcards (Order: A6 / Euro / Square, margin: 7, bleed: 3)
  POSTCARD_A6: { width: 148, height: 105, bleed: 3, margin: 7, category: 'POSTCARDS' },
  POSTCARD_EURO: { width: 200, height: 100, bleed: 3, margin: 7, category: 'POSTCARDS' },
  POSTCARD_SQ: { width: 148, height: 148, bleed: 3, margin: 7, category: 'POSTCARDS' },

  // Booklets (Folded products, flat size A4 usually, marginFold: 7)
  BOOKLET_HALF: { width: 297, height: 210, bleed: 5, margin: 7, marginFold: 7, category: 'BOOKLETS' },
  BOOKLET_TRI: { width: 297, height: 210, bleed: 5, margin: 7, marginFold: 7, category: 'BOOKLETS' },
  BOOKLET_WINDOW: { width: 297, height: 210, bleed: 5, margin: 7, marginFold: 7, category: 'BOOKLETS' },
  BOOKLET_Z: { width: 297, height: 210, bleed: 5, margin: 7, marginFold: 7, category: 'BOOKLETS' },
  BOOKLET_ROLL: { width: 297, height: 210, bleed: 5, margin: 7, marginFold: 7, category: 'BOOKLETS' },

  // Brochures (Multipage, bleed: 5)
  BROCHURE_A4: { width: 210, height: 297, bleed: 5, margin: 12.7, category: 'BROCHURES' },
  BROCHURE_A5: { width: 148, height: 210, bleed: 5, margin: 12.7, category: 'BROCHURES' },
  BROCHURE_SQ: { width: 210, height: 210, bleed: 5, margin: 12.7, category: 'BROCHURES' },
};

export interface CreateFramePayload {
  preset?: string | null;
  bookletType?: string | null;
  baseName: string;
  bleedStr: string;
  pageWidth: number;
  pageWidthMm: number;
  pageHeight: number;
  dpi: number;
  bleedPx: number;
  bleedTopPx?: number;
  bleedBottomPx?: number;
  bleedInsidePx?: number;
  bleedOutsidePx?: number;
  marginPx: number;
  marginTopPx?: number;
  marginBottomPx?: number;
  marginInsidePx?: number;
  marginOutsidePx?: number;
  marginFoldPx?: number;
  isNet: boolean;
  pagesCount: number;
  pagesDirection: 'vertical' | 'horizontal';
  pagesGap: number;
  facingPages: boolean;
  firstPageSingle: boolean;
}
