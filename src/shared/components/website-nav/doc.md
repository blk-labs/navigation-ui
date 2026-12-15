# Website navigation

## Demo

Option 1 on `/`, web and mobile in `/components`, and standalone at `/website-nav`.

## Props and state

`WebsiteNav` accepts `items` (links with optional category or directory menus), `brandName`, `brandHref`, `login`, `signup`, `announcement`, `offlineMessage`, and `className`. Pass `activeHref` and `onNavigate` to keep selection inside a preview; without them, links use React Router. `defaultOpenMenu` and `defaultMobileOpen` set the initial menu state.

## Variant and responsive behavior

This is the regular website header. Option 2 uses the separate `animated-company-nav` component with different props. Below 960px of container width, the desktop links collapse behind a menu button. The announcement sits below the header; `announcement={null}` hides it.

## Copying this folder

The logo SVG is included here. Also copy `src/shared/components/common/PreviewLink.tsx`, `src/shared/components/utils/classNames.ts`, `src/shared/hooks/useOutsideClick.ts`, and `src/shared/utils/icon.ts`, or replace those imports with equivalents. Install `motion`, `@iconify/react`, and `react-router-dom`; render inside a router.
