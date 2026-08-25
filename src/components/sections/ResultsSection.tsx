import type { FC } from 'react';
import type { Lang } from '../../types';
import { GroupLabel } from '../ui/GroupLabel';
import { formatOutput } from '../../utils/calculator';
import { getCreateButtonText } from '../../i18n';

interface ResultsSectionProps {
  t: import("../../i18n").Dict;
  lang: Lang;
  grossW: number;
  grossH: number;
  netW: number;
  netH: number;
  pagesCount: string;
  onCreateFrame: (isNet: boolean) => void;
  justCreated?: boolean;
}

export const ResultsSection: FC<ResultsSectionProps> = ({
  t,
  lang,
  grossW,
  grossH,
  netW,
  netH,
  pagesCount,
  onCreateFrame,
  justCreated
}) => {
  const count = parseInt(pagesCount) || 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px' }}>
      
      {/* Gross (with bleeds) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <GroupLabel align="center">{t.format_bleedbox}</GroupLabel>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
          <span style={{ fontSize: 'var(--ui3-type-body-large-fontsize)', lineHeight: 'var(--ui3-type-body-large-lineheight)', fontWeight: 'var(--ui3-type-body-large-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(grossW)}</span>
          <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--ui3-text-tertiary)' }}>×</span>
          <span style={{ fontSize: 'var(--ui3-type-body-large-fontsize)', lineHeight: 'var(--ui3-type-body-large-lineheight)', fontWeight: 'var(--ui3-type-body-large-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(grossH)}</span>
          <span style={{ fontSize: 'var(--ui3-type-body-small-fontsize)', color: 'var(--ui3-text-secondary)', marginLeft: '4px' }}>{t.px}</span>
        </div>
        <button
          className="btn-primary"
          onClick={() => onCreateFrame(false)}
        >
          {justCreated ? '✓ ' + t.success : getCreateButtonText(false, count, lang)}
        </button>
      </div>

      {/* Net (without bleeds) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <GroupLabel align="center">{t.format_cropbox}</GroupLabel>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
          <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', lineHeight: 'var(--ui3-type-body-medium-lineheight)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(netW)}</span>
          <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--ui3-text-tertiary)' }}>×</span>
          <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', lineHeight: 'var(--ui3-type-body-medium-lineheight)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(netH)}</span>
          <span style={{ fontSize: 'var(--ui3-type-body-small-fontsize)', color: 'var(--ui3-text-secondary)', marginLeft: '4px' }}>{t.px}</span>
        </div>
        <button
          className="btn-secondary"
          onClick={() => onCreateFrame(true)}
        >
          {getCreateButtonText(true, count, lang)}
        </button>
      </div>

    </div>
  );
};
