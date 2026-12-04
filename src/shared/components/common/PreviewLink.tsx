import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PreviewLinkProps {
  to: string;
  preview: boolean;
  className?: string;
  ariaLabel?: string;
  ariaCurrent?: 'page';
  onClick?: () => void;
  children: ReactNode;
}

export default function PreviewLink({
  to,
  preview,
  className,
  ariaLabel,
  ariaCurrent,
  onClick,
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
    >
      {children}
    </Link>
  );
}
