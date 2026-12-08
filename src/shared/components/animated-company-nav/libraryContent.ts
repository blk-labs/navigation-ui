import { defaultLinks, defaultPrimaryAction, defaultSecondaryAction } from './content';
import type { CompanyNavLink } from './types';

export const animatedCompanyPagePath = '/animated-company-nav';

function scopeHref(href: string) {
  if (href === '/') return animatedCompanyPagePath;
  return `${animatedCompanyPagePath}${href}`;
}

export const libraryCompanyLinks: CompanyNavLink[] = defaultLinks.map((link) => ({
  ...link,
  href: scopeHref(link.href),
}));

export const libraryCompanyPrimaryAction = {
  ...defaultPrimaryAction,
  href: scopeHref(defaultPrimaryAction.href),
};

export const libraryCompanySecondaryAction = {
  ...defaultSecondaryAction,
  href: scopeHref(defaultSecondaryAction.href),
};
