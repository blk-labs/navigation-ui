import {
  defaultAccountHref,
  defaultBreadcrumbs,
  defaultCartHref,
  defaultCategories,
  defaultHelpHref,
} from './content';
import type { EcommerceCategory, EcommerceColumn } from './types';

export const ecommercePagePath = '/ecommerce-nav';

function scopeHref(href: string) {
  if (href === '/') return ecommercePagePath;
  return `${ecommercePagePath}${href}`;
}

function scopeColumns(columns: readonly EcommerceColumn[]): EcommerceColumn[] {
  return columns.map((column) => ({
    ...column,
    links: column.links.map((link) => ({ ...link, href: scopeHref(link.href) })),
  }));
}

export const libraryCategories: EcommerceCategory[] = defaultCategories.map((category) => ({
  ...category,
  href: scopeHref(category.href),
  menu: category.menu ? scopeColumns(category.menu) : undefined,
}));

export const libraryBreadcrumbs = defaultBreadcrumbs.map((crumb) => ({
  ...crumb,
  href: scopeHref(crumb.href),
}));

export const libraryAccountHref = scopeHref(defaultAccountHref);
export const libraryHelpHref = scopeHref(defaultHelpHref);
export const libraryCartHref = scopeHref(defaultCartHref);
