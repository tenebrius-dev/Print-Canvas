import { useState, useEffect } from 'react';
import { Input } from './components/Input';
import {
  parseInput,
  formatOutput,
  calculateGross,
  calculateNet,
} from './utils/calculator';
import './index.css';

type Lang = 'RU' | 'ENG';

const dict = {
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
};

const getPageWord = (count: number, lang: Lang) => {
  if (lang === 'ENG') return count === 1 ? 'page' : 'pages';
  const n = count % 100;
  const n1 = count % 10;
  if (n > 10 && n < 20) return 'страниц';
  if (n1 > 1 && n1 < 5) return 'страницы';
  if (n1 === 1) return 'страницу';
  return 'страниц';
};

const getCreateButtonText = (isNet: boolean, count: number, lang: Lang) => {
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
};

type Preset = 'A5' | 'A4' | 'A3' | 'A2' | 'A1' | null;
type Orientation = 'portrait' | 'landscape';

const PRESETS = {
  A5: { width: 148, height: 210 },
  A4: { width: 210, height: 297 },
  A3: { width: 297, height: 420 },
  A2: { width: 420, height: 594 },
  A1: { width: 594, height: 841 },
};

// UI3 UI Components
// Exact Figma panel spacing:
// - Section header: 8px top, 8px bottom, 8px horizontal padding
// - Group label: 9px, 4px below
// - Between groups in a section: 8px gap
// - Input height: 32px
// - Horizontal padding: 8px

