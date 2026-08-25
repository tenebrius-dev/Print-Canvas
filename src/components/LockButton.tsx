import type { FC } from 'react';
import { LinkIcon } from './Icons';

interface LockButtonProps {
  linked: boolean;
  onClick: () => void;
  title?: string;
}

export const LockButton: FC<LockButtonProps> = ({ linked, onClick, title }) => {
  return (
    <button
      type="button"
      className="ui3-icon-button"
      aria-pressed={linked}
      onClick={onClick}
      title={title}
    >
      <LinkIcon linked={linked} />
    </button>
  );
};

