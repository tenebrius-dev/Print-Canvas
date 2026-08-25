import { useState } from 'react';
import type { FC } from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { SectionContainer } from '../ui/SectionContainer';
import { GroupLabel } from '../ui/GroupLabel';
import { Input } from '../Input';
import { LockButton } from '../LockButton';
import { LinkedConnector } from '../ui/LinkedConnector';

interface BleedsSectionProps {
  t: import("../../i18n").Dict;
  isBrochure?: boolean;
  isBooklet?: boolean;
  facingPages?: boolean;
  // Standard simple fields (for non-brochures)
  bleed: string;
  margin: string;
  marginFold?: string;
  onBleedChange: (val: string) => void;
  onMarginChange: (val: string) => void;
  onMarginFoldChange?: (val: string) => void;
  // 4-way fields (for brochures)
  bleedTop: string;
  bleedBottom: string;
  bleedInside: string;
  bleedOutside: string;
  bleedsLinked: boolean;
  marginTop: string;
  marginBottom: string;
  marginInside: string;
  marginOutside: string;
  marginsLinked: boolean;
  onBleedTopChange: (val: string) => void;
  onBleedBottomChange: (val: string) => void;
  onBleedInsideChange: (val: string) => void;
  onBleedOutsideChange: (val: string) => void;
  onToggleBleedsLink: () => void;
  onMarginTopChange: (val: string) => void;
  onMarginBottomChange: (val: string) => void;
  onMarginInsideChange: (val: string) => void;
  onMarginOutsideChange: (val: string) => void;
  onToggleMarginsLink: () => void;
}

export const BleedsSection: FC<BleedsSectionProps> = ({
  t,
  isBrochure = false,
  isBooklet = false,
  facingPages = false,
  bleed,
  margin,
  marginFold,
  onBleedChange,
  onMarginChange,
  onMarginFoldChange,
  bleedTop,
  bleedBottom,
  bleedInside,
  bleedOutside,
  bleedsLinked,
  marginTop,
  marginBottom,
  marginInside,
  marginOutside,
  marginsLinked,
  onBleedTopChange,
  onBleedBottomChange,
  onBleedInsideChange,
  onBleedOutsideChange,
  onToggleBleedsLink,
  onMarginTopChange,
  onMarginBottomChange,
  onMarginInsideChange,
  onMarginOutsideChange,
  onToggleMarginsLink,
}) => {
  const [bTopFocus, setBTopFocus] = useState(false);
  const [bBottomFocus, setBBottomFocus] = useState(false);
  const [bInsideFocus, setBInsideFocus] = useState(false);
  const [bOutsideFocus, setBOutsideFocus] = useState(false);

  const [mTopFocus, setMTopFocus] = useState(false);
  const [mBottomFocus, setMBottomFocus] = useState(false);
  const [mInsideFocus, setMInsideFocus] = useState(false);
  const [mOutsideFocus, setMOutsideFocus] = useState(false);

  if (!isBrochure) {
    return (
      <>
        <SectionTitle>{t.step2}</SectionTitle>
        <SectionContainer gap={12}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel>{t.bleeds}</GroupLabel>
              <Input label={t.bleeds} unit={t.mm} value={bleed} onChange={onBleedChange} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <GroupLabel letterSpacing={isBooklet ? '-0.25px' : undefined}>{isBooklet ? t.margin_outer : t.margins}</GroupLabel>
              <Input label={isBooklet ? t.margin_outer : t.margins} unit={t.mm} value={margin} onChange={onMarginChange} />
            </div>

            {isBooklet && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <GroupLabel>{t.margin_fold}</GroupLabel>
                <Input label={t.margin_fold} unit={t.mm} value={marginFold || margin} onChange={onMarginFoldChange || onMarginChange} />
              </div>
            )}
          </div>
        </SectionContainer>
      </>
    );
  }

  const bleedsLockBtn = <LockButton linked={bleedsLinked} onClick={onToggleBleedsLink} />;
  const marginsLockBtn = <LockButton linked={marginsLinked} onClick={onToggleMarginsLink} />;

  return (
    <>
      <SectionTitle rightAction={bleedsLockBtn}>{t.bleeds}</SectionTitle>
      <SectionContainer gap={12}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{t.margin_top}</GroupLabel></div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{t.margin_bottom}</GroupLabel></div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{facingPages ? t.margin_inside : t.margin_left}</GroupLabel></div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{facingPages ? t.margin_outside : t.margin_right}</GroupLabel></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={t.margin_top} value={bleedTop} onChange={onBleedTopChange} onFocusStateChange={setBTopFocus} />
            </div>

            <LinkedConnector
              linked={bleedsLinked}
              leftActive={bTopFocus}
              rightActive={bBottomFocus}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={t.margin_bottom} value={bleedBottom} onChange={onBleedBottomChange} onFocusStateChange={setBBottomFocus} />
            </div>

            <LinkedConnector
              linked={bleedsLinked}
              rightDisabled={facingPages}
              leftActive={bBottomFocus}
              rightActive={bInsideFocus}
            />

            <div style={{ flex: 1, minWidth: 0 }} title={facingPages ? t.bleed_inside_disabled_hint : undefined}>
              <Input
                label={facingPages ? t.margin_inside : t.margin_left}
                value={facingPages ? '0' : bleedInside}
                onChange={onBleedInsideChange}
                disabled={facingPages}
                onFocusStateChange={setBInsideFocus}
              />
            </div>

            <LinkedConnector
              linked={bleedsLinked}
              leftDisabled={facingPages}
              leftActive={bInsideFocus}
              rightActive={bOutsideFocus}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={facingPages ? t.margin_outside : t.margin_right} value={bleedOutside} onChange={onBleedOutsideChange} onFocusStateChange={setBOutsideFocus} />
            </div>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
            <h2 style={{ 
              margin: 0, 
              padding: 0,
              fontSize: 'var(--ui3-type-body-medium-fontsize)', 
              lineHeight: '16px',
              fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', 
              color: 'var(--ui3-text)' 
            }}>
              {t.margins}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', margin: '-4px 0' }}>
              {marginsLockBtn}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{t.margin_top}</GroupLabel></div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{t.margin_bottom}</GroupLabel></div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{t.margin_inside}</GroupLabel></div>
            <div style={{ width: '8px', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}><GroupLabel>{t.margin_outside}</GroupLabel></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={t.margin_top} value={marginTop} onChange={onMarginTopChange} onFocusStateChange={setMTopFocus} />
            </div>

            <LinkedConnector
              linked={marginsLinked}
              leftActive={mTopFocus}
              rightActive={mBottomFocus}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={t.margin_bottom} value={marginBottom} onChange={onMarginBottomChange} onFocusStateChange={setMBottomFocus} />
            </div>

            <LinkedConnector
              linked={marginsLinked}
              leftActive={mBottomFocus}
              rightActive={mInsideFocus}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={t.margin_inside} value={marginInside} onChange={onMarginInsideChange} onFocusStateChange={setMInsideFocus} />
            </div>

            <LinkedConnector
              linked={marginsLinked}
              leftActive={mInsideFocus}
              rightActive={mOutsideFocus}
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <Input label={t.margin_outside} value={marginOutside} onChange={onMarginOutsideChange} onFocusStateChange={setMOutsideFocus} />
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
};
