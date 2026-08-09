import type { ReactNode, CSSProperties } from 'react';

const containerStyle: CSSProperties = {
  display: 'flex',
  backgroundColor: 'var(--ui3-bg-secondary)',
  padding: '0',
  borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)',
  gap: '0',
  height: '24px'
};

const itemStyle = (isSelected: boolean): CSSProperties => ({
  flex: 1,
  padding: 0,
  height: '100%',
  backgroundColor: isSelected ? 'var(--ui3-bg)' : 'transparent',
  border: 'none',
  boxShadow: isSelected ? '0 0 0 1px var(--ui3-border) inset' : 'none',
  color: isSelected ? 'var(--ui3-text)' : 'var(--ui3-text-secondary)',
  borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)',
  cursor: 'pointer',
  fontSize: 'var(--ui3-type-body-medium-fontsize)',
  fontWeight: isSelected ? 'var(--ui3-type-body-medium-strong-fontweight)' : 'var(--ui3-type-body-medium-fontweight)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});

export interface SegmentedOption<T extends string> {
  value: T;
  label?: string;
  icon?: ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  style?: CSSProperties;
}

export function SegmentedControl<T extends string>({ options, value, onChange, style }: SegmentedControlProps<T>) {
  return (
    <div style={{ ...containerStyle, ...style }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          style={itemStyle(value === opt.value)}
        >
          {opt.icon ?? opt.label ?? opt.value}
        </button>
      ))}
    </div>
  );
}
