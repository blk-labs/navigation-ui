# Animated portfolio prototype two navigation

Library component for the dark portfolio overlay menu. The preview page is `src/modules/pages/animated-portfolio-two-nav` at `/animated-portfolio-two-nav`. The project homepage only links here. It does not render this component.

## What it renders

- Closed bar on `#101116`: circular logo, two-line menu icon, bottom rule `#313341`.
- Desktop open overlay: left image rail (~26% width), blur/dark panel with primary links, project/service sublinks, and footer legal/social links below the first viewport.
- The complete overlay slides down from above the viewport on open and slides back up on close (600 ms). Its image and links move together; links do not fade in separately.
- Active or hovered primary link uses `#f1f2f5`; siblings dim to 30% opacity. Idle labels are `#727487`; sublinks are `#52556c`.
- Hovering or focusing a Projects or Services sublink brightens it and dims its sibling sublinks with the same 200 ms transition.
- Desktop primary type is `36px` / `44px` and sublinks are `24px` / `32px`, with a fixed secondary column matching the reference. The light font stack uses Segoe UI when Helvetica is unavailable.

## Mobile menu

- The closed header is 128px tall with a 52px mark, larger two-line menu icon, and bottom rule.
- The overlay keeps the vertical slide but uses a full-screen dark gradient without the desktop image rail.
- Primary links are stacked in 60px rows. Projects and Services expand one at a time; their six sublinks appear below the selected row while later rows move down.
- Legal links sit at the lower left and social links at the lower right. Expanding a section pushes them below the first viewport, where they remain available by scrolling.
- Service sublinks use their full names on mobile while keeping the shorter desktop labels.

## Image placeholder

The left rail uses `panel-image.svg` in this folder. Replace that file locally when you have the final art. Pass `panelImageSrc` to point at another asset.

## Icons

The closed menu trigger is the local `menu-icon.svg` (two bars). Close uses Remix via Iconify:

```tsx
import { ICON } from '@/shared/utils/icon';
import { Icon } from '@iconify/react';

<Icon icon={ICON.CLOSE} fontSize={14} />;
```

## Usage

```tsx
import AnimatedPortfolioTwoNav from '@/shared/components/animated-portfolio-two-nav';

<AnimatedPortfolioTwoNav />;
```

`defaultOpen` and `defaultHoveredId` are for stories. `activeHref` overrides the router path.
