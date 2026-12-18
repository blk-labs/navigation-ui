# Enterprise navigation

## Demo

The Enterprise Dashboard section on `/`, the standalone `/enterprise-nav` page, and its own section in `/components`.

## Props and state

`EnterpriseNav` accepts `items`, `folders`, `utility`, `user`, `brandName`, `brandHref`, `activeHref`, `syncing`, `onSignOut`, and `className`. A navigation item can have nested `children` and a count or pill `badge`. `collapsed` with `onCollapsedChange` controls the sidebar width; `defaultCollapsed`, `defaultOpenIds`, and `defaultProfileOpen` set initial states.

## Variant and responsive behavior

There is one enterprise design. It is a full-height sidebar with expanded and icon-rail states, nested menus, search, and a profile menu. It does not switch to a separate mobile navigation layout; place it in a sized or scrollable frame for narrow previews.

## Copying this folder

The logo SVG is included here. Also copy `src/shared/components/utils/classNames.ts`, `src/shared/hooks/useOutsideClick.ts`, and `src/shared/utils/icon.ts`, or replace those imports. Install `@iconify/react` and `react-router-dom`; render inside a router.
