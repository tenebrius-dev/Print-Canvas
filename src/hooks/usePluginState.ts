import { useState, useEffect, useRef } from 'react';
import type { Lang, Preset, Orientation } from '../types';
import { PRESETS } from '../types';
import { parseInput, formatOutput, calculateNet, calculateGross } from '../utils/calculator';
import { dict } from '../i18n';

export function usePluginState() {
  const [preset, setPreset] = useState<Preset>('A4');
  // Custom dimensions clear the preset, but keep the last selected category.
  const categoryRef = useRef(PRESETS.A4.category);
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [width, setWidth] = useState('210');
  const [height, setHeight] = useState('297');
  const [linked, setLinked] = useState(true);
  const [ratio, setRatio] = useState<number | null>(210 / 297);
  const [bleed, setBleed] = useState('5');
  const [bleedTop, setBleedTop] = useState('5');
  const [bleedBottom, setBleedBottom] = useState('5');
  const [bleedInside, setBleedInside] = useState('5');
  const [bleedOutside, setBleedOutside] = useState('5');
  const [bleedsLinked, setBleedsLinked] = useState(true);
  const [margin, setMargin] = useState('10');
  const [marginTop, setMarginTop] = useState('10');
  const [marginBottom, setMarginBottom] = useState('10');
  const [marginInside, setMarginInside] = useState('10');
  const [marginOutside, setMarginOutside] = useState('10');
  const [marginsLinked, setMarginsLinked] = useState(true);
  const [marginFold, setMarginFold] = useState('7');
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
  const bNum = parseInput(bleedTop) || parseInput(bleed) || 0;
  const bTopNum = parseInput(bleedTop) ?? bNum;
  const bBottomNum = parseInput(bleedBottom) ?? bNum;
  const bInsideNum = parseInput(bleedInside) ?? bNum;
  const bOutsideNum = parseInput(bleedOutside) ?? bNum;
  const mNum = parseInput(marginTop) || parseInput(margin) || 0;
  const mFoldNum = parseInput(marginFold) ?? mNum;
  const dpiNum = parseInput(dpi) || 300;

  const isBooklet = preset ? PRESETS[preset].category === 'BOOKLETS' : false;
  const displayWNum = facingPages && !isBooklet ? wNum * 2 : wNum;
  const { widthPx: netW, heightPx: netH } = calculateNet(displayWNum, hNum, dpiNum);
  
  const currentBleeds = {
    top: bTopNum,
    bottom: bBottomNum,
    inside: facingPages ? bOutsideNum : bInsideNum,
    outside: bOutsideNum
  };
  const { widthPx: grossW, heightPx: grossH } = calculateGross(displayWNum, hNum, currentBleeds, dpiNum);

  // Auto-detect preset from width/height
  useEffect(() => {
    // If current selected preset matches current dimensions, preserve it!
    if (preset && PRESETS[preset]) {
      const config = PRESETS[preset];
      const min = Math.min(config.width, config.height);
      const max = Math.max(config.width, config.height);
      const currentMin = Math.min(wNum, hNum);
      const currentMax = Math.max(wNum, hNum);

      if (currentMin === min && currentMax === max) {
        return;
      }
    }

    let matchedPreset: Preset = null;
    let matchedOrientation: Orientation = 'portrait';
    for (const [key, config] of Object.entries(PRESETS)) {
      const min = Math.min(config.width, config.height);
      const max = Math.max(config.width, config.height);
      const currentMin = Math.min(wNum, hNum);
      const currentMax = Math.max(wNum, hNum);

      if (currentMin === min && currentMax === max) {
        matchedPreset = key as Preset;
        matchedOrientation = wNum > hNum ? 'landscape' : 'portrait';
        break;
      }
    }
    setPreset(matchedPreset);
    if (matchedPreset) {
      categoryRef.current = PRESETS[matchedPreset].category;
      setOrientation(matchedOrientation);
    }
  }, [wNum, hNum, preset]);


  const handlePresetClick = (p: Preset) => {
    if (!p) return;
    const config = PRESETS[p];
    const categoryChanged = categoryRef.current !== config.category;
    categoryRef.current = config.category;

    // Natural category orientations: Business Cards and Booklets default to landscape.
    // Postcards, ISO A, and Flyers default to portrait.
    const defaultOrientation: Orientation = 
      (config.category === 'BUSINESS_CARDS' || config.category === 'BOOKLETS')
        ? 'landscape'
        : 'portrait';

    setOrientation(defaultOrientation);

    const presetWidth = defaultOrientation === 'landscape'
      ? Math.max(config.width, config.height) : Math.min(config.width, config.height);
    const presetHeight = defaultOrientation === 'landscape'
      ? Math.min(config.width, config.height) : Math.max(config.width, config.height);
    setWidth(presetWidth.toString());
    setHeight(presetHeight.toString());
    setRatio(presetWidth / presetHeight);

    const bStr = config.bleed.toString();
    setBleed(bStr);
    setBleedTop(bStr);
    setBleedBottom(bStr);
    setBleedInside(bStr);
    setBleedOutside(bStr);
    const mStr = config.margin.toString();
    setMargin(mStr);
    setMarginTop(mStr);
    setMarginBottom(mStr);
    setMarginInside(mStr);
    setMarginOutside(mStr);
    setMarginFold((config.marginFold ?? config.margin).toString());
    setPreset(p);
    if (categoryChanged) {
      setFirstPageSingle(false);
    }

    if (config.category === 'BOOKLETS') {
      if (categoryChanged) setFacingPages(true);
      if (categoryChanged || facingPages) {
        setPagesCount('2');
        setAutoSetPagesCount(true);
      }
    } else if (config.category === 'BROCHURES') {
      if (categoryChanged) setFacingPages(true);
      const minimumPages = !categoryChanged && firstPageSingle ? 3 : 2;
      if ((categoryChanged || facingPages) && parseInt(pagesCount) < minimumPages) {
        setPagesCount(String(minimumPages));
        setAutoSetPagesCount(true);
      }
    } else {
      if (categoryChanged) {
        setFacingPages(false);
        if (autoSetPagesCount) setPagesCount('1');
        setAutoSetPagesCount(false);
      }
      setBleedsLinked(true);
      setMarginsLinked(true);
    }
  };

  const handleOrientationToggle = (o: Orientation) => {
    if (o === orientation) return;
    setOrientation(o);
    setWidth(height);
    setHeight(width);
    if (ratio !== null && ratio > 0) {
      setRatio(1 / ratio);
    }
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

  const handleBleedTopChange = (val: string) => {
    setBleedTop(val);
    setBleed(val);
    if (bleedsLinked) {
      setBleedBottom(val);
      setBleedInside(val);
      setBleedOutside(val);
    }
  };

  const handleBleedBottomChange = (val: string) => {
    setBleedBottom(val);
    if (bleedsLinked) {
      setBleedTop(val);
      setBleed(val);
      setBleedInside(val);
      setBleedOutside(val);
    }
  };

  const handleBleedInsideChange = (val: string) => {
    setBleedInside(val);
    if (bleedsLinked) {
      setBleedTop(val);
      setBleed(val);
      setBleedBottom(val);
      setBleedOutside(val);
    }
  };

  const handleBleedOutsideChange = (val: string) => {
    setBleedOutside(val);
    if (bleedsLinked) {
      setBleedTop(val);
      setBleed(val);
      setBleedBottom(val);
      setBleedInside(val);
    }
  };

  const toggleBleedsLink = () => {
    setBleedsLinked(!bleedsLinked);
  };

  const handleMarginTopChange = (val: string) => {
    setMarginTop(val);
    setMargin(val);
    if (marginsLinked) {
      setMarginBottom(val);
      setMarginInside(val);
      setMarginOutside(val);
    }
  };

  const handleMarginBottomChange = (val: string) => {
    setMarginBottom(val);
    if (marginsLinked) {
      setMarginTop(val);
      setMargin(val);
      setMarginInside(val);
      setMarginOutside(val);
    }
  };

  const handleMarginInsideChange = (val: string) => {
    setMarginInside(val);
    if (marginsLinked) {
      setMarginTop(val);
      setMargin(val);
      setMarginBottom(val);
      setMarginOutside(val);
    }
  };

  const handleMarginOutsideChange = (val: string) => {
    setMarginOutside(val);
    if (marginsLinked) {
      setMarginTop(val);
      setMargin(val);
      setMarginBottom(val);
      setMarginInside(val);
    }
  };

  const toggleMarginsLink = () => {
    setMarginsLinked(!marginsLinked);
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
    if (wNum <= 0 || hNum <= 0) return;

    const mPx = Math.max(0, mNum) * dpiNum / 25.4;
    const mTopPx = Math.max(0, parseInput(marginTop) ?? mNum) * dpiNum / 25.4;
    const mBottomPx = Math.max(0, parseInput(marginBottom) ?? mNum) * dpiNum / 25.4;
    const mInsidePx = Math.max(0, parseInput(marginInside) ?? mNum) * dpiNum / 25.4;
    const mOutsidePx = Math.max(0, parseInput(marginOutside) ?? mNum) * dpiNum / 25.4;
    const mFoldPx = Math.max(0, mFoldNum) * dpiNum / 25.4;

    const bTopPx = Math.max(0, parseInput(bleedTop) ?? bNum) * dpiNum / 25.4;
    const bBottomPx = Math.max(0, parseInput(bleedBottom) ?? bNum) * dpiNum / 25.4;
    const bInsidePx = Math.max(0, parseInput(bleedInside) ?? bNum) * dpiNum / 25.4;
    const bOutsidePx = Math.max(0, parseInput(bleedOutside) ?? bNum) * dpiNum / 25.4;

    const wPx = wNum * dpiNum / 25.4;
    const hPx = hNum * dpiNum / 25.4;
    const rawBaseName = preset ? preset : `${formatOutput(wNum)}×${formatOutput(hNum)} mm`;
    const baseName = rawBaseName.replace(/_/g, ' ');
    const allEqual = bTopNum === bBottomNum && bTopNum === bInsideNum && bTopNum === bOutsideNum;
    const bleedStr = isNet
      ? ''
      : allEqual
        ? ` + bleeds ${bTopNum}`
        : ` + bleeds ${bTopNum}/${bBottomNum}/${bInsideNum}/${bOutsideNum}`;
    const bleedPx = bNum * dpiNum / 25.4;

    const bookletType = isBooklet ? preset : null;
    const safePagesCount = Math.max(1, Math.min(100, parseInt(pagesCount) || 1));

    parent.postMessage({ pluginMessage: {
      type: 'create-frame',
      payload: {
        preset,
        bookletType,
        baseName, bleedStr, 
        pageWidth: wPx, pageWidthMm: wNum, 
        pageHeight: hPx, dpi: dpiNum,
        bleedPx,
        bleedTopPx: bTopPx,
        bleedBottomPx: bBottomPx,
        bleedInsidePx: bInsidePx,
        bleedOutsidePx: bOutsidePx,
        marginPx: mPx,
        marginTopPx: mTopPx,
        marginBottomPx: mBottomPx,
        marginInsidePx: mInsidePx,
        marginOutsidePx: mOutsidePx,
        marginFoldPx: mFoldPx,
        isNet, pagesCount: safePagesCount,
        pagesDirection, pagesGap: Math.max(0, parseInput(pagesGap) || 0),
        facingPages, firstPageSingle
      }
    } }, '*');
  };

  const handleBleedChange = (val: string) => {
    setBleed(val);
    setBleedTop(val);
    setBleedBottom(val);
    setBleedInside(facingPages ? '0' : val);
    setBleedOutside(val);
  };

  const handleMarginChange = (val: string) => {
    setMargin(val);
    setMarginTop(val);
    setMarginBottom(val);
    setMarginInside(val);
    setMarginOutside(val);
  };

  const handleMarginFoldChange = (val: string) => {
    setMarginFold(val);
  };

  return {
    // State values
    preset, orientation, width, height, linked, bleed,
    bleedTop, bleedBottom, bleedInside, bleedOutside, bleedsLinked,
    margin, marginTop, marginBottom, marginInside, marginOutside, marginsLinked,
    marginFold, dpi,
    pagesCount, pagesDirection, pagesGap, facingPages, firstPageSingle, lang,
    // Derived
    t, wNum, hNum, bNum, mNum, mFoldNum, dpiNum, displayWNum, netW, netH, grossW, grossH,
    // Setters
    setBleed, setMargin, setMarginFold, setDpi, setPagesDirection, setPagesGap, setLang,
    // Handlers
    handlePresetClick, handleOrientationToggle, handleWidthChange, handleHeightChange,
    toggleLink, handleFacingPagesChange, handleFirstPageSingleChange,
    handleBleedChange, handleMarginChange, handleMarginFoldChange,
    handleBleedTopChange, handleBleedBottomChange, handleBleedInsideChange, handleBleedOutsideChange, toggleBleedsLink,
    handleMarginTopChange, handleMarginBottomChange, handleMarginInsideChange, handleMarginOutsideChange,
    toggleMarginsLink, handlePagesCountChange, handleCreateFigmaFrame,
  };
}
