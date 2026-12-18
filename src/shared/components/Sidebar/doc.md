# Large SaaS sidebar

## Demo

The Large SaaS Platform section on `/` and the sidebar preview in `/components`.

## Props and state

`Sidebar` accepts optional `groups` (defaulting to `SIDEBAR_ROUTES`), `user`, and `className`. Pass `activeRoute` and `onNavigate` to select routes inside a preview; otherwise route links use React Router. Groups can contain nested `subRoutes`, alert counts, and pinned items. The sidebar manages hover panels and profile popovers internally.

## Variant and responsive behavior

There is one full-height sidebar design. It has no separate animated or mobile variant; narrow layouts should give it enough height and a scrollable frame rather than assuming it transforms into a bottom bar.

## Copying this folder

The logo SVG is included here and passed to the shared `Logo` component. Also copy `Logo`, `Search`, `Popover`, `common/RenderIcon`, `MobileNav` (for its `NavRoute` type), `utils/classNames`, `utils/icon`, and `constants` from `src/shared`, or replace those imports. Keep each helper's own source and assets together. Install `@iconify/react`, `motion`, and `react-router-dom`; render inside a router.
