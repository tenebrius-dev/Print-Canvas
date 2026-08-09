import type { FC, ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  rightAction?: ReactNode;
  pb?: number;
}

export const SectionTitle: FC<SectionTitleProps> = ({ children, rightAction, pb = 8 }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `16px 16px ${pb}px 16px`, minHeight: '32px' }}>
    <h2 style={{ 
      margin: 0, 
      fontSize: 'var(--ui3-type-body-medium-fontsize)', 
      fontWeight: 'var(--ui3-type-body-medium-strong-fontweight)', 
      color: 'var(--ui3-text)' 
    }}>
      {children}
    </h2>
    {rightAction}
  </div>
);
