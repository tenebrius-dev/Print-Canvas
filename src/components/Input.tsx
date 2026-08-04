import type { InputHTMLAttributes, FC } from 'react';
import { useState } from 'react';
import '../index.css';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  unit?: string;
  value: string;
  onChange: (val: string) => void;
  onBlur?: () => void;
  error?: boolean;
}

export const Input: FC<InputProps> = ({ label, unit, value, onChange, onBlur, error, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  // Mappings for common labels to short Figma-like prefixes if possible,
  // or just use the label directly.
  let shortLabel = label;
  if (label === 'Ширина') shortLabel = 'Ш';
  else if (label === 'Width') shortLabel = 'W';
  if (label === 'Высота') shortLabel = 'В';
  else if (label === 'Height') shortLabel = 'H';
  if (label === 'Вылеты') shortLabel = 'В';
  else if (label === 'Bleeds') shortLabel = 'B';
  if (label === 'Поля') shortLabel = 'П';
  else if (label === 'Margins') shortLabel = 'M';
  if (label === 'DPI' || label === 'Количество' || label === 'Count' || label === 'Расстояние' || label === 'Gap') shortLabel = '';

  return (
    <div 
      style={{ 
        display: 'flex', 
        alignItems: 'center',
        backgroundColor: 'var(--ui3-bg-secondary)', // Matches Figma's dark gray input background
        border: `1px solid ${error ? 'var(--ui3-border-danger)' : isFocused ? 'var(--ui3-border-selected)' : 'transparent'}`,
        borderRadius: 'var(--ui3-size-radius-radius-medium, 5px)',
        height: '24px',
        padding: '0 8px',
        flex: 1,
        position: 'relative',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {shortLabel && (
        <span 
          style={{ 
            color: 'var(--ui3-text-tertiary)',
            fontSize: 'var(--ui3-type-body-medium-fontsize)',
            lineHeight: 'var(--ui3-type-body-medium-lineheight)',
            fontWeight: 'var(--ui3-type-body-medium-fontweight)',
            marginRight: '8px',
            userSelect: 'none'
          }}
        >
          {shortLabel}
        </span>
      )}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setIsFocused(false);
          if (onBlur) onBlur();
        }}
        style={{
          flex: 1,
          width: '100%',
          minWidth: '0px',
          backgroundColor: 'transparent',
          border: 'none',
          color: 'var(--ui3-text)',
          fontSize: 'var(--ui3-type-body-medium-fontsize)',
          lineHeight: 'var(--ui3-type-body-medium-lineheight)',
          fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)',
          fontFamily: 'var(--ui3-type-font-family-default)',
          outline: 'none',
          padding: 0
        }}
        {...props}
      />
      {unit && (
        <span 
          style={{ 
            color: 'var(--ui3-text-tertiary)',
            fontSize: 'var(--ui3-type-body-medium-fontsize)',
            lineHeight: 'var(--ui3-type-body-medium-lineheight)',
            fontWeight: 'var(--ui3-type-body-medium-fontweight)',
            marginLeft: '4px',
            userSelect: 'none'
          }}
        >
          {unit}
        </span>
      )}
    </div>
  );
};
