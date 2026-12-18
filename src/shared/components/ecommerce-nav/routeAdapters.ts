import type { EcomNavRoute, SubRoute } from '../ecommerce-web/types';
import type { EcommerceCategory, EcommerceColumn } from './types';

export function toEcommerceCategories(routes: readonly EcomNavRoute[]): EcommerceCategory[] {
  return routes.map((route) => {
    const id = route.label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const groups = new Map<string, EcommerceColumn>();

    route.subRoutes?.forEach((subRoute) => {
      const title = subRoute.group ?? '';
      if (!groups.has(title)) groups.set(title, { title, links: [] });
      groups.get(title)?.links.push({
        label: subRoute.label,
        href: subRoute.route,
        image: subRoute.image,
        imageIndex: subRoute.imageIndex,
      });
    });

    return {
      id,
      label: route.label,
      href: route.route ?? `/${id}`,
      menu: groups.size ? [...groups.values()] : undefined,
    };
  });
}

export function toAnimatedRoutes(routes: readonly EcommerceCategory[]): EcomNavRoute[] {
  return routes.map((category) => ({
    label: category.label,
    route: category.href,
    subRoutes: category.menu?.flatMap((column): SubRoute[] =>
      column.links.map((link) => ({
        label: link.label,
        route: link.href,
        image: link.image,
        imageIndex: link.imageIndex,
        group: column.title,
      })),
    ),
  }));
}
