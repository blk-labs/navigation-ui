import type { ReactNode } from 'react';
import { ICON } from '@/shared/utils/icon';
import { renderIcon } from '../common/RenderIcon';

interface MobileNavIconProps {
  icon?: ReactNode | string;
  size?: number;
  className?: string;
}

function localPaths(icon: string): ReactNode {
  switch (icon) {
    case ICON.HOME:
    case ICON.HOME_FILLED:
      return (
        <>
          <path d="m3 10 9-7 9 7v10H3V10Z" />
          <path d="M9 20v-6h6v6" />
        </>
      );
    case ICON.CARDS:
    case ICON.CARDS_FILLED:
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18M7 15h4" />
        </>
      );
    case ICON.SEND:
    case ICON.SEND_FILLED:
      return <path d="M3 3 21 12 3 21l3-8 9-1-9-1-3-8Z" />;
    case ICON.INVEST:
    case ICON.INVEST_FILLED:
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M15 8.5c-.8-.7-1.8-1-3-1-1.8 0-3 .9-3 2.3 0 3.2 6 1.2 6 4.4 0 1.4-1.2 2.3-3 2.3-1.2 0-2.2-.3-3-1M12 6v12" />
        </>
      );
    case ICON.PROFILE:
      return (
        <>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </>
      );
    case ICON.PROFILE_FILLED:
      return (
        <>
          <circle cx="12" cy="8" r="3.5" fill="currentColor" />
          <path d="M5 20a7 7 0 0 1 14 0" fill="currentColor" />
        </>
      );
    case ICON.TIME:
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      );
    case 'griddy-icons:loan':
      return (
        <>
          <path d="M3 16h18l-2 4H5l-2-4ZM6 11l6-8 6 8-6 4-6-4Z" />
          <path d="M12 6v5" />
        </>
      );
    case ICON.PLUS:
      return <path d="M12 4v16M4 12h16" />;
    default:
      return null;
  }
}

export default function MobileNavIcon({ icon, size = 21, className }: MobileNavIconProps) {
  if (typeof icon !== 'string') return renderIcon(icon);
  const paths = localPaths(icon);
  if (!paths) return renderIcon(icon);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths}
    </svg>
  );
}
