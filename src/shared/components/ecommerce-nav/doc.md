# Ecommerce navigation

## Demo

Option 1 (regular) and Option 2 (animated) on `/`; both web and mobile in `/components`. The regular standalone page is `/ecommerce-nav`.

## Props and state

Use `EcommerceNavBase` with `routes`, `activeRoute`, and `onNavigate` for either option. Set `variant="regular"` (the default) or `variant="animated"`. The regular renderer also accepts `brandName`, `brandHref`, `breadcrumbs`, `offlineMessage`, `accountHref`, `helpHref`, `cartHref`, `onSearch`, and `className`. Routes can include link columns and images. `EcommerceNav` is the regular renderer if you need its lower-level `categories` API.

## Variant and responsive behavior

The base component maps the same route shape into regular or animated renderers; regular-only props are not passed to the animated renderer. The regular header changes to a compact menu and search below 960px of container width. The animated renderer has its own mobile menu and image-backed category panels.

## Copying this folder

The regular header's logo SVG is included here. `EcommerceNavBase` needs the sibling `ecommerce-web` folder for Option 2, even when you initially render Option 1. That folder has its own logo SVG. The pair also imports `Logo`, `Search`, `common/PreviewLink`, `utils/classNames`, `hooks/useOutsideClick`, `hooks/useContainerWidth`, and `utils/icon` from `src/shared`. Copy those modules or replace their imports. Install `@iconify/react`, `motion`, and `react-router-dom`; render inside a router. If you only need the regular design, import `EcommerceNav` directly instead of `EcommerceNavBase`.
