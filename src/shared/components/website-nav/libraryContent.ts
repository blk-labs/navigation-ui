import { defaultLogin, defaultNavItems, defaultSignup } from './content';
import type { NavMenu, WebsiteNavItem } from './types';

export const websitePagePath = '/website-nav';

function scopeHref(href: string) {
  if (href === '/') return websitePagePath;
  return `${websitePagePath}${href}`;
}

function scopeMenu(menu: NavMenu): NavMenu {
  if (menu.kind === 'categories') {
    return {
      ...menu,
      columns: menu.columns.map((column) => ({
        ...column,
        items: column.items.map((item) => ({ ...item, href: scopeHref(item.href) })),
      })),
    };
  }

  return {
    ...menu,
    departments: menu.departments.map((link) => ({ ...link, href: scopeHref(link.href) })),
    groups: menu.groups.map((group) => ({
      ...group,
      links: group.links.map((link) => ({ ...link, href: scopeHref(link.href) })),
    })),
    rail: menu.rail?.map((link) => ({ ...link, href: scopeHref(link.href) })),
  };
}

export const libraryWebsiteItems: WebsiteNavItem[] = defaultNavItems.map((item) => ({
  ...item,
  href: scopeHref(item.href),
  menu: item.menu ? scopeMenu(item.menu) : undefined,
}));

export const libraryWebsiteLogin = { ...defaultLogin, href: scopeHref(defaultLogin.href) };
export const libraryWebsiteSignup = { ...defaultSignup, href: scopeHref(defaultSignup.href) };
