export function parseInput(val: string): number | null {
  if (!val || val.trim() === '') return null;
  const normalized = val.replace(',', '.');
  const num = parseFloat(normalized);
  if (isNaN(num) || num < 0) return null;
  return num;
}

export const formatOutput = (num: number): string => {
  return Math.round(num).toString();
};

export function mmToPx(mm: number, ppi: number): number {
  return (mm / 25.4) * ppi;
}

export function calculateGross(
  widthMm: number,
  heightMm: number,
  bleed: { top: number; bottom: number; inside: number; outside: number },
  ppi: number
) {
  const grossWidthMm = widthMm + bleed.inside + bleed.outside;
  const grossHeightMm = heightMm + bleed.top + bleed.bottom;
  return {
    widthPx: mmToPx(grossWidthMm, ppi),
    heightPx: mmToPx(grossHeightMm, ppi)
  };
}

export function calculateNet(widthMm: number, heightMm: number, ppi: number) {
  return {
    widthPx: mmToPx(widthMm, ppi),
    heightPx: mmToPx(heightMm, ppi)
  };
}
