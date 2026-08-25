import { useState, useEffect } from 'react';
import type { FC } from 'react';
import type { Preset, Orientation, Lang, PresetCategory } from '../../types';
import { PRESETS } from '../../types';
import { SectionTitle } from '../ui/SectionTitle';
import { SectionContainer } from '../ui/SectionContainer';
import { GroupLabel } from '../ui/GroupLabel';
import { Checkbox } from '../ui/Checkbox';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Input } from '../Input';
import { LockButton } from '../LockButton';
import { LinkedConnector } from '../ui/LinkedConnector';
import { FigmaDropdown } from '../ui/FigmaDropdown';

interface SizeSectionProps {
  t: import("../../i18n").Dict;
  lang: Lang;
  preset: Preset;
  orientation: Orientation;
  width: string;
  height: string;
  linked: boolean;
  facingPages: boolean;
  firstPageSingle: boolean;
  onLangChange: (lang: Lang) => void;
  onPresetClick: (preset: Preset) => void;
  onOrientationToggle: (orientation: Orientation) => void;
  onFacingPagesChange: (val: boolean) => void;
  onFirstPageSingleChange: (val: boolean) => void;
  onWidthChange: (val: string) => void;
  onHeightChange: (val: string) => void;
  onToggleLink: () => void;
}

export const SizeSection: FC<SizeSectionProps> = ({
  t,
  lang,
  preset,
  orientation,
  width,
  height,
  linked,
  facingPages,
  firstPageSingle,
  onLangChange,
  onPresetClick,
  onOrientationToggle,
  onFacingPagesChange,
  onFirstPageSingleChange,
  onWidthChange,
  onHeightChange,
  onToggleLink,
}) => {
  const [activeCategory, setActiveCategory] = useState<PresetCategory>('ISO_A');
  const [wFocused, setWFocused] = useState(false);
  const [hFocused, setHFocused] = useState(false);

  useEffect(() => {
    if (preset && PRESETS[preset]) {
      setActiveCategory(PRESETS[preset].category);
    }
  }, [preset]);

  const handleCategoryChange = (newCat: PresetCategory) => {
    setActiveCategory(newCat);
    const presetsInCat = Object.entries(PRESETS).filter(([_, config]) => config.category === newCat);
    if (presetsInCat.length > 0) {
      onPresetClick(presetsInCat[0][0] as Preset);
    }
  };

  const langSwitcher = (
    <div style={{ display: 'flex', gap: '4px', fontSize: 'var(--ui3-type-body-small-fontsize)', fontWeight: 'var(--ui3-type-body-small-fontweight)' }}>
      <button onClick={() => onLangChange('ENG')} style={{ color: lang === 'ENG' ? 'var(--ui3-text-brand)' : 'var(--ui3-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>ENG</button>
      <span style={{ color: 'var(--ui3-text-tertiary)' }}>/</span>
      <button onClick={() => onLangChange('RU')} style={{ color: lang === 'RU' ? 'var(--ui3-text-brand)' : 'var(--ui3-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>RU</button>
    </div>
  );

  const categoryOptions: { value: PresetCategory; label: string; dividerBottom?: boolean }[] = [
    { value: 'ISO_A', label: t.cat_ISO_A },
    { value: 'ISO_B', label: t.cat_ISO_B },
    { value: 'ISO_C', label: t.cat_ISO_C, dividerBottom: true },
    { value: 'BUSINESS_CARDS', label: t.cat_BUSINESS_CARDS },
    { value: 'FLYERS', label: t.cat_FLYERS },
    { value: 'POSTCARDS', label: t.cat_POSTCARDS, dividerBottom: true },
    { value: 'BOOKLETS', label: t.cat_BOOKLETS },
    { value: 'BROCHURES', label: t.cat_BROCHURES },
  ];

  const presetsForCategory = Object.entries(PRESETS)
    .filter(([_, config]) => config.category === activeCategory)
    .map(([key]) => ({
      value: key as Preset,
      label: t[`preset_${key}` as import('../../i18n').DictKey] || key
    }));

  const orientationOptions: { value: Orientation; label: string }[] = [
    { value: 'portrait', label: t.portrait },
    { value: 'landscape', label: t.landscape },
  ];

  const isSquare = (parseFloat(width) > 0 && parseFloat(width) === parseFloat(height)) || preset === 'POSTCARD_SQ' || preset === 'BROCHURE_SQ';

  return (
    <>
      <SectionTitle rightAction={langSwitcher}>{t.step1}</SectionTitle>
      <SectionContainer gap={12}>
        
        <FigmaDropdown
          options={categoryOptions}
          value={activeCategory}
          onChange={(val) => handleCategoryChange(val as PresetCategory)}
        />

        <SegmentedControl
          options={presetsForCategory}
          value={preset || '' as any}
          onChange={(val) => onPresetClick(val as Preset)}
          autoWidth={activeCategory === 'BOOKLETS'}
        />

        <div>
          <GroupLabel>{t.orientation}</GroupLabel>
          <SegmentedControl
            options={orientationOptions}
            value={orientation}
            onChange={(val) => onOrientationToggle(val as Orientation)}
            disabled={isSquare}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
          <Checkbox
            checked={facingPages}
            onChange={onFacingPagesChange}
            label={activeCategory === 'BOOKLETS' ? t.front_back : t.facing_pages}
          />
          {facingPages && activeCategory !== 'BOOKLETS' && (
            <Checkbox
              checked={firstPageSingle}
              onChange={onFirstPageSingleChange}
              label={t.first_page_single}
            />
          )}
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.width}</GroupLabel>
            </div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.height}</GroupLabel>
            </div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ width: '24px', flexShrink: 0 }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Input
                label={t.width}
                unit={t.mm}
                value={width}
                onChange={onWidthChange}
                onFocusStateChange={setWFocused}
              />
            </div>

            <LinkedConnector linked={linked} leftActive={wFocused} rightActive={hFocused} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <Input
                label={t.height}
                unit={t.mm}
                value={height}
                onChange={onHeightChange}
                onFocusStateChange={setHFocused}
              />
            </div>

            <div style={{ marginLeft: '8px', flexShrink: 0 }}>
              <LockButton linked={linked} onClick={onToggleLink} />
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
};
