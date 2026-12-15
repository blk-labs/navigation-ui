import { Icon as IconifyIcon } from '@iconify/react';
import type { ReactNode, SVGProps } from 'react';
import { ICON } from '@/shared/utils/icon';

type EnterpriseIconProps = SVGProps<SVGSVGElement> & {
  icon: string;
  fontSize?: number;
};

function localPaths(icon: string): ReactNode {
  switch (icon) {
    case ICON.DASHBOARD_GRID:
      return (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </>
      );
    case ICON.NOTIFICATION:
      return (
        <>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </>
      );
    case ICON.USER:
      return (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
        </>
      );
    case ICON.BRANCH:
      return (
        <>
          <circle cx="6" cy="4" r="1.5" />
          <circle cx="18" cy="7" r="1.5" />
          <circle cx="18" cy="18" r="1.5" />
          <path d="M6 5.5v12a4 4 0 0 0 4 4h3M6 12h8a4 4 0 0 0 4-4" />
        </>
      );
    case ICON.PRINTER:
      return (
        <>
          <path d="M6 9V3h12v6M6 18H4V9h16v9h-2" />
          <path d="M6 15h12v6H6zM17 12h1" />
        </>
      );
    case ICON.SETTINGS:
      return (
        <>
          <path
            d="M10 2h4l.6 2.1 1.7.7 1.9-1 2.8 2.8-1 1.9.7 1.7L23 11v4l-2.3.6-.7 1.7 1 1.9-2.8 2.8-1.9-1-1.7.7L14 23h-4l-.6-2.3-1.7-.7-1.9 1-2.8-2.8 1-1.9-.7-1.7L1 14v-4l2.3-.6.7-1.7-1-1.9L5.8 3l1.9 1 1.7-.7L10 2Z"
            transform="translate(0 -1) scale(1 .95)"
          />
          <circle cx="12" cy="12" r="3" />
        </>
      );
    case ICON.HEADPHONES:
      return (
        <>
          <path d="M3 13v-1a9 9 0 0 1 18 0v1M3 13h4v8H5a2 2 0 0 1-2-2v-6ZM17 13h4v6a2 2 0 0 1-2 2h-2v-8Z" />
        </>
      );
    case ICON.FOLDER:
      return (
        <path d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6Z" />
      );
    case ICON.ARROW_DOWN:
      return <path d="m6 9 6 6 6-6" />;
    case ICON.ARROW_UP:
      return <path d="m6 15 6-6 6 6" />;
    case ICON.ARROW_RIGHT:
      return <path d="m9 6 6 6-6 6" />;
    case ICON.SIDEBAR_FOLD:
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16m8-11-3 3 3 3" />
        </>
      );
    case ICON.SIDEBAR_UNFOLD:
      return (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16m5 5 3 3-3 3" />
        </>
      );
    case ICON.SEARCH:
      return (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 5 5" />
        </>
      );
    case ICON.REFRESH:
      return (
        <>
          <path d="M20 11a8 8 0 0 0-14-5L4 8M4 3v5h5M4 13a8 8 0 0 0 14 5l2-2m0 5v-5h-5" />
        </>
      );
    case ICON.LOGOUT:
      return (
        <>
          <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M13 7l5 5-5 5M8 12h10" />
        </>
      );
    default:
      return null;
  }
}

export default function EnterpriseIcon({ icon, fontSize = 18, ...props }: EnterpriseIconProps) {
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
