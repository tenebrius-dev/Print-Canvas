import { useEffect, useRef, useState } from 'react';
import { PRESETS } from './types';
import { usePluginState } from './hooks/usePluginState';
import { Divider } from './components/ui/Divider';
import { SizeSection } from './components/sections/SizeSection';
import { BleedsSection } from './components/sections/BleedsSection';
import { DpiSection } from './components/sections/DpiSection';
import { PagesSection } from './components/sections/PagesSection';
import { ResultsSection } from './components/sections/ResultsSection';
import './index.css';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    // State
    preset, orientation, width, height, linked,
    bleed, margin, marginFold,
    bleedTop, bleedBottom, bleedInside, bleedOutside, bleedsLinked,
    marginTop, marginBottom, marginInside, marginOutside, marginsLinked,
    dpi, pagesCount, pagesDirection, pagesGap, facingPages, firstPageSingle, lang,
    // Derived
    t, grossW, grossH, netW, netH,
    // Setters
    setDpi, setPagesDirection, setPagesGap, setLang,
    // Handlers
    handlePresetClick, handleOrientationToggle, handleWidthChange, handleHeightChange,
    toggleLink, handleFacingPagesChange, handleFirstPageSingleChange,
    handleBleedChange, handleMarginChange, handleMarginFoldChange,
    handleBleedTopChange, handleBleedBottomChange, handleBleedInsideChange, handleBleedOutsideChange, toggleBleedsLink,
    handleMarginTopChange, handleMarginBottomChange, handleMarginInsideChange, handleMarginOutsideChange,
    toggleMarginsLink, handlePagesCountChange, handleCreateFigmaFrame,
  } = usePluginState();

  const isBooklet = preset ? PRESETS[preset]?.category === 'BOOKLETS' : false;
  const isBrochure = preset ? PRESETS[preset]?.category === 'BROCHURES' : false;

  const [justCreated, setJustCreated] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(() => {
      if (containerRef.current) {
        const height = Math.ceil(containerRef.current.offsetHeight);
        if (height > 0) {
          parent.postMessage({ pluginMessage: { type: 'resize', payload: { height } } }, '*');
        }
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data?.pluginMessage?.type === 'frame-created') {
        setJustCreated(true);
        setTimeout(() => setJustCreated(false), 2000);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column' }}>
      <SizeSection
        t={t}
        lang={lang}
        preset={preset}
        orientation={orientation}
        width={width}
        height={height}
        linked={linked}
        facingPages={facingPages}
        firstPageSingle={firstPageSingle}
        onLangChange={setLang}
        onPresetClick={handlePresetClick}
        onOrientationToggle={handleOrientationToggle}
        onFacingPagesChange={handleFacingPagesChange}
        onFirstPageSingleChange={handleFirstPageSingleChange}
        onWidthChange={handleWidthChange}
        onHeightChange={handleHeightChange}
        onToggleLink={toggleLink}
      />

      <Divider />

      <BleedsSection
        t={t}
        isBrochure={isBrochure}
        isBooklet={isBooklet}
        facingPages={facingPages}
        bleed={bleed}
        margin={margin}
        marginFold={marginFold}
        onBleedChange={handleBleedChange}
        onMarginChange={handleMarginChange}
        onMarginFoldChange={handleMarginFoldChange}
        bleedTop={bleedTop}
        bleedBottom={bleedBottom}
        bleedInside={bleedInside}
        bleedOutside={bleedOutside}
        bleedsLinked={bleedsLinked}
        marginTop={marginTop}
        marginBottom={marginBottom}
        marginInside={marginInside}
        marginOutside={marginOutside}
        marginsLinked={marginsLinked}
        onBleedTopChange={handleBleedTopChange}
        onBleedBottomChange={handleBleedBottomChange}
        onBleedInsideChange={handleBleedInsideChange}
        onBleedOutsideChange={handleBleedOutsideChange}
        onToggleBleedsLink={toggleBleedsLink}
        onMarginTopChange={handleMarginTopChange}
        onMarginBottomChange={handleMarginBottomChange}
        onMarginInsideChange={handleMarginInsideChange}
        onMarginOutsideChange={handleMarginOutsideChange}
        onToggleMarginsLink={toggleMarginsLink}
      />

      <Divider />

      <DpiSection
        t={t}
        dpi={dpi}
        onDpiChange={setDpi}
      />

      <Divider />

      <PagesSection
        t={t}
        lang={lang}
        pagesCount={pagesCount}
        pagesDirection={pagesDirection}
        pagesGap={pagesGap}
        disabled={isBooklet}
        onPagesCountChange={handlePagesCountChange}
        onPagesDirectionChange={setPagesDirection}
        onPagesGapChange={setPagesGap}
      />

      <Divider />

      <ResultsSection
        t={t}
        lang={lang}
        grossW={grossW}
        grossH={grossH}
        netW={netW}
        netH={netH}
        pagesCount={pagesCount}
        onCreateFrame={handleCreateFigmaFrame}
        justCreated={justCreated}
      />
    </div>
  );
}
