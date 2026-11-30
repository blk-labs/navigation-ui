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
  defaultOpen?: boolean;
  defaultHoveredId?: string | null;
  className?: string;
}
