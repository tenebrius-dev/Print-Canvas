import type { FC } from 'react';
import type { Lang } from '../../types';
import { SectionTitle } from '../ui/SectionTitle';
import { SectionContainer } from '../ui/SectionContainer';
import { GroupLabel } from '../ui/GroupLabel';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Input } from '../Input';
import { DirectionVerticalIcon, DirectionHorizontalIcon } from '../Icons';

interface PagesSectionProps {
  t: import("../../i18n").Dict;
  lang: Lang;
  pagesCount: string;
  pagesDirection: 'vertical' | 'horizontal';
  pagesGap: string;
  disabled?: boolean;
  onPagesCountChange: (val: string) => void;
  onPagesDirectionChange: (val: 'vertical' | 'horizontal') => void;
  onPagesGapChange: (val: string) => void;
}

export const PagesSection: FC<PagesSectionProps> = ({
  t,
  lang,
  pagesCount,
  pagesDirection,
  pagesGap,
  disabled = false,
  onPagesCountChange,
  onPagesDirectionChange,
  onPagesGapChange,
}) => {
  const directionOptions = [
    { value: 'vertical' as const, icon: <DirectionVerticalIcon /> },
    { value: 'horizontal' as const, icon: <DirectionHorizontalIcon /> },
  ];

  const parsedCount = parseInt(pagesCount) || 1;
  const countUnit = lang === 'ENG' ? (parsedCount === 1 ? 'page' : 'pages') : t.pages_unit;

  return (
    <>
      <SectionTitle>{t.step4}</SectionTitle>
      <SectionContainer>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '88px', display: 'flex', flexDirection: 'column' }}>
            <GroupLabel>{t.count}</GroupLabel>
            <Input
              label={t.count}
              unit={countUnit}
              value={pagesCount}
              min={1}
              max={100}
              step={1}
              onChange={onPagesCountChange}
              disabled={disabled}
            />
          </div>
          <div style={{ width: '86px', display: 'flex', flexDirection: 'column' }}>
            <GroupLabel>{t.direction}</GroupLabel>
            <SegmentedControl
              options={directionOptions}
              value={pagesDirection}
              onChange={onPagesDirectionChange}
            />
          </div>
          <div style={{ flex: 1 }}>
            <GroupLabel>{t.gap}</GroupLabel>
            <Input label={t.gap} unit={t.px} value={pagesGap} onChange={onPagesGapChange} />
          </div>
        </div>
      </SectionContainer>
    </>
  );
};
