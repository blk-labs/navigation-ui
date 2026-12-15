export interface PortfolioTwoSubLink {
  label: string;
  mobileLabel?: string;
  href: string;
}

export interface PortfolioTwoNavLink {
  id: string;
  label: string;
  href: string;
  children?: readonly PortfolioTwoSubLink[];
}

export interface PortfolioTwoFooterLink {
  label: string;
  href: string;
}

export interface AnimatedPortfolioTwoNavProps {
  brandName?: string;
  brandHref?: string;
  links?: readonly PortfolioTwoNavLink[];
  legalLinks?: readonly PortfolioTwoFooterLink[];
  socialLinks?: readonly PortfolioTwoFooterLink[];
  panelImageSrc?: string;
  activeHref?: string;
  /** Select a destination without changing the browser route in previews. */
  onNavigate?: (href: string) => void;
  /** Constrain the overlay to a preview container of this height. */
  previewHeight?: number;
  defaultOpen?: boolean;
  defaultHoveredId?: string | null;
  className?: string;
}
