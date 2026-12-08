# Portfolio navigation: boxy menu

## Demo

Option 1 in the Portfolio website section on `/`, a web preview in `/components`, and standalone at `/animated-portfolio-nav`.

## Props and state

`AnimatedPortfolioNav` accepts `links` with `id`, `label`, `href`, and `icon`, plus `brandName`, `brandHref`, `className`, and `activeHref`. Pass `onNavigate` to select links inside a preview without changing routes. `defaultHoveredId` sets an initial expanded pill; `mobileViewportHeight` fits the mobile menu inside a fixed frame.

## Variant and responsive behavior

This is the blue boxy Option 1, despite the historical component name. Option 2 is the separate `animated-portfolio-two-nav` design. At container widths below 960px, the icon tiles become a menu button that expands into a blue mobile panel.

## Copying this folder

The logo SVG is included here. Also copy `src/shared/components/common/PreviewLink.tsx`, `src/shared/components/utils/classNames.ts`, and `src/shared/utils/icon.ts`, or replace those imports. Install `@iconify/react`, `motion`, and `react-router-dom`; render inside a router.
