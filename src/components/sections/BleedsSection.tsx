import type { FC } from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { SectionContainer } from '../ui/SectionContainer';
import { GroupLabel } from '../ui/GroupLabel';
import { Input } from '../Input';

interface BleedsSectionProps {
  t: Record<string, string>;
  bleed: string;
  margin: string;
  onBleedChange: (val: string) => void;
  onMarginChange: (val: string) => void;
}

export const BleedsSection: FC<BleedsSectionProps> = ({
  t,
  bleed,
  margin,
  onBleedChange,
  onMarginChange,
}) => {
  return (
    <>
      <SectionTitle>{t.step2}</SectionTitle>
      <SectionContainer>
        <div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.bleeds}</GroupLabel>
              <Input label={t.bleeds} unit={t.mm} value={bleed} onChange={onBleedChange} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.margins}</GroupLabel>
              <Input label={t.margins} unit={t.mm} value={margin} onChange={onMarginChange} />
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
};
