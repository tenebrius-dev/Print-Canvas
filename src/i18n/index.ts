import type { Lang } from '../types';

export const dict = {
  RU: {
    step1: 'Размер и ориентация',
    step2: 'Вылеты и поля',
    step3: 'Настройки DPI',
    result: 'Документ',
    presets: 'Пресеты',
    orientation: 'Ориентация',
    dimensions: 'Ширина/Высота',
    values: 'Вылет и поля',
    resolution: 'Разрешение',
    portrait: 'Книжная',
    landscape: 'Альбомная',
    width: 'Ширина',
    height: 'Высота',
    mm: 'мм',
    bleeds: 'Вылеты',
    margins: 'Поля',
    dpi: 'DPI',
    step4: 'Количество страниц',
    count: 'Количество',
    direction: 'Направление',
    gap: 'Расстояние',
    copy_figma: 'Создать фрейм с вылетами',
    copy_figma_net: 'Создать чистый фрейм',
    format_bleedbox: 'С вылетами (bleedbox)',
    format_cropbox: 'Без вылетов (cropbox)',
    px: 'px',
    pages_unit: 'стр',
    facing_pages: 'Разворот',
    first_page_single: 'Одиночная первая'
  },
  ENG: {
    step1: 'Size & Orientation',
    step2: 'Bleeds & Margins',
    step3: 'DPI Settings',
    step4: 'Pages Count',
    result: 'Document',
    presets: 'Presets',
    orientation: 'Orientation',
    dimensions: 'Width/Height',
    values: 'Bleeds & Margins',
    resolution: 'Resolution',
    portrait: 'Portrait',
    landscape: 'Landscape',
    width: 'Width',
    height: 'Height',
    mm: 'mm',
    bleeds: 'Bleeds',
    margins: 'Margins',
    dpi: 'DPI',
    count: 'Count',
    direction: 'Direction',
    gap: 'Gap',
    copy_figma: 'Create frame with bleeds',
    copy_figma_net: 'Create net frame',
    format_bleedbox: 'With bleeds (bleedbox)',
    format_cropbox: 'Without bleeds (cropbox)',
    px: 'px',
    pages_unit: 'pages',
    facing_pages: 'Facing Pages',
    first_page_single: 'First page is single'
  }
} as const;

export type DictKey = keyof typeof dict.RU;

export function getPageWord(count: number, lang: Lang): string {
  if (lang === 'ENG') return count === 1 ? 'page' : 'pages';
  const n = count % 100;
  const n1 = count % 10;
  if (n > 10 && n < 20) return 'страниц';
  if (n1 > 1 && n1 < 5) return 'страницы';
  if (n1 === 1) return 'страницу';
  return 'страниц';
}

export function getCreateButtonText(isNet: boolean, count: number, lang: Lang): string {
  const pageStr = getPageWord(count, lang);
  if (lang === 'ENG') {
    return isNet ? `Create ${count} net ${pageStr}` : `Create ${count} ${pageStr} with bleeds`;
  }
  
  const n = count % 100;
  const n1 = count % 10;
  let adj = 'чистых';
  if (n > 10 && n < 20) adj = 'чистых';
  else if (n1 > 1 && n1 < 5) adj = 'чистые';
  else if (n1 === 1) adj = 'чистую';

  return isNet ? `Создать ${count} ${adj} ${pageStr}` : `Создать ${count} ${pageStr} с вылетами`;
}
