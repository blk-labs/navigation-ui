# Animated portfolio prototype two navigation

Library component for the dark portfolio overlay menu. The preview page is `src/modules/pages/animated-portfolio-two-nav` at `/animated-portfolio-two-nav`. The project homepage only links here. It does not render this component.

## What it renders

- Closed bar on `#101116`: circular logo, two-line menu icon, bottom rule `#313341`.
- Open overlay: left image rail (~26% width on desktop), blur/dark panel with primary links, project/service sublinks, and footer legal/social links below the first viewport.
- The complete overlay slides down from above the viewport on open and slides back up on close (600 ms). Its image and links move together; links do not fade in separately.
- Active or hovered primary link uses `#f1f2f5`; siblings dim to 30% opacity. Idle labels are `#727487`; sublinks are `#52556c`.
- Hovering or focusing a Projects or Services sublink brightens it and dims its sibling sublinks with the same 200 ms transition.
- Primary type is `36px` / `44px` and sublinks are `24px` / `32px` on desktop, with a fixed secondary column matching the reference. On smaller screens they scale to `30px` and `20px`. The light font stack uses Segoe UI when Helvetica is unavailable.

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
