import type { FC } from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { SectionContainer } from '../ui/SectionContainer';
import { GroupLabel } from '../ui/GroupLabel';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Input } from '../Input';

interface DpiSectionProps {
  t: import("../../i18n").Dict;
  dpi: string;
  onDpiChange: (val: string) => void;
}

export const DpiSection: FC<DpiSectionProps> = ({
  t,
  dpi,
  onDpiChange,
}) => {
  const dpiOptions = [
    { value: '72', label: '72' },
    { value: '96', label: '96' },
    { value: '150', label: '150' },
    { value: '300', label: '300' },
  ];

  return (
    <>
      <SectionTitle>{t.step3}</SectionTitle>
      <SectionContainer>
        <div>
          <GroupLabel>{t.resolution}</GroupLabel>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '88px', display: 'flex' }}>
              <Input label="DPI" unit={t.dpi.toLowerCase()} value={dpi} onChange={onDpiChange} />
            </div>
            <div style={{ flex: 1 }}>
              <SegmentedControl
                options={dpiOptions}
                value={dpi}
                onChange={onDpiChange}
              />
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
};
