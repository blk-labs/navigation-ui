import MobileFrame from '@/shared/components/MobileFrame/MobileFrame';
import { MobileNavBase } from '@/shared/components/MobileNav';
import { Navbar } from '@/shared/components/Navbar';
import { Container } from '@/shared/components/layout';
import { GOV_PORTAL_ROUTES, MobileNavRoutes, SIDEBAR_ROUTES, navRoutes } from '@/shared/constants';
import type { UserPortalProps } from '@/shared/components/UserPortal';
import { useState } from 'react';
import Sidebar from '@/shared/components/Sidebar';
import { EcommerceNavBase, toEcommerceCategories } from '@/shared/components/ecommerce-nav';
import {
  ecommercePagePath,
  libraryAccountHref,
  libraryBreadcrumbs,
  libraryCartHref,
  libraryCategories,
  libraryHelpHref,
} from '@/shared/components/ecommerce-nav/libraryContent';
import WebsiteNav from '@/shared/components/website-nav';
import AnimatedCompanyNav from '@/shared/components/animated-company-nav';
import AnimatedPortfolioNav from '@/shared/components/animated-portfolio-nav';
import AnimatedPortfolioTwoNav from '@/shared/components/animated-portfolio-two-nav';
import {
  libraryPortfolioLinks,
  portfolioPagePath,
} from '@/shared/components/animated-portfolio-nav/libraryContent';
import {
  libraryPortfolioTwoLegalLinks,
  libraryPortfolioTwoLinks,
  libraryPortfolioTwoSocialLinks,
  portfolioTwoPagePath,
} from '@/shared/components/animated-portfolio-two-nav/libraryContent';
import {
  libraryWebsiteItems,
  libraryWebsiteLogin,
  libraryWebsiteSignup,
  websitePagePath,
} from '@/shared/components/website-nav/libraryContent';
import {
  animatedCompanyPagePath,
  libraryCompanyLinks,
  libraryCompanyPrimaryAction,
  libraryCompanySecondaryAction,
} from '@/shared/components/animated-company-nav/libraryContent';

const animatedEcommerceRoutes = toEcommerceCategories(navRoutes);

const DEMO_ROLES: UserPortalProps['roles'] = [
  { label: 'Business rep', value: 'business_rep' },
  { label: 'Citizen', value: 'citizen' },
];

const DEMO_AGENCIES: UserPortalProps['agencies'] = [
  { label: 'Agency 1', value: 'agency_1' },
  { label: 'Agency 2', value: 'agency_2' },
];

