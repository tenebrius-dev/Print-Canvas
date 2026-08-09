import type { FC } from 'react';
import type { Lang } from '../../types';
import { GroupLabel } from '../ui/GroupLabel';
import { formatOutput } from '../../utils/calculator';
import { getCreateButtonText } from '../../i18n';

interface ResultsSectionProps {
  t: Record<string, string>;
  lang: Lang;
  grossW: number;
  grossH: number;
  netW: number;
  netH: number;
  pagesCount: string;
  onCreateFrame: (isNet: boolean) => void;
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
}) => {
  const count = parseInt(pagesCount) || 1;

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px' }}>
      {/* Gross (with bleeds) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <GroupLabel align="center">{t.format_bleedbox}</GroupLabel>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
          <span style={{ fontSize: 'var(--ui3-type-body-large-strong-fontsize)', lineHeight: 'var(--ui3-type-body-large-strong-lineheight)', fontWeight: 'var(--ui3-type-body-large-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(grossW)}</span>
          <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--ui3-text-tertiary)' }}>×</span>
          <span style={{ fontSize: 'var(--ui3-type-body-large-strong-fontsize)', lineHeight: 'var(--ui3-type-body-large-strong-lineheight)', fontWeight: 'var(--ui3-type-body-large-strong-fontweight)', color: 'var(--ui3-text)' }}>{formatOutput(grossH)}</span>
          <span style={{ fontSize: 'var(--ui3-type-body-small-fontsize)', color: 'var(--ui3-text-secondary)', marginLeft: '4px' }}>{t.px}</span>
        </div>
        <button
          onClick={() => onCreateFrame(false)}
          style={{
            backgroundColor: 'var(--ui3-bg-brand)', color: 'var(--ui3-text-on-brand)',
            border: 'none', padding: '0 12px', height: '32px', borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', fontSize: 'var(--ui3-type-body-medium-fontsize)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            width: '100%'
          }}
        >
          {getCreateButtonText(false, count, lang)}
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
          onClick={() => onCreateFrame(true)}
          style={{
            backgroundColor: 'transparent', color: 'var(--ui3-text)',
            border: '1px solid var(--ui3-border-strong)', padding: '0 12px', height: '32px', borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)', fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', fontSize: 'var(--ui3-type-body-medium-fontsize)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            width: '100%'
          }}
        >
          {getCreateButtonText(true, count, lang)}
        </button>
      </div>
    </section>
  );
};
