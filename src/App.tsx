import { usePluginState } from './hooks/usePluginState';
import { Divider } from './components/ui/Divider';
import { SizeSection } from './components/sections/SizeSection';
import { BleedsSection } from './components/sections/BleedsSection';
import { DpiSection } from './components/sections/DpiSection';
import { PagesSection } from './components/sections/PagesSection';
import { ResultsSection } from './components/sections/ResultsSection';
import './index.css';

export default function App() {
  const {
    // State
    preset, orientation, width, height, linked, bleed, margin, dpi,
    pagesCount, pagesDirection, pagesGap, facingPages, firstPageSingle, lang,
    // Derived
    t, grossW, grossH, netW, netH,
    // Setters
    setBleed, setMargin, setDpi, setPagesDirection, setPagesGap, setLang,
    // Handlers
    handlePresetClick, handleOrientationToggle, handleWidthChange, handleHeightChange,
    toggleLink, handleFacingPagesChange, handleFirstPageSingleChange,
    handlePagesCountChange, handleCreateFigmaFrame,
  } = usePluginState();

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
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
        bleed={bleed}
        margin={margin}
        onBleedChange={setBleed}
        onMarginChange={setMargin}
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
      />
    </div>
  );
}
