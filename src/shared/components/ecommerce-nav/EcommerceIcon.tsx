import { Icon as IconifyIcon } from '@iconify/react';
import type { ReactNode, SVGProps } from 'react';
import { ICON } from '@/shared/utils/icon';

type EcommerceIconProps = SVGProps<SVGSVGElement> & {
  icon: string;
  fontSize?: number;
};

function localPaths(icon: string): ReactNode {
  switch (icon) {
    case ICON.SEARCH:
      return (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 5 5" />
        </>
      );
    case ICON.ACCOUNT:
    case 'ri:user-6-fill':
      return (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </>
      );
    case ICON.HELP:
    case 'ri:question-line':
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 4M12 17h.01" />
        </>
      );
    case ICON.CART:
    case 'ri:shopping-cart-2-fill':
      return (
        <>
          <path d="M2 4h2l2.3 11h12.5l2.2-8H5" />
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </>
      );
    case ICON.MENU:
      return <path d="M4 6h16M4 12h16M4 18h16" />;
    case ICON.WIFI_OFF:
      return (
        <>
          <path d="M2 9a16 16 0 0 1 16-1M6 13a10 10 0 0 1 9-1M10 17a4 4 0 0 1 3 0M12 21h.01M3 3l18 18" />
        </>
      );
    case ICON.ARROW_RIGHT:
      return <path d="m9 6 6 6-6 6" />;
    case 'ph:caret-down-bold':
      return <path d="m6 9 6 6 6-6" />;
    default:
      return null;
  }
}

export default function EcommerceIcon({ icon, fontSize = 18, ...props }: EcommerceIconProps) {
  const paths = localPaths(icon);
  if (!paths) {
    return (
      <IconifyIcon
        icon={icon}
        fontSize={fontSize}
        className={props.className}
        aria-hidden={props['aria-hidden']}
      />
    );
  }
  return (
    <svg
      width={fontSize}
      height={fontSize}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths}
    </svg>
  );
}
