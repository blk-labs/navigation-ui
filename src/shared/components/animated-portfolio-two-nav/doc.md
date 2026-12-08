# Portfolio navigation: dark overlay

## Demo

Option 2 in the Portfolio website section on `/`, web and mobile previews in `/components`, and standalone at `/animated-portfolio-two-nav`.

## Props and state

`AnimatedPortfolioTwoNav` accepts `links` (including optional child links), `legalLinks`, `socialLinks`, `panelImageSrc`, `brandName`, `brandHref`, `activeHref`, and `className`. Pass `onNavigate` for in-place preview selection. `defaultOpen` and `defaultHoveredId` set initial states; `previewHeight` bounds the overlay inside a preview.

## Variant and responsive behavior

This is the dark Option 2; the blue boxy Option 1 is a separate component. The menu slides down as one panel. Below 960px of container width, it uses a full-screen dark menu without the desktop image rail, and child links expand beneath their parent. The image rail defaults to `panel-image.svg`.

## Copying this folder

The logo PNG, menu icon SVG, and panel image SVG are included here. Also copy `src/shared/components/common/PreviewLink.tsx`, `src/shared/components/utils/classNames.ts`, and `src/shared/utils/icon.ts`, or replace those imports. Install `@iconify/react`, `motion`, and `react-router-dom`; render inside a router.
