import type { FC } from 'react';
import type { Preset, Orientation, Lang } from '../../types';
import { SectionTitle } from '../ui/SectionTitle';
import { SectionContainer } from '../ui/SectionContainer';
import { GroupLabel } from '../ui/GroupLabel';
import { Checkbox } from '../ui/Checkbox';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Input } from '../Input';
import { LinkIcon } from '../Icons';

interface SizeSectionProps {
  t: Record<string, string>;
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
  const langSwitcher = (
    <div style={{ display: 'flex', gap: '4px', fontSize: 'var(--ui3-type-body-small-fontsize)', fontWeight: 'var(--ui3-type-body-small-strong-fontweight)' }}>
      <button onClick={() => onLangChange('ENG')} style={{ color: lang === 'ENG' ? 'var(--ui3-text-brand)' : 'var(--ui3-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>ENG</button>
      <span style={{ color: 'var(--ui3-text-tertiary)' }}>/</span>
      <button onClick={() => onLangChange('RU')} style={{ color: lang === 'RU' ? 'var(--ui3-text-brand)' : 'var(--ui3-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>RU</button>
    </div>
  );

  const presetOptions: { value: Preset; label: string }[] = [
    { value: 'A5', label: 'A5' },
    { value: 'A4', label: 'A4' },
    { value: 'A3', label: 'A3' },
    { value: 'A2', label: 'A2' },
    { value: 'A1', label: 'A1' },
  ];

  const orientationOptions: { value: Orientation; label: string }[] = [
    { value: 'portrait', label: t.portrait },
    { value: 'landscape', label: t.landscape },
  ];

  return (
    <>
      <SectionTitle rightAction={langSwitcher} pb={12}>{t.step1}</SectionTitle>
      <SectionContainer gap={8}>
        <div style={{ paddingBottom: '0' }}>
          <SegmentedControl
            options={presetOptions}
            value={preset || '' as any}
            onChange={(val) => onPresetClick(val as Preset)}
          />
        </div>

        <div>
          <GroupLabel>{t.orientation}</GroupLabel>
          <SegmentedControl
            options={orientationOptions}
            value={orientation}
            onChange={(val) => onOrientationToggle(val as Orientation)}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', padding: '4px 0' }}>
          <Checkbox
            checked={facingPages}
            onChange={onFacingPagesChange}
            label={t.facing_pages}
          />
          {facingPages && (
            <Checkbox
              checked={firstPageSingle}
              onChange={onFirstPageSingleChange}
              label={t.first_page_single}
            />
          )}
        </div>

        <div>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <GroupLabel>{t.width}</GroupLabel>
              <Input label={t.width} unit={t.mm} value={width} onChange={onWidthChange} />
            </div>

            <button onClick={onToggleLink} style={{
              background: 'none', border: 'none', borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)', padding: '0',
              color: linked ? 'var(--ui3-text)' : 'var(--ui3-text-tertiary)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              height: '24px', width: '24px', marginBottom: '0'
            }}>
              <LinkIcon linked={linked} />
            </button>

            <div style={{ flex: 1 }}>
              <GroupLabel>{t.height}</GroupLabel>
              <Input label={t.height} unit={t.mm} value={height} onChange={onHeightChange} />
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
};
