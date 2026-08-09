import type { FC } from 'react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export const Checkbox: FC<CheckboxProps> = ({ checked, onChange, label }) => (
  <label className="ui3-checkbox-label" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' }}>
    <div className="ui3-checkbox-box" style={{ position: 'relative', width: '16px', height: '16px', flexShrink: 0 }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="ui3-checkbox-input"
        style={{
          appearance: 'none',
          WebkitAppearance: 'none',
          width: '16px',
          height: '16px',
          borderRadius: '2px',
          margin: 0,
          cursor: 'pointer',
          display: 'block',
        }}
      />
      {checked && (
        <svg
          style={{ position: 'absolute', top: '2px', left: '2px', pointerEvents: 'none' }}
          width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M2 6L5 9L10 3" stroke="var(--figma-color-icon, #000000)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
    <span style={{ fontSize: 'var(--ui3-type-body-medium-fontsize)', color: 'var(--figma-color-text, #1a1a1a)' }}>{label}</span>
  </label>
);
