import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
  rightLabel?: string;
  dividerBottom?: boolean;
}

interface FigmaDropdownProps<T extends string> {
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function FigmaDropdown<T extends string>({
  options,
  value,
  onChange,
}: FigmaDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredValue, setHoveredValue] = useState<T | null>(null);
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number; width: number }>({ top: 0, left: 0, width: 0 });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  const updatePosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const selectedIndex = options.findIndex((opt) => opt.value === value);
    const itemHeight = 24;
    const menuPaddingTop = 7;
    
    // Figma UI3 menu placement contract:
    // Left: trigger.left - 8px (FIGMA_MENU_LEFT_OFFSET)
    // Width: trigger.width + 16px (FIGMA_MENU_EXTRA_WIDTH)
    const leftOffset = 8;
    const extraWidth = 16;
    let width = rect.width + extraWidth;
    let left = rect.left - leftOffset;
    
    // Clamp horizontal bounds
    if (left < 6) left = 6;
    if (left + width > window.innerWidth - 6) {
      width = Math.min(width, window.innerWidth - 12);
      left = Math.max(6, window.innerWidth - width - 6);
    }

    // Calculate how many dividers appear before the selected index, and in total
    let dividersBeforeSelected = 0;
    let totalDividers = 0;
    options.forEach((opt, idx) => {
      if (opt.dividerBottom) {
        totalDividers++;
        if (selectedIndex >= 0 && idx < selectedIndex) {
          dividersBeforeSelected++;
        }
      }
    });

    const dividerHeight = 15; // 1px height + 7px margin-top + 7px margin-bottom
    const selectedOffsetTop = menuPaddingTop + (selectedIndex >= 0 ? selectedIndex : 0) * itemHeight + dividersBeforeSelected * dividerHeight;
    let top = rect.top - selectedOffsetTop;
    const totalMenuHeight = menuPaddingTop * 2 + options.length * itemHeight + totalDividers * dividerHeight;

    // Clamp vertical bounds inside viewport
    if (top < 6) top = 6;
    if (top + totalMenuHeight > window.innerHeight - 6) {
      top = Math.max(6, window.innerHeight - totalMenuHeight - 6);
    }

    setMenuPosition({ top, left, width });
  };

  const handleOpen = () => {
    updatePosition();
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        triggerRef.current && !triggerRef.current.contains(event.target as Node) &&
        menuRef.current && !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleScrollOrResize() {
      setIsOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen]);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        style={{
          boxSizing: 'border-box',
          width: '100%',
          height: '28px',
          padding: '0 0 0 9px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 24px',
          alignItems: 'center',
          borderRadius: 'var(--ui3-radius-control, 5px)',
          border: '1px solid var(--ui3-border, #E5E5E5)',
          backgroundColor: 'var(--ui3-bg, #FFFFFF)',
          color: 'var(--ui3-text, #1A1C1C)',
          fontFamily: 'Inter, sans-serif',
          fontSize: '11px',
          fontWeight: 400,
          letterSpacing: '0.055px',
          cursor: 'pointer',
          outline: 'none',
          textAlign: 'left'
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {selectedOption?.label}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', color: 'var(--ui3-icon-tertiary, #747878)' }}>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {/* Menu Panel Portal */}
      {isOpen && createPortal(
        <div
          ref={menuRef}
          role="listbox"
          style={{
            position: 'fixed',
            top: `${menuPosition.top}px`,
            left: `${menuPosition.left}px`,
            width: `${menuPosition.width}px`,
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            backgroundColor: 'var(--ui3-menu-bg, #222222)',
            color: 'var(--ui3-menu-text, #FFFFFF)',
            border: '1px solid var(--ui3-menu-border, #383838)',
            borderRadius: 'var(--ui3-radius-overlay, 13px)',
            boxShadow: 'var(--ui3-shadow-overlay, 0 5px 17px rgba(0,0,0,0.4))',
            padding: '7px 0',
            maxHeight: '349px',
            overflowX: 'hidden',
            overflowY: 'auto',
            boxSizing: 'border-box',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            const isHovered = opt.value === hoveredValue;

            return (
              <div key={opt.value} style={{ width: '100%' }}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  onMouseEnter={() => setHoveredValue(opt.value)}
                  onMouseLeave={() => setHoveredValue(null)}
                  style={{
                    position: 'relative',
                    display: 'block',
                    flex: '0 0 24px',
                    width: 'calc(100% - 14px)',
                    height: '24px',
                    minHeight: '24px',
                    margin: '0 7px',
                    padding: '4px 4px 4px 23px',
                    overflow: 'hidden',
                    border: 0,
                    borderRadius: 'var(--ui3-radius-control, 5px)',
                    backgroundColor: isHovered ? 'var(--ui3-bg-brand, #0d99ff)' : 'transparent',
                    color: isHovered ? 'var(--ui3-text-on-brand, #FFFFFF)' : 'var(--ui3-menu-text, #FFFFFF)',
                    fontSize: '11px',
                    fontWeight: 400,
                    letterSpacing: '0.055px',
                    textAlign: 'left',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'background-color 0.05s ease'
                  }}
                >
                  {/* Checkmark icon */}
                  {isSelected && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '4px',
                        left: '4px',
                        width: '16px',
                        height: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isHovered ? 'var(--ui3-icon-on-brand, #FFFFFF)' : 'var(--ui3-menu-icon, #FFFFFF)'
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M11.5841 3.723C11.6594 3.6169 11.773 3.54429 11.9009 3.52058C12.0288 3.49688 12.1609 3.52394 12.2691 3.59603C12.3774 3.66812 12.4533 3.77956 12.4808 3.9067C12.5082 4.03384 12.485 4.16667 12.4161 4.277L7.41614 11.777C7.37495 11.8384 7.3207 11.8899 7.25728 11.9279C7.19386 11.9659 7.12283 11.9894 7.04927 11.9968C6.97571 12.0041 6.90143 11.9951 6.83174 11.9705C6.76206 11.9458 6.69868 11.906 6.64614 11.854L3.64614 8.854C3.55226 8.76012 3.49951 8.63278 3.49951 8.5C3.49951 8.36723 3.55226 8.23989 3.64614 8.146C3.74003 8.05212 3.86737 7.99937 4.00014 7.99937C4.13292 7.99937 4.26026 8.05212 4.35414 8.146L6.92214 10.715L11.5841 3.723Z" fill="currentColor"/>
                      </svg>
                    </span>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{opt.label}</span>
                    {opt.rightLabel && (
                      <span style={{ fontWeight: 600 }}>{opt.rightLabel}</span>
                    )}
                  </div>
                </button>
                {opt.dividerBottom && (
                  <div
                    style={{
                      height: '1px',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      width: '100%',
                      margin: '7px 0',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </div>
  );
}
