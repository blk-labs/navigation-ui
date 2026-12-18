import { defaultLinks } from './content';
import type { PortfolioNavLink } from './types';

export const portfolioPagePath = '/animated-portfolio-nav';

export const libraryPortfolioLinks: PortfolioNavLink[] = defaultLinks.map((link) => ({
  ...link,
  href: link.href === '/' ? portfolioPagePath : `${portfolioPagePath}${link.href}`,
}));
