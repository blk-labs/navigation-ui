# Animated ecommerce renderer

## Demo

Option 2 in the Ecommerce navigation section on `/` and the animated web and mobile previews in `/components`.

## Props and state

`EcomNav` takes `routes` as `EcomNavRoute[]`, plus optional `activeSubRoute` and `onNavigate` for controlled selection. Most consumers should use `EcommerceNavBase` from `ecommerce-nav` with `variant="animated"`, `routes`, `activeRoute`, and `onNavigate`; its route adapter supplies this renderer.

## Variant and responsive behavior

This folder holds the animated renderer only. Category panels include link groups and optional images. It uses its own compact menu on narrow containers; the regular storefront header lives in `ecommerce-nav`.

## Copying this folder

The logo SVG is included here. `EcomNav` also imports `EcommerceIcon` from `ecommerce-nav`, plus `Logo`, `Search`, `utils/classNames`, and `hooks/useContainerWidth` from `src/shared`. Copy those modules or replace their imports. Install `@iconify/react`, `motion`, and `react-router-dom`; render inside a router. To expose both variants through one prop, copy the `ecommerce-nav` folder as well and use `EcommerceNavBase`.
