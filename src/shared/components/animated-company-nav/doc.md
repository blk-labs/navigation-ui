# Animated company navigation

## Demo

Option 2 on `/`, web and mobile in `/components`, and standalone at `/animated-company-nav`.

## Props and state

`AnimatedCompanyNav` accepts `links`, `brandName`, `brandHref`, `primaryAction`, `secondaryAction`, `announcement`, and `className`. `activeHref` with `onNavigate` lets a preview update selection without changing pages. `defaultOpen` sets the initial panel state; `openHeight` confines it to a fixed preview.

## Variant and responsive behavior

This is the animated website option; the regular option is the separate `website-nav` component. The blue header expands to a purple menu with animated links. Below 960px of container width, the mobile header and menu fill the available phone height. `announcement={null}` hides the announcement.

## Copying this folder

The logo SVG is included here. Also copy `src/shared/components/common/PreviewLink.tsx`, `src/shared/components/utils/classNames.ts`, and `src/shared/hooks/useContainerWidth.ts`, or replace those imports. Install `motion` and `react-router-dom`; render inside a router.
