export interface CompanyNavLink {
  label: string;
  href: string;
}

export interface CompanyNavAction {
  label: string;
  href: string;
}

export interface AnimatedCompanyNavProps {
  brandName?: string;
  brandHref?: string;
  links?: readonly CompanyNavLink[];
  /** Controlled selected destination for demo and preview use. */
  activeHref?: string;
  onNavigate?: (href: string) => void;
  primaryAction?: CompanyNavAction;
  secondaryAction?: CompanyNavAction;
  announcement?: string | null;
  /** Override the expanded panel height when previewing inside a fixed-size frame. */
  openHeight?: number;
  defaultOpen?: boolean;
  className?: string;
}
