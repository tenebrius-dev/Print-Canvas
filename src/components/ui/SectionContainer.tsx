import type { FC, ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  gap?: number;
}

export const SectionContainer: FC<SectionContainerProps> = ({ children, gap = 16 }) => (
  <div style={{ padding: '0 16px 16px 16px', display: 'flex', flexDirection: 'column', gap: `${gap}px` }}>
    {children}
  </div>
);
