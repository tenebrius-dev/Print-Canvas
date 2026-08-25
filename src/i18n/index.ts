import type { Lang } from '../types';

export const dict = {
  RU: {
    success: 'Готово!',
    step1: 'Размер и ориентация',
    step2: 'Вылеты и поля',
    step3: 'Настройки DPI',
    step4: 'Количество страниц',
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
    margin_top: 'Верх',
    margin_bottom: 'Низ',
    margin_left: 'Левое',
    margin_right: 'Правое',
    margin_inside: 'Внутри',
    margin_outside: 'Снаружи',
    margin_outer: 'Поля до края',
    margin_fold: 'Около фальца',
    bleed_inside_disabled_hint: 'Для разворота внутренний вылет не нужен',
    dpi: 'DPI',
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
    first_page_single: 'Одиночная первая',
    front_back: 'Лицо + Оборот',
    
    // Categories
    cat_ISO_A: 'ISO А-форматы',
    cat_ISO_B: 'ISO B-форматы',
    cat_ISO_C: 'ISO C-форматы (Конверты)',
    cat_BUSINESS_CARDS: 'Визитки',
    cat_FLYERS: 'Листовки',
    cat_POSTCARDS: 'Открытки',
    cat_BOOKLETS: 'Буклеты',
    cat_BROCHURES: 'Брошюры',

    // Preset Names
    preset_A6: 'A6',
    preset_A5: 'A5',
    preset_A4: 'A4',
    preset_A3: 'A3',
    preset_A2: 'A2',
    preset_A1: 'A1',
    preset_B6: 'B6',
    preset_B5: 'B5',
    preset_B4: 'B4',
    preset_B3: 'B3',
    preset_B2: 'B2',
    preset_B1: 'B1',
    preset_C6: 'C6',
    preset_C5: 'C5',
    preset_C4: 'C4',
    preset_C3: 'C3',
    preset_BC_STD: 'Стандарт',
    preset_BC_EURO: 'Евро',
    preset_BC_US: 'США',
    preset_FLYER_DL: 'Евро',
    preset_FLYER_A5: 'A5',
    preset_FLYER_A6: 'A6',
    preset_POSTCARD_A6: 'A6',
    preset_POSTCARD_EURO: 'Евро',
    preset_POSTCARD_SQ: 'Квадрат',
    preset_BOOKLET_HALF: 'Книжка',
    preset_BOOKLET_TRI: 'Евро',
    preset_BOOKLET_WINDOW: 'Окно',
    preset_BOOKLET_Z: 'Гармошка',
    preset_BOOKLET_ROLL: 'Улитка',
    preset_BROCHURE_A4: 'А4',
    preset_BROCHURE_A5: 'А5',
    preset_BROCHURE_SQ: 'Квадрат'
  },
  ENG: {
    success: 'Done!',
    step1: 'Size and Orientation',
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
    margin_top: 'Top',
    margin_bottom: 'Bottom',
    margin_left: 'Left',
    margin_right: 'Right',
    margin_inside: 'Inside',
    margin_outside: 'Outside',
    margin_outer: 'Outer edge',
    margin_fold: 'Fold margin',
    bleed_inside_disabled_hint: 'Inside bleed is not needed for facing pages',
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
    first_page_single: 'First page is single',
    front_back: 'Front + Back',

    // Categories
    cat_ISO_A: 'ISO A Sizes',
    cat_ISO_B: 'ISO B Sizes',
    cat_ISO_C: 'ISO C Envelopes',
    cat_BUSINESS_CARDS: 'Business Cards',
    cat_FLYERS: 'Flyers',
    cat_POSTCARDS: 'Postcards',
    cat_BOOKLETS: 'Booklets',
    cat_BROCHURES: 'Brochures',

    // Preset Names
    preset_A6: 'A6',
    preset_A5: 'A5',
    preset_A4: 'A4',
    preset_A3: 'A3',
    preset_A2: 'A2',
    preset_A1: 'A1',
    preset_B6: 'B6',
    preset_B5: 'B5',
    preset_B4: 'B4',
    preset_B3: 'B3',
    preset_B2: 'B2',
    preset_B1: 'B1',
    preset_C6: 'C6',
    preset_C5: 'C5',
    preset_C4: 'C4',
    preset_C3: 'C3',
    preset_BC_STD: 'Standard',
    preset_BC_EURO: 'Euro',
    preset_BC_US: 'US',
    preset_FLYER_DL: 'DL Flyer',
    preset_FLYER_A5: 'A5 Flyer',
    preset_FLYER_A6: 'A6 Flyer',
    preset_POSTCARD_A6: 'A6',
    preset_POSTCARD_EURO: 'Euro',
    preset_POSTCARD_SQ: 'Square',
    preset_BOOKLET_HALF: 'Half Fold',
    preset_BOOKLET_TRI: 'Tri-Fold',
    preset_BOOKLET_WINDOW: 'Gate Fold',
    preset_BOOKLET_Z: 'Z-Fold',
    preset_BOOKLET_ROLL: 'Roll Fold',
    preset_BROCHURE_A4: 'A4',
    preset_BROCHURE_A5: 'A5',
    preset_BROCHURE_SQ: 'Square'
  }
} as const;

export type DictKey = keyof typeof dict.RU;
export type Dict = Record<DictKey, string>;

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
