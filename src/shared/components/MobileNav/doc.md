# Mobile navigation

## Demo

Option 1 and Option 2 in the Mobile navigation section on `/`, side by side inside phone frames in `/components`.

## Props and state

`MobileNavBase` takes `routes`, `activeRoute`, and `onNavigate`. Each route has a `label` and `route`, with optional icons and a badge. `maxVisibleRoutes` defaults to 5. The parent owns the active route; clicking a tab calls `onNavigate`.

## Variant and responsive behavior

`variant="regular"` (default) renders a compact bottom tab bar. `variant="animated"` uses the same props and route data with animated selection. Both are phone navigation layouts; extra routes appear behind the more button. The parent frame controls the available width.

## Copying this folder

There are no local image assets. Also copy `src/shared/components/common/RenderIcon.tsx` and `src/shared/utils/icon.ts`, or replace those imports. Install `motion` for the animated variant; the `MobileNav` router wrapper also needs `react-router-dom`. `MobileNavBase` can be used with controlled route state without that wrapper.
