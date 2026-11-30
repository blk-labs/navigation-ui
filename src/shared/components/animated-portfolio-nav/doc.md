# Animated portfolio navigation

Library component for a portfolio-site header with boxy icon pills that expand into text labels. The preview page is `src/modules/pages/animated-portfolio-nav` at `/animated-portfolio-nav`. The project homepage only links here. It does not render this component.

## What it renders

- Blue bar (`#3660da`) with the circular BLK mark on the left.
- Four menu pills on the right: Home, About, Portfolio, Blog.
- Default: `56×56` icon tiles (`#4b7ce6` fill, `#9cc0f4` border, white Remix icons).
- Hover / keyboard focus: the pill eases wider, changes to `#f5f6fa`, and the 14px label slides up as the icon slides out.
- The current page is exposed with `aria-current` but remains an icon tile until hovered or focused.

## Mobile menu

- Below 960px, the header has a Menu button on the left and the circular mark on the right.
- The Menu button grows into a blue panel anchored to its top-left corner. Links appear after the panel starts growing. Closing shrinks the panel back to the button.
- Hovering over the small button slides `Menu` out and `Close` in before opening. After the panel shrinks, the button holds `Close` for about 700 ms, then slides back to `Menu`.
- The panel uses four 69px rows with 36px icon tiles, light 28px labels, and thin dividers.
- Only the Close button dismisses the panel. Links can navigate while it stays open. Background scrolling is locked while it is open.

## Icons

Add Remix icons in `src/shared/utils/icon.ts`, then render them with Iconify:

```tsx
import { ICON } from '@/shared/utils/icon';
import { Icon } from '@iconify/react';

<Icon icon={ICON.HOME_LINE} fontSize={24} />;
```

## Usage

```tsx
import AnimatedPortfolioNav from '@/shared/components/animated-portfolio-nav';

<AnimatedPortfolioNav />;
```

Pass `links` to replace the defaults. `activeHref` overrides the router path. `defaultHoveredId` expands a pill on first render for stories.