const Checkbox = ({ checked, onChange, label }: { checked: boolean, onChange: (c: boolean) => void, label: string }) => (
  <label className="ui3-checkbox-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' }}>
    <div className="ui3-checkbox-box" style={{ position: 'relative', width: '16px', height: '16px', flexShrink: 0 }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="ui3-checkbox-input"
        style={{
          appearance: 'none',
          WebkitAppearance: 'none',
          width: '16px',
          height: '16px',
          borderRadius: '2px',
          margin: 0,
          cursor: 'pointer',
          display: 'block',
        }}
      />
      {checked && (
        <svg
          style={{ position: 'absolute', top: '2px', left: '2px', pointerEvents: 'none' }}
          width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M2 6L5 9L10 3" stroke="var(--figma-color-icon, #000000)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
    <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--figma-color-text, #1a1a1a)' }}>{label}</span>
  </label>
);

const Divider = () => (
  <div style={{ height: '1px', backgroundColor: 'var(--ui3-border)', width: '100%' }} />
);

const SectionTitle = ({ children, rightAction, pb = 8 }: { children: React.ReactNode, rightAction?: React.ReactNode, pb?: number }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `16px 16px ${pb}px 16px`, minHeight: '32px' }}>
    <h2 style={{ 
      margin: 0, 
      fontSize: 'var(--ui3-type-body-medium-fontsize)', 
      fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', 
      color: 'var(--ui3-text)' 
    }}>
      {children}
    </h2>
    {rightAction}
  </div>
);

const SectionContainer = ({ children, gap = 16 }: { children: React.ReactNode, gap?: number }) => (
  <div style={{ padding: '0 16px 16px 16px', display: 'flex', flexDirection: 'column', gap: `${gap}px` }}>
    {children}
  </div>
);

const GroupLabel = ({ children, align = 'left' }: { children: React.ReactNode, align?: 'left' | 'center' }) => (
  <p style={{ 
    margin: '0 0 4px 0', 
    fontSize: 'var(--ui3-type-body-small-fontsize)', 
    lineHeight: 'var(--ui3-type-body-small-lineheight)', 
    letterSpacing: 'var(--ui3-type-body-small-letterspacing)', 
    color: 'var(--ui3-text-secondary)', 
    fontWeight: 'var(--ui3-type-body-small-fontweight)',
    textAlign: align
  }}>
    {children}
  </p>
);


const presetStyle = (isSelected: boolean): React.CSSProperties => ({
  flex: 1,
  padding: 0,
  height: '100%',
  backgroundColor: isSelected ? 'var(--ui3-bg)' : 'transparent',
  border: 'none',
  boxShadow: isSelected ? '0 0 0 1px var(--ui3-border) inset' : 'none',
  color: isSelected ? 'var(--ui3-text)' : 'var(--ui3-text-secondary)',
  borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)',
  cursor: 'pointer',
  fontSize: 'var(--ui3-type-body-medium-fontsize)',
  fontWeight: isSelected ? 'var(--ui3-type-body-medium-strong-fontweight)' : 'var(--ui3-type-body-medium-fontweight)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});

const segmentedControlContainerStyle: React.CSSProperties = {
  display: 'flex',
  backgroundColor: 'var(--ui3-bg-secondary)',
  padding: '0',
  borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)',
  gap: '0',
  height: '24px'
};

export default function App() {
  const [preset, setPreset] = useState<Preset>('A4');
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [width, setWidth] = useState('210');
  const [height, setHeight] = useState('297');
  const [linked, setLinked] = useState(true);
  const [ratio, setRatio] = useState<number | null>(210 / 297);
  const [bleed, setBleed] = useState('5');
  const [margin, setMargin] = useState('10');
  const [dpi, setDpi] = useState<string>('72');
  const [pagesCount, setPagesCount] = useState<string>('1');
  const [autoSetPagesCount, setAutoSetPagesCount] = useState<boolean>(false);
  const [pagesDirection, setPagesDirection] = useState<'vertical' | 'horizontal'>('horizontal');
  const [pagesGap, setPagesGap] = useState<string>('40');
  const [facingPages, setFacingPages] = useState<boolean>(false);
  const [firstPageSingle, setFirstPageSingle] = useState<boolean>(false);
  const [lang, setLang] = useState<Lang>('ENG');
  
  const t = dict[lang];

  // Derived parsed values
  const wNum = parseInput(width) || 0;
  const hNum = parseInput(height) || 0;
  const bNum = parseInput(bleed) || 0;
  const mNum = parseInput(margin) || 0;
  const dpiNum = parseInput(dpi) || 300;


  useEffect(() => {
    let matchedPreset: Preset = null;
    let matchedOrientation: Orientation = 'portrait';
    for (const [key, dims] of Object.entries(PRESETS)) {
      if (wNum === dims.width && hNum === dims.height) {
        matchedPreset = key as Preset;
        matchedOrientation = 'portrait';
        break;
      }
      if (wNum === dims.height && hNum === dims.width) {
        matchedPreset = key as Preset;
        matchedOrientation = 'landscape';
        break;
      }
    }
    setPreset(matchedPreset);
    if (matchedPreset) {
      setOrientation(matchedOrientation);
    }
  }, [wNum, hNum]);

  useEffect(() => {
    // Auto-resize window to fit content perfectly
    const resizeObserver = new ResizeObserver(() => {
      const root = document.getElementById('root');
      if (root) {
        const height = root.getBoundingClientRect().height;
        parent.postMessage({ pluginMessage: { type: 'resize', payload: { height: Math.ceil(height) } } }, '*');
      }
    });
    resizeObserver.observe(document.body);
    return () => resizeObserver.disconnect();
  }, []);

  const handlePresetClick = (p: Preset) => {
    if (!p) return;
    const dims = PRESETS[p];
    if (orientation === 'portrait') {
      setWidth(dims.width.toString());
      setHeight(dims.height.toString());
    } else {
      setWidth(dims.height.toString());
      setHeight(dims.width.toString());
    }
    setPreset(p);
  };

  const handleOrientationToggle = (o: Orientation) => {
    if (o === orientation) return;
    setOrientation(o);
    setWidth(height);
    setHeight(width);
  };

  const handleWidthChange = (val: string) => {
    setWidth(val);
    if (linked) {
      const parsedW = parseInput(val);
      if (parsedW !== null && ratio !== null) {
        setHeight(formatOutput(parsedW / ratio).replace(',', '.'));
      }
    }
  };

  const handleHeightChange = (val: string) => {
    setHeight(val);
    if (linked) {
      const parsedH = parseInput(val);
      if (parsedH !== null && ratio !== null) {
        setWidth(formatOutput(parsedH * ratio).replace(',', '.'));
      }
    }
  };

  const toggleLink = () => {
    if (!linked && wNum > 0 && hNum > 0) {
      setRatio(wNum / hNum);
    }
    setLinked(!linked);
  };

  const displayWNum = facingPages ? wNum * 2 : wNum;
  const { widthPx: netW, heightPx: netH } = calculateNet(displayWNum, hNum, dpiNum);
  const { widthPx: grossW, heightPx: grossH } = calculateGross(displayWNum, hNum, bNum, dpiNum);

  const handleCreateFigmaFrame = (isNet: boolean) => {
    const mPx = mNum * dpiNum / 25.4;
    const wPx = wNum * dpiNum / 25.4;
    const hPx = hNum * dpiNum / 25.4;

    const baseName = preset ? preset : `${formatOutput(wNum)}×${formatOutput(hNum)} mm`;
    const bleedStr = isNet ? '' : ` + bleeds ${bNum}`;
    
    const bleedPx = bNum * dpiNum / 25.4;

    parent.postMessage({ pluginMessage: { 
      type: 'create-frame', 
      payload: {
        baseName,
        bleedStr,
        pageWidth: wPx,
        pageHeight: hPx,
        bleedPx: bleedPx,
        marginPx: mPx,
        isNet: isNet,
        pagesCount: parseInt(pagesCount) || 1,
        pagesDirection,
        pagesGap: parseInput(pagesGap) || 0,
        facingPages,
        firstPageSingle
      } 
    } }, '*');
  };

  const langSwitcher = (
    <div style={{ display: 'flex', gap: '4px', fontSize: 'var(--ui3-type-body-small-fontsize)', fontWeight: 'var(--ui3-type-body-small-strong-fontweight)' }}>
      <button onClick={() => setLang('ENG')} style={{ color: lang === 'ENG' ? 'var(--ui3-text-brand)' : 'var(--ui3-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>ENG</button>
      <span style={{ color: 'var(--ui3-text-tertiary)' }}>/</span>
      <button onClick={() => setLang('RU')} style={{ color: lang === 'RU' ? 'var(--ui3-text-brand)' : 'var(--ui3-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>RU</button>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Step 1: Size & Orientation */}
      <SectionTitle rightAction={langSwitcher} pb={12}>{t.step1}</SectionTitle>
      <SectionContainer gap={8}>
        <div style={{ paddingBottom: '0' }}>
          <div style={segmentedControlContainerStyle}>
            {(['A5', 'A4', 'A3', 'A2', 'A1'] as Preset[]).map((p) => (
              <button key={p!} onClick={() => handlePresetClick(p)} style={presetStyle(preset === p)}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <div>
          <GroupLabel>{t.orientation}</GroupLabel>
          <div style={segmentedControlContainerStyle}>
            <button onClick={() => handleOrientationToggle('portrait')} style={presetStyle(orientation === 'portrait')}>
              {t.portrait}
            </button>
            <button onClick={() => handleOrientationToggle('landscape')} style={presetStyle(orientation === 'landscape')}>
              {t.landscape}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', padding: '4px 0' }}>
          <Checkbox 
            checked={facingPages} 
            onChange={(val) => {
              setFacingPages(val);
              if (val) {
                if (parseInt(pagesCount) < (firstPageSingle ? 3 : 2)) {
                  setPagesCount(firstPageSingle ? '3' : '2');
                  setAutoSetPagesCount(true);
                }
              } else {
                if (autoSetPagesCount && (pagesCount === '2' || pagesCount === '3')) {
                  setPagesCount('1');
                  setAutoSetPagesCount(false);
                }
              }
            }} 
            label={t.facing_pages} 
          />
          {facingPages && (
            <Checkbox 
              checked={firstPageSingle} 
              onChange={(val) => {
                setFirstPageSingle(val);
                if (val) {
                  if (parseInt(pagesCount) < 3) {
                    setPagesCount('3');
                    setAutoSetPagesCount(true);
                  }
                } else {
                  if (autoSetPagesCount && pagesCount === '3') {
                    setPagesCount('2');
                  }
                }
              }} 
              label={t.first_page_single} 
            />
          )}
        </div>

        <div>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <GroupLabel>{t.width}</GroupLabel>
              <Input label={t.width} unit={t.mm} value={width} onChange={handleWidthChange} />
            </div>
            
            <button onClick={toggleLink} style={{
              background: 'none', border: 'none', borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)', padding: '0',
              color: linked ? 'var(--ui3-text)' : 'var(--ui3-text-tertiary)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              height: '24px', width: '24px', marginBottom: '0'
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {linked ? (
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                ) : (
                  <path d="M15 7h3a5 5 0 0 1 5 5 5 5 0 0 1-5 5h-3m-6 0H6a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3"></path>
                )}
                {linked && <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>}
              </svg>
            </button>
            
            <div style={{ flex: 1 }}>
              <GroupLabel>{t.height}</GroupLabel>
              <Input label={t.height} unit={t.mm} value={height} onChange={handleHeightChange} />
            </div>
          </div>
        </div>
      </SectionContainer>

      <Divider />

      {/* Step 2: Bleeds & Margins */}
      <SectionTitle>{t.step2}</SectionTitle>
      <SectionContainer>
        <div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.bleeds}</GroupLabel>
              <Input label={t.bleeds} unit={t.mm} value={bleed} onChange={setBleed} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.margins}</GroupLabel>
              <Input label={t.margins} unit={t.mm} value={margin} onChange={setMargin} />
            </div>
          </div>
        </div>
      </SectionContainer>

      <Divider />

      {/* Step 3: DPI */}
      <SectionTitle>{t.step3}</SectionTitle>
      <SectionContainer>
        <div>
          <GroupLabel>{t.resolution}</GroupLabel>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '88px', display: 'flex' }}>
              <Input label="DPI" unit={t.dpi.toLowerCase()} value={dpi} onChange={setDpi} />
            </div>
            <div style={{ ...segmentedControlContainerStyle, flex: 1 }}>
              {['72', '96', '150', '300'].map((val) => (
                <button key={val} onClick={() => setDpi(val)} style={presetStyle(dpi === val)}>
                  {val}
                </button>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>

      <Divider />

      <SectionTitle>{t.step4}</SectionTitle>
      <SectionContainer>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '88px', display: 'flex', flexDirection: 'column' }}>
            <GroupLabel>{t.count}</GroupLabel>
            <Input 
              label={t.count} 
              unit={lang === 'ENG' ? (parseInt(pagesCount) === 1 ? 'page' : 'pages') : t.pages_unit} 
              value={pagesCount} 
              onChange={(val) => {
                setPagesCount(val);
                setAutoSetPagesCount(false);
              }} 
            />
          </div>
          <div style={{ width: '86px', display: 'flex', flexDirection: 'column' }}>
            <GroupLabel>{t.direction}</GroupLabel>
            <div style={segmentedControlContainerStyle}>
              <button onClick={() => setPagesDirection('vertical')} style={presetStyle(pagesDirection === 'vertical')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.654 13.008C10.0232 13.0461 10.3651 13.2197 10.6138 13.4953C10.8624 13.7709 11 14.1289 11 14.5V16.5L10.992 16.653C10.957 16.9961 10.8049 17.3167 10.5612 17.5608C10.3175 17.8049 9.99709 17.9575 9.654 17.993L9.5 18H7.5L7.347 17.992C7.00389 17.9568 6.68339 17.8044 6.4395 17.5605C6.19561 17.3166 6.04322 16.9961 6.008 16.653L6 16.5V14.5C6.00004 14.1287 6.1378 13.7706 6.38662 13.495C6.63544 13.2194 6.97763 13.0459 7.347 13.008L7.5 13H9.5L9.654 13.008ZM15.5 6C15.6153 5.99998 15.727 6.03978 15.8163 6.11267C15.9056 6.18556 15.9669 6.28706 15.99 6.4L16 6.5V16.294L17.146 15.148C17.2413 15.0623 17.3659 15.0163 17.4941 15.0197C17.6223 15.023 17.7443 15.0754 17.835 15.166C17.9257 15.2566 17.9783 15.3786 17.9818 15.5067C17.9853 15.6349 17.9396 15.7595 17.854 15.855L15.854 17.855C15.7602 17.9487 15.6331 18.0014 15.5005 18.0014C15.3679 18.0014 15.2408 17.9487 15.147 17.855L13.147 15.855C13.0559 15.7607 13.0055 15.6344 13.0067 15.5033C13.0078 15.3722 13.0604 15.2468 13.1531 15.1541C13.2458 15.0614 13.3712 15.0088 13.5023 15.0077C13.6334 15.0065 13.7597 15.0569 13.854 15.148L15 16.294V6.5L15.01 6.4C15.0331 6.28706 15.0944 6.18556 15.1837 6.11267C15.273 6.03978 15.3847 5.99998 15.5 6ZM7.5 14C7.36739 14 7.24021 14.0527 7.14645 14.1464C7.05268 14.2402 7 14.3674 7 14.5V16.5C7 16.6326 7.05268 16.7598 7.14645 16.8536C7.24021 16.9473 7.36739 17 7.5 17H9.5C9.63261 17 9.75979 16.9473 9.85355 16.8536C9.94732 16.7598 10 16.6326 10 16.5V14.5C10 14.3674 9.94732 14.2402 9.85355 14.1464C9.75979 14.0527 9.63261 14 9.5 14H7.5ZM9.654 6.008C10.0232 6.0461 10.3651 6.21973 10.6138 6.49531C10.8624 6.77089 11 7.12885 11 7.5V9.5L10.992 9.653C10.957 9.99614 10.8049 10.3167 10.5612 10.5608C10.3175 10.8049 9.99709 10.9575 9.654 10.993L9.5 11H7.5L7.347 10.992C7.00389 10.9568 6.68339 10.8044 6.4395 10.5605C6.19561 10.3166 6.04322 9.99611 6.008 9.653L6 9.5V7.5C6.00004 7.12869 6.1378 6.7706 6.38662 6.495C6.63544 6.2194 6.97763 6.04587 7.347 6.008L7.5 6H9.5L9.654 6.008ZM7.5 7C7.36739 7 7.24021 7.05268 7.14645 7.14645C7.05268 7.24021 7 7.36739 7 7.5V9.5C7 9.63261 7.05268 9.75979 7.14645 9.85355C7.24021 9.94732 7.36739 10 7.5 10H9.5C9.63261 10 9.75979 9.94732 9.85355 9.85355C9.94732 9.75979 10 9.63261 10 9.5V7.5C10 7.36739 9.94732 7.24021 9.85355 7.14645C9.75979 7.05268 9.63261 7 9.5 7H7.5Z" fill="currentColor"/>
                </svg>
              </button>
              <button onClick={() => setPagesDirection('horizontal')} style={presetStyle(pagesDirection === 'horizontal')}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.147 13.147C15.2408 13.0533 15.3679 13.0006 15.5005 13.0006C15.6331 13.0006 15.7602 13.0533 15.854 13.147L17.854 15.147C17.9477 15.2408 18.0004 15.3679 18.0004 15.5005C18.0004 15.6331 17.9477 15.7602 17.854 15.854L15.854 17.854C15.7597 17.9451 15.6334 17.9955 15.5023 17.9943C15.3712 17.9932 15.2458 17.9406 15.1531 17.8479C15.0604 17.7552 15.0078 17.6298 15.0067 17.4987C15.0055 17.3676 15.0559 17.2413 15.147 17.147L16.293 16H6.5L6.399 15.99C6.28597 15.967 6.18435 15.9057 6.11136 15.8164C6.03837 15.7271 5.9985 15.6153 5.9985 15.5C5.9985 15.3847 6.03837 15.2729 6.11136 15.1836C6.18435 15.0943 6.28597 15.033 6.399 15.01L6.5 15H16.293L15.147 13.854C15.0533 13.7602 15.0006 13.6331 15.0006 13.5005C15.0006 13.3679 15.0533 13.2408 15.147 13.147ZM9.654 6.007C10.0234 6.04512 10.3655 6.21889 10.6141 6.49468C10.8627 6.77047 11.0002 7.12868 11 7.5V9.5L10.993 9.653C10.958 9.99645 10.8055 10.3173 10.5614 10.5614C10.3173 10.8055 9.99644 10.958 9.653 10.993L9.5 11H7.5L7.347 10.992C7.00388 10.9568 6.68339 10.8044 6.4395 10.5605C6.19561 10.3166 6.04322 9.99611 6.008 9.653L6 9.5V7.5C6.00004 7.12869 6.1378 6.7706 6.38662 6.495C6.63544 6.2194 6.97763 6.04587 7.347 6.008L7.5 6H9.5L9.654 6.007ZM16.654 6.007C17.0234 6.04512 17.3655 6.21889 17.6141 6.49468C17.8627 6.77047 18.0002 7.12868 18 7.5V9.5L17.993 9.653C17.958 9.99645 17.8055 10.3173 17.5614 10.5614C17.3173 10.8055 16.9964 10.958 16.653 10.993L16.5 11H14.5L14.347 10.992C14.0039 10.9568 13.6834 10.8044 13.4395 10.5605C13.1956 10.3166 13.0432 9.99611 13.008 9.653L13 9.5V7.5C13 7.12869 13.1378 6.7706 13.3866 6.495C13.6354 6.2194 13.9776 6.04587 14.347 6.008L14.5 6H16.5L16.654 6.007ZM14.5 7C14.3674 7 14.2402 7.05268 14.1464 7.14645C14.0527 7.24021 14 7.36739 14 7.5V9.5C14 9.63261 14.0527 9.75979 14.1464 9.85355C14.2402 9.94732 14.3674 10 14.5 10H16.5C16.6326 10 16.7598 9.94732 16.8536 9.85355C16.9473 9.75979 17 9.63261 17 9.5V7.5C17 7.36739 16.9473 7.24021 16.8536 7.14645C16.7598 7.05268 16.6326 7 16.5 7H14.5ZM7.5 7C7.36739 7 7.24021 7.05268 7.14644 7.14645C7.05268 7.24021 7 7.36739 7 7.5V9.5C7 9.63261 7.05268 9.75979 7.14644 9.85355C7.24021 9.94732 7.36739 10 7.5 10H9.5C9.63261 10 9.75978 9.94732 9.85355 9.85355C9.94732 9.75979 10 9.63261 10 9.5V7.5C10 7.36739 9.94732 7.24021 9.85355 7.14645C9.75978 7.05268 9.63261 7 9.5 7H7.5Z" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <GroupLabel>{t.gap}</GroupLabel>
            <Input label={t.gap} unit={t.px} value={pagesGap} onChange={setPagesGap} />
          </div>
        </div>
      </SectionContainer>

      <Divider />

      {/* Results */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px' }}>
        
        {/* Gross */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <GroupLabel align="center">{t.format_bleedbox}</GroupLabel>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
            <span style={{ fontSize: 'var(--ui3-type-body-large-strong-fontsize)', lineHeight: 'var(--ui3-type-body-large-strong-lineheight)', fontWeight: 'var(--ui3-type-body-large-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(grossW)}</span>
            <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--ui3-text-tertiary)' }}>×</span>
            <span style={{ fontSize: 'var(--ui3-type-body-large-strong-fontsize)', lineHeight: 'var(--ui3-type-body-large-strong-lineheight)', fontWeight: 'var(--ui3-type-body-large-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(grossH)}</span>
            <span style={{ fontSize: 'var(--ui3-type-body-small-fontsize)', color: 'var(--ui3-text-secondary)', marginLeft: '4px' }}>{t.px}</span>
          </div>
          <button 
            onClick={() => handleCreateFigmaFrame(false)}
            style={{ 
              backgroundColor: 'var(--ui3-bg-brand)', color: 'var(--ui3-text-on-brand)', 
              border: 'none', padding: '0 12px', height: '32px', borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', fontSize: 'var(--ui3-type-body-medium-fontsize)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              width: '100%'
            }}
          >
            {getCreateButtonText(false, parseInt(pagesCount) || 1, lang)}
          </button>
        </div>

        {/* Net */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <GroupLabel align="center">{t.format_cropbox}</GroupLabel>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
            <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', lineHeight: 'var(--ui3-type-body-medium-lineheight)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(netW)}</span>
            <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--ui3-text-tertiary)' }}>×</span>
            <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', lineHeight: 'var(--ui3-type-body-medium-lineheight)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(netH)}</span>
            <span style={{ fontSize: 'var(--ui3-type-body-small-fontsize)', color: 'var(--ui3-text-secondary)', marginLeft: '4px' }}>{t.px}</span>
          </div>
          <button 
            onClick={() => handleCreateFigmaFrame(true)}
            style={{ 
              backgroundColor: 'transparent', color: 'var(--ui3-text)', 
              border: '1px solid var(--ui3-border-strong)', padding: '0 12px', height: '32px', borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', fontSize: 'var(--ui3-type-body-medium-fontsize)', 
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              width: '100%'
            }}
          >
            {getCreateButtonText(true, parseInt(pagesCount) || 1, lang)}
          </button>
        </div>

      </section>
    </div>
  );
}
