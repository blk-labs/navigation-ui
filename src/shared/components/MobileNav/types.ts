import type { ReactNode } from 'react';

type variant = 'regular' | 'animated';

export interface NavRoute {
  label: string;
  route: string;
  icon?: ReactNode | string;
  activeIcon?: ReactNode | string;
  badge?: number;
}

export interface BaseProps {
  routes: NavRoute[];
  activeRoute: string;
  onNavigate: (route: string) => void;
  maxVisibleRoutes?: number;
  variant?: variant;
}

export interface MobileNavProps {
  routes: NavRoute[];
  maxVisibleRoutes?: number;
}
