export interface PortfolioNavLink {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export interface PortfolioNavProps {
  brandName?: string;
  brandHref?: string;
  links?: readonly PortfolioNavLink[];
  activeHref?: string;
  /** Select a link without changing the browser route, as in the component gallery. */
  onNavigate?: (href: string) => void;
  defaultHoveredId?: string | null;
  /** Height of a fixed mobile preview frame. */
  mobileViewportHeight?: number;
  className?: string;
}

export type AnimatedPortfolioNavProps = PortfolioNavProps;
