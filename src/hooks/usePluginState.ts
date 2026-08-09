import { useState, useEffect } from 'react';
import type { Lang, Preset, Orientation } from '../types';
import { PRESETS } from '../types';
import { parseInput, formatOutput, calculateGross, calculateNet } from '../utils/calculator';
import { dict } from '../i18n';

export function usePluginState() {
  const [preset, setPreset] = useState<Preset>('A4');
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [width, setWidth] = useState('210');
  const [height, setHeight] = useState('297');
  const [linked, setLinked] = useState(true);
  const [ratio, setRatio] = useState<number | null>(210 / 297);
  const [bleed, setBleed] = useState('5');
  const [margin, setMargin] = useState('10');
  const [dpi, setDpi] = useState('72');
  const [pagesCount, setPagesCount] = useState('1');
  const [autoSetPagesCount, setAutoSetPagesCount] = useState(false);
  const [pagesDirection, setPagesDirection] = useState<'vertical' | 'horizontal'>('horizontal');
  const [pagesGap, setPagesGap] = useState('40');
  const [facingPages, setFacingPages] = useState(false);
  const [firstPageSingle, setFirstPageSingle] = useState(false);
  const [lang, setLang] = useState<Lang>('ENG');

  const t = dict[lang];

  const wNum = parseInput(width) || 0;
  const hNum = parseInput(height) || 0;
  const bNum = parseInput(bleed) || 0;
  const mNum = parseInput(margin) || 0;
  const dpiNum = parseInput(dpi) || 300;

  const displayWNum = facingPages ? wNum * 2 : wNum;
  const { widthPx: netW, heightPx: netH } = calculateNet(displayWNum, hNum, dpiNum);
  const { widthPx: grossW, heightPx: grossH } = calculateGross(displayWNum, hNum, bNum, dpiNum);

  // Auto-detect preset from width/height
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

  // Auto-resize plugin window
  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      const root = document.getElementById('root');
      if (root) {
        const h = root.getBoundingClientRect().height;
        parent.postMessage({ pluginMessage: { type: 'resize', payload: { height: Math.ceil(h) } } }, '*');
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

  const handleFacingPagesChange = (val: boolean) => {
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
  };

  const handleFirstPageSingleChange = (val: boolean) => {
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
  };

  const handlePagesCountChange = (val: string) => {
    setPagesCount(val);
    setAutoSetPagesCount(false);
  };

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
        baseName, bleedStr, pageWidth: wPx, pageHeight: hPx, bleedPx,
        marginPx: mPx, isNet, pagesCount: parseInt(pagesCount) || 1,
        pagesDirection, pagesGap: parseInput(pagesGap) || 0,
        facingPages, firstPageSingle
      }
    } }, '*');
  };

  return {
    // State values
    preset, orientation, width, height, linked, bleed, margin, dpi,
    pagesCount, pagesDirection, pagesGap, facingPages, firstPageSingle, lang,
    // Derived
    t, wNum, hNum, bNum, mNum, dpiNum, displayWNum, netW, netH, grossW, grossH,
    // Setters
    setBleed, setMargin, setDpi, setPagesDirection, setPagesGap, setLang,
    // Handlers
    handlePresetClick, handleOrientationToggle, handleWidthChange, handleHeightChange,
    toggleLink, handleFacingPagesChange, handleFirstPageSingleChange,
    handlePagesCountChange, handleCreateFigmaFrame,
  };
}
