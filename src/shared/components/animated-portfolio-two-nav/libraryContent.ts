import { defaultLegalLinks, defaultLinks, defaultSocialLinks } from './content';
import type { PortfolioTwoFooterLink, PortfolioTwoNavLink } from './types';

export const portfolioTwoPagePath = '/animated-portfolio-two-nav';

function scopeHref(href: string) {
  if (href.startsWith('http')) return href;
  return href === '/' ? portfolioTwoPagePath : `${portfolioTwoPagePath}${href}`;
}

export const libraryPortfolioTwoLinks: PortfolioTwoNavLink[] = defaultLinks.map((link) => ({
  ...link,
  href: scopeHref(link.href),
  children: link.children?.map((child) => ({ ...child, href: scopeHref(child.href) })),
}));

function scopeFooter(links: readonly PortfolioTwoFooterLink[]): PortfolioTwoFooterLink[] {
  return links.map((link) => ({ ...link, href: scopeHref(link.href) }));
}

export const libraryPortfolioTwoLegalLinks = scopeFooter(defaultLegalLinks);
export const libraryPortfolioTwoSocialLinks = scopeFooter(defaultSocialLinks);
