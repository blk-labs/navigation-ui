import type { FocusEventHandler, MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PreviewLinkProps {
  to: string;
  preview: boolean;
  className?: string;
  ariaLabel?: string;
  ariaCurrent?: 'page';
  onClick?: () => void;
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onFocus?: FocusEventHandler<HTMLElement>;
  children: ReactNode;
}

export default function PreviewLink({
  to,
  preview,
  className,
  ariaLabel,
  ariaCurrent,
  onClick,
  onMouseEnter,
  onFocus,
  children,
}: PreviewLinkProps) {
  if (preview) {
    return (
      <button
        type="button"
        className={className}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onFocus={onFocus}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      to={to}
      className={className}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
    >
      {children}
    </Link>
  );
}
