import { createBrowserRouter } from 'react-router-dom';
import Home from '@/modules/pages/Home';
import AnimatedCompanyNavPage from '@/modules/pages/animated-company-nav';
import AnimatedPortfolioNavPage from '@/modules/pages/animated-portfolio-nav';
import AnimatedPortfolioTwoNavPage from '@/modules/pages/animated-portfolio-two-nav';
import EcommerceNavPage from '@/modules/pages/ecommerce-nav';
import EnterpriseNavPage from '@/modules/pages/enterprise-nav';
import WebsiteNavPage from '@/modules/pages/website-nav';
import AppLayout from '@/shared/components/layout/AppLayout';

export const router: ReturnType<typeof createBrowserRouter> = createBrowserRouter([
  {
    path: '/',
    element: (
      <AppLayout>
        <Home />
      </AppLayout>
    ),
  },
  {
    path: '/website-nav',
    element: <WebsiteNavPage />,
  },
  {
    path: '/website-nav/*',
    element: <WebsiteNavPage />,
  },
  {
    path: '/enterprise-nav',
    element: <EnterpriseNavPage />,
  },
  {
    path: '/enterprise-nav/*',
    element: <EnterpriseNavPage />,
  },
  {
    path: '/ecommerce-nav',
    element: <EcommerceNavPage />,
  },
  {
    path: '/ecommerce-nav/*',
    element: <EcommerceNavPage />,
  },
  {
    path: '/animated-company-nav',
    element: <AnimatedCompanyNavPage />,
  },
  {
    path: '/animated-company-nav/*',
    element: <AnimatedCompanyNavPage />,
  },
  {
    path: '/animated-portfolio-nav',
    element: <AnimatedPortfolioNavPage />,
  },
  {
    path: '/animated-portfolio-nav/*',
    element: <AnimatedPortfolioNavPage />,
  },
  {
    path: '/animated-portfolio-two-nav',
    element: <AnimatedPortfolioTwoNavPage />,
  },
  {
    path: '/animated-portfolio-two-nav/*',
    element: <AnimatedPortfolioTwoNavPage />,
  },
]);
