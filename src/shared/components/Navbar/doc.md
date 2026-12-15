# Government portal navigation

## Demo

The Government Portal section on `/`, plus web and mobile previews and a separate agency preview in `/components`.

## Props and state

`Navbar` requires `routes` and accepts `className` and `userPortal`. In a preview, pass `activeRoute` with `onNavigate` to keep selection local; without controlled state, links use React Router. `userPortal` supplies the account, roles, sign-out callback, and optional agency choices through `UserPortalProps`.

## Variant and responsive behavior

The base view has role switching. Supplying `agencies`, `activeAgency`, and `onAgencyChange` enables the agency switcher. These are account-menu variants, not separate nav components. At narrow container widths, the header hides the desktop route list and shows a menu icon; the current implementation does not open a mobile route drawer.

## Copying this folder

The logo SVG is included here and passed to the shared `Logo` component. Also copy `Logo`, `Popover`, `UserPortal`, `MobileNav` (for its `NavRoute` type), `utils/classNames`, and `utils/icon` from `src/shared`, or replace those imports. Keep each helper's own source and assets together. Install `@iconify/react` and `react-router-dom`; render inside a router.
