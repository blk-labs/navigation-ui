# Navigation UI Library

A source library of navigation components and interactive demos by BLK Labs. Clone the repository to explore the components, run the previews, and adapt the source for your project. This repository is not published as an npm package.

## Run locally

You need Node.js and Corepack. The project uses the Yarn version pinned in [`package.json`](package.json).

```bash
corepack enable
yarn install
yarn dev
```

Open the local URL printed by Vite. The app does not require environment variables.

Other useful commands:

| Command          | Purpose                                |
| ---------------- | -------------------------------------- |
| `yarn storybook` | Browse component stories on port 6006. |
| `yarn build`     | Type-check and build the app.          |
| `yarn lint`      | Run ESLint.                            |
| `yarn preview`   | Preview a completed build.             |

## Find your way around

| Location                                                       | What it contains                                                         |
| -------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [`src/app/routes.tsx`](src/app/routes.tsx)                     | App routes and standalone demo URLs.                                     |
| [`src/modules/pages`](src/modules/pages)                       | Page composition and demo-specific state.                                |
| [`src/modules/pages/playground`](src/modules/pages/playground) | Development gallery for testing component variants and viewport sizes.   |
| [`src/shared/components`](src/shared/components)               | Reusable component source, props, assets, and available stories or docs. |
| [`src/shared/components/home`](src/shared/components/home)     | Homepage showcase sections and their preview/code controls.              |
| [`src/shared/constants`](src/shared/constants)                 | Sample navigation data used by some demos.                               |
| [`public/images`](public/images)                               | Images used by the previews.                                             |

The `/` homepage introduces each navigation family. Select **Option 1** for regular and **Option 2** for animated where both are available. **Preview** lets you try the component. **Source** displays one selected component file, and **Copy file** copies that same file as plain text. These are source files, not self-contained usage snippets or complete component bundles. Follow their imports for types, child components, styles, and assets before moving them into another project. The demos in [`src/modules/pages`](src/modules/pages) and the example below show how to instantiate components and manage route state.

The `/components` URL is a development gallery backed by `src/modules/pages/playground`. It shows the navigation components together in web and mobile containers for testing. Standalone demo pages show a component in a full page where a route is listed below.

## Navigation components

| Family               | Regular / primary source                                                                                                           | Animated or alternate source                                                                                                        | Standalone demo                                          |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Website              | [`WebsiteNav`](src/shared/components/website-nav)                                                                                  | [`AnimatedCompanyNav`](src/shared/components/animated-company-nav)                                                                  | `/website-nav`, `/animated-company-nav`                  |
| Enterprise dashboard | [`EnterpriseNav`](src/shared/components/enterprise-nav)                                                                            | —                                                                                                                                   | `/enterprise-nav`                                        |
| Ecommerce            | [`EcommerceNavBase`](src/shared/components/ecommerce-nav) with `variant="regular"`                                                 | The same component with `variant="animated"`; its animated renderer lives in [`ecommerce-web`](src/shared/components/ecommerce-web) | `/ecommerce-nav` (regular)                               |
| Mobile               | [`MobileNavBase`](src/shared/components/MobileNav) with `variant="regular"`                                                        | The same component with `variant="animated"`                                                                                        | Homepage and `/components`                               |
| Government portal    | [`Navbar`](src/shared/components/Navbar), with [`UserPortal`](src/shared/components/UserPortal) for account and agency choices     | —                                                                                                                                   | Homepage and `/components`                               |
| Large SaaS platform  | [`Sidebar`](src/shared/components/Sidebar)                                                                                         | —                                                                                                                                   | Homepage and `/components`                               |
| Portfolio            | [`AnimatedPortfolioNav`](src/shared/components/animated-portfolio-nav) is the **boxy Option 1** design despite its historical name | [`AnimatedPortfolioTwoNav`](src/shared/components/animated-portfolio-two-nav) is the **dark overlay Option 2** design               | `/animated-portfolio-nav`, `/animated-portfolio-two-nav` |

Website and portfolio options are separate components with their own props. Mobile and ecommerce expose regular and animated designs through a `variant` prop. In a demo, pass the current route and its setter through `activeRoute`/`onNavigate` or `activeHref`/`onNavigate`, depending on the component. The [development gallery](src/modules/pages/playground/index.tsx) shows the controlled state and sample props for each family.

For example, MobileNav uses the same route data for both variants:

```tsx
import { useState } from 'react';
import { MobileNavBase } from '@/shared/components/MobileNav';
import { MobileNavRoutes } from '@/shared/constants';

function MobileNavigationExample() {
  const [activeRoute, setActiveRoute] = useState(MobileNavRoutes[0].route);

  // Change variant to "regular" for Option 1.
  return (
    <MobileNavBase
      routes={MobileNavRoutes}
      activeRoute={activeRoute}
      onNavigate={setActiveRoute}
      variant="animated"
    />
  );
}
```

The `@/` imports resolve to `src/` in this repository through [`vite.config.ts`](vite.config.ts) and [`tsconfig.app.json`](tsconfig.app.json). Adapt those paths and install the component's dependencies if you copy source into another project. Component-specific `doc.md` files and Storybook stories provide further details where available.

### Copying a component folder

Each navigation folder's `doc.md` now lists the shared helpers, hooks, packages, and router setup it needs. The SVG logos used by these navigations are kept in their respective folders, so copying one does not depend on another navigation folder for its image. The dark portfolio navigation keeps its existing PNG logo alongside its SVG assets. The ecommerce `EcommerceNavBase` variant wrapper requires **both** `ecommerce-nav` and `ecommerce-web`; copy both folders for Option 1 and Option 2. The homepage's **Copy file** button copies one source file, so use the folder documentation when assembling it in another project.

## Reuse and licensing

The components are intended to be free to use. A formal repository license has not yet been selected.
