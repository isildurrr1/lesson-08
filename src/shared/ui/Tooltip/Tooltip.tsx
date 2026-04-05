import { useState, useRef, useContext } from 'react';
import ReactDOM from 'react-dom';
import { TooltipPosition } from './TooltipPosition';
import { ThemeContext } from '@shared/context/ThemeContext';
import styles from './Tooltip.module.css';

interface TooltipProps {
  content: string;
  position?: TooltipPosition;
  children: React.ReactNode;
}

interface Coords {
  top: number;
  left: number;
}

function getCoords(rect: DOMRect, position: TooltipPosition): Coords {
  const gap = 8;
  switch (position) {
    case TooltipPosition.Top:
      return { top: rect.top - gap, left: rect.left + rect.width / 2 };
    case TooltipPosition.Bottom:
      return { top: rect.bottom + gap, left: rect.left + rect.width / 2 };
    case TooltipPosition.Left:
      return { top: rect.top + rect.height / 2, left: rect.left - gap };
    case TooltipPosition.Right:
      return { top: rect.top + rect.height / 2, left: rect.right + gap };
  }
}

function getTransform(position: TooltipPosition): string {
  switch (position) {
    case TooltipPosition.Top:
      return 'translate(-50%, -100%)';
    case TooltipPosition.Bottom:
      return 'translate(-50%, 0)';
    case TooltipPosition.Left:
      return 'translate(-100%, -50%)';
    case TooltipPosition.Right:
      return 'translate(0, -50%)';
  }
}

export function Tooltip({ content, position = TooltipPosition.Top, children }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState<Coords>({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const { theme } = useContext(ThemeContext);

  const handleMouseEnter = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords(getCoords(rect, position));
    }
    setVisible(true);
  };

  const handleMouseLeave = () => {
    setVisible(false);
  };

  const tooltipRoot = document.getElementById('tooltip-root')!;

  return (
    <>
      <span ref={triggerRef} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        {children}
      </span>
      {visible &&
        ReactDOM.createPortal(
          <div
            className={styles.tooltip}
            data-theme={theme}
            style={{
              top: coords.top,
              left: coords.left,
              transform: getTransform(position),
            }}
          >
            {content}
          </div>,
          tooltipRoot,
        )}
    </>
  );
}