export default function Playground() {
  const [active, setActive] = useState(MobileNavRoutes[0]?.route ?? '');
  const [activeNavRoute, setActiveNavRoute] = useState(GOV_PORTAL_ROUTES[0]?.route ?? '');
  const [activeSidebarRoute, setActiveSidebarRoute] = useState(
    SIDEBAR_ROUTES[0]?.routes[0]?.route ?? '/dashboard',
  );
  const [activeRegularEcomRoute, setActiveRegularEcomRoute] = useState(
    libraryCategories.at(0)?.menu?.at(0)?.links.at(0)?.href ?? libraryCategories.at(0)?.href ?? '',
  );
  const [activeAnimatedEcomRoute, setActiveAnimatedEcomRoute] = useState(
    animatedEcommerceRoutes.at(0)?.menu?.at(0)?.links.at(0)?.href ??
      animatedEcommerceRoutes.at(0)?.href ??
      '',
  );
  const [activeWebsiteRoute, setActiveWebsiteRoute] = useState(
    libraryWebsiteItems.at(0)?.href ?? '',
  );
  const [activeAnimatedCompanyRoute, setActiveAnimatedCompanyRoute] = useState(
    libraryCompanyLinks.at(0)?.href ?? '',
  );
  const [activePortfolioHref, setActivePortfolioHref] = useState(
    libraryPortfolioLinks.at(0)?.href ?? '',
  );
  const [activePortfolioTwoHref, setActivePortfolioTwoHref] = useState(
    libraryPortfolioTwoLinks.at(0)?.href ?? '',
  );

  // UserPortal state
  const [role, setRole] = useState(DEMO_ROLES[0].value);
  const [agency, setAgency] = useState(DEMO_AGENCIES?.[0].value);

  /** Base variant — no agency switcher */
  const basePortal: UserPortalProps = {
    user: { name: 'Steven Olakunle', subtitle: 'Business rep' },
    roles: DEMO_ROLES,
    activeRole: role,
    onRoleChange: setRole,
    onSignOut: () => {
      console.log('sign out');
    },
  };

  /** Agency variant — with agency switcher */
  const agencyPortal: UserPortalProps = {
    ...basePortal,
    user: { name: 'Steven Olakunle' },
    agencies: DEMO_AGENCIES,
    activeAgency: agency,
    onAgencyChange: setAgency,
  };

  /** Sidebar user configuration */
  const sidebarUser = {
    name: 'Steven Olakunle',
    email: 'admin@mail.com',
    roles: DEMO_ROLES,
    activeRole: role,
    onRoleChange: setRole,
    onSignOut: () => {
      console.log('sign out');
    },
  };

  const regularEcommerceProps = {
    routes: libraryCategories,
    activeRoute: activeRegularEcomRoute,
    onNavigate: setActiveRegularEcomRoute,
    brandHref: ecommercePagePath,
    breadcrumbs: libraryBreadcrumbs,
    accountHref: libraryAccountHref,
    helpHref: libraryHelpHref,
    cartHref: libraryCartHref,
  };
  const animatedEcommerceProps = {
    routes: animatedEcommerceRoutes,
    activeRoute: activeAnimatedEcomRoute,
    onNavigate: setActiveAnimatedEcomRoute,
  };
  const websiteProps = {
    items: libraryWebsiteItems,
    activeHref: activeWebsiteRoute,
    onNavigate: setActiveWebsiteRoute,
    brandHref: websitePagePath,
    login: libraryWebsiteLogin,
    signup: libraryWebsiteSignup,
  };
  const animatedCompanyProps = {
    links: libraryCompanyLinks,
    activeHref: activeAnimatedCompanyRoute,
    onNavigate: setActiveAnimatedCompanyRoute,
    brandHref: animatedCompanyPagePath,
    primaryAction: libraryCompanyPrimaryAction,
    secondaryAction: libraryCompanySecondaryAction,
  };
  const portfolioProps = {
    brandHref: portfolioPagePath,
    links: libraryPortfolioLinks,
    activeHref: activePortfolioHref,
    onNavigate: setActivePortfolioHref,
  };
  const portfolioTwoProps = {
    brandHref: portfolioTwoPagePath,
    links: libraryPortfolioTwoLinks,
    legalLinks: libraryPortfolioTwoLegalLinks,
    socialLinks: libraryPortfolioTwoSocialLinks,
    activeHref: activePortfolioTwoHref,
    onNavigate: setActivePortfolioTwoHref,
  };

  return (
    <div className="bg-primary p-5 col-center min-h-screen">
      <section className="w-full h-max px-6 flex flex-col gap-15 items-center">
        <div id="mobile-navigation" className="flex w-full items-center flex-col gap-6">
          <div>
            <h2 className="text-gray-50 text-2xl font-medium">Mobile Navigation</h2>
          </div>
          <Container className="bg-neutral-200! flex items-center justify-between h-max p-6  w-full">
            <div>
              <h4 className="font-medium mb-4 text-3xl">Regular</h4>
              <MobileFrame size="md">
                <MobileNavBase
                  routes={MobileNavRoutes}
                  activeRoute={active}
                  onNavigate={setActive}
                />
              </MobileFrame>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-3xl">Animated</h4>
              <MobileFrame size="md">
                <MobileNavBase
                  routes={MobileNavRoutes}
                  activeRoute={active}
                  onNavigate={setActive}
                  variant="animated"
                />
              </MobileFrame>
            </div>
          </Container>
        </div>

        {/* ── Base variant (no agencies) ── */}
        <div id="government-portal" className="flex w-full items-center flex-col gap-6">
          <div>
            <h2 className="text-gray-50 text-2xl font-medium">Government Portal</h2>
          </div>
          <Container className="bg-neutral-200! h-max p-6  w-full">
            <Navbar
              routes={GOV_PORTAL_ROUTES}
              activeRoute={activeNavRoute}
              onNavigate={setActiveNavRoute}
              userPortal={basePortal}
            />
          </Container>

          <div className="flex w-full items-center flex-col gap-6">
            <div>
              <h2 className="text-gray-50 text-2xl font-medium">Government Portal (Mobile)</h2>
            </div>
            <Container className="bg-neutral-200 p-6 ">
              <MobileFrame className="p-0!" size="md">
                <Navbar
                  routes={GOV_PORTAL_ROUTES}
                  activeRoute={activeNavRoute}
                  onNavigate={setActiveNavRoute}
                  userPortal={basePortal}
                />
              </MobileFrame>
            </Container>
          </div>
        </div>

        {/* ── Agency variant ── */}
        <div className="flex w-full items-center flex-col gap-6">
          <div>
            <h2 className="text-gray-50 text-2xl font-medium">Government Portal (With Agencies)</h2>
          </div>
          <Container className="bg-neutral-200! h-max p-6  w-full">
            <Navbar
              routes={GOV_PORTAL_ROUTES}
              activeRoute={activeNavRoute}
              onNavigate={setActiveNavRoute}
              userPortal={agencyPortal}
            />
          </Container>
        </div>

        {/* Large SASS Platform */}
        <div id="large-saas" className="flex w-full items-center flex-col gap-6">
          <div>
            <h2 className="text-gray-50 text-2xl font-medium">Large SASS Platform</h2>
          </div>
          <Container className="bg-neutral-200! h-max p-6  w-full">
            <Sidebar
              activeRoute={activeSidebarRoute}
              onNavigate={setActiveSidebarRoute}
              user={sidebarUser}
            />
          </Container>
        </div>
        <div id="ecommerce-navigation" className="flex w-full items-center flex-col gap-6">
          <h2 className="text-gray-50 text-2xl font-medium">Ecommerce Navigation</h2>
          <Container className="bg-neutral-200! min-h-[60vh] p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Regular (Web)</h3>
            <EcommerceNavBase {...regularEcommerceProps} />
          </Container>
          <Container className="bg-neutral-200! min-h-[60vh] p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Animated (Web)</h3>
            <EcommerceNavBase {...animatedEcommerceProps} variant="animated" />
          </Container>
          <Container className="bg-neutral-200! flex flex-wrap justify-around gap-6 p-6 w-full">
            <div>
              <h3 className="font-medium mb-4 text-3xl">Regular (Mobile)</h3>
              <MobileFrame className="p-0!" size="md">
                <EcommerceNavBase {...regularEcommerceProps} />
              </MobileFrame>
            </div>
            <div>
              <h3 className="font-medium mb-4 text-3xl">Animated (Mobile)</h3>
              <MobileFrame className="p-0!" size="md">
                <EcommerceNavBase {...animatedEcommerceProps} variant="animated" />
              </MobileFrame>
            </div>
          </Container>
        </div>
        <div id="website-navigation" className="flex w-full items-center flex-col gap-6">
          <h2 className="text-gray-50 text-2xl font-medium">Website Navigation</h2>
          <Container className="bg-neutral-200! min-h-[70vh] p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Web</h3>
            <WebsiteNav {...websiteProps} />
          </Container>
          <Container className="bg-neutral-200! flex flex-col items-center p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Mobile</h3>
            <MobileFrame className="p-0!" size="md">
              <div className="h-full min-h-0 overflow-y-auto">
                <WebsiteNav {...websiteProps} />
              </div>
            </MobileFrame>
          </Container>
        </div>
        <div id="animated-company-navigation" className="flex w-full items-center flex-col gap-6">
          <h2 className="text-gray-50 text-2xl font-medium">Animated Company Navigation</h2>
          <Container className="bg-neutral-200! min-h-[70vh] p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Web</h3>
            <AnimatedCompanyNav {...animatedCompanyProps} />
          </Container>
          <Container className="bg-neutral-200! flex flex-col items-center p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Mobile</h3>
            <MobileFrame className="p-0!" size="lg">
              <div className="h-full min-h-0 overflow-y-auto">
                <AnimatedCompanyNav {...animatedCompanyProps} openHeight={844} />
              </div>
            </MobileFrame>
          </Container>
        </div>
        <div id="portfolio-navigation" className="flex w-full items-center flex-col gap-6">
          <h2 className="text-gray-50 text-2xl font-medium">Portfolio Nav (Boxy Menu)</h2>
          <Container size="full" className="bg-[#ebedf3]! min-h-[920px] p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Web</h3>
            <AnimatedPortfolioNav {...portfolioProps} />
          </Container>
        </div>
        <div
          id="animated-portfolio-two-navigation"
          className="flex w-full items-center flex-col gap-6"
        >
          <h2 className="text-gray-50 text-2xl font-medium">
            Animated Portfolio Prototype Two Nav (Dark Overlay)
          </h2>
          <Container size="full" className="bg-neutral-200! p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Web</h3>
            <AnimatedPortfolioTwoNav {...portfolioTwoProps} previewHeight={920} />
          </Container>
          <Container className="bg-neutral-200! flex flex-col items-center p-6 w-full">
            <h3 className="font-medium mb-4 text-3xl">Mobile</h3>
            <MobileFrame className="p-0!" size="lg">
              <AnimatedPortfolioTwoNav {...portfolioTwoProps} previewHeight={844} />
            </MobileFrame>
          </Container>
        </div>
      </section>
    </div>
  );
}
