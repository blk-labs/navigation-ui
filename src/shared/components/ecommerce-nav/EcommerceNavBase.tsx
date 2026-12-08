import { useMemo } from 'react';
import EcomNav from '../ecommerce-web/EcomNav';
import EcommerceNav from './EcommerceNav';
import { toAnimatedRoutes } from './routeAdapters';
import type { EcommerceCategory, EcommerceNavProps } from './types';

export interface EcommerceNavBaseProps
  extends Pick<
    EcommerceNavProps,
    | 'brandName'
    | 'brandHref'
    | 'breadcrumbs'
    | 'offlineMessage'
    | 'accountHref'
    | 'helpHref'
    | 'cartHref'
    | 'onSearch'
    | 'className'
  > {
  routes: readonly EcommerceCategory[];
  activeRoute: string;
  onNavigate: (route: string) => void;
  variant?: 'regular' | 'animated';
}

export default function EcommerceNavBase({
  routes,
  activeRoute,
  onNavigate,
  variant = 'regular',
  brandName,
  brandHref,
  breadcrumbs,
  offlineMessage,
  accountHref,
  helpHref,
  cartHref,
  onSearch,
  className,
}: EcommerceNavBaseProps) {
  const animatedRoutes = useMemo(() => toAnimatedRoutes(routes), [routes]);

  if (variant === 'animated') {
    return (
      <EcomNav
        routes={animatedRoutes}
        activeSubRoute={activeRoute}
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <EcommerceNav
      categories={routes}
      activeHref={activeRoute}
      onNavigate={onNavigate}
      brandName={brandName}
      brandHref={brandHref}
      breadcrumbs={breadcrumbs}
      offlineMessage={offlineMessage}
      accountHref={accountHref}
      helpHref={helpHref}
      cartHref={cartHref}
      onSearch={onSearch}
      className={className}
    />
  );
}
