export interface SubRoute {
  label: string;
  route: string;
  image?: string;
  imageIndex?: number;
  group?: string;
}

export interface EcomNavRoute {
  label: string;
  /** Destination for categories without a submenu. */
  route?: string;
  subRoutes?: SubRoute[];
}

export interface EcomNavProps {
  routes: EcomNavRoute[];
  /**
   * Controlled active subroute for display/preview mode.
   * When defined, subroute links render as buttons and navigation
   * is handled via `onNavigate` instead of React Router `<Link>`.
   */
  activeSubRoute?: string;
  /** Called with the subroute's `route` string when clicked in controlled mode. */
  onNavigate?: (route: string) => void;
}

export interface MobileMenuProps {
  routes: EcomNavRoute[];
  openRoute: string | null;
  onToggle: (label: string) => void;
  activeSubRoute?: string;
  onNavigate?: (route: string) => void;
  onCategoryNavigate: (route: EcomNavRoute) => void;
  onClose: () => void;
}
