import type { PortfolioTwoFooterLink, PortfolioTwoNavLink } from './types';

export const defaultLinks: PortfolioTwoNavLink[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'projects',
    label: 'Projects',
    href: '/projects',
    children: [
      { label: 'Washae', href: '/projects/washae' },
      { label: 'Beeyond Africa', href: '/projects/beeyond-africa' },
      { label: 'Miagro', href: '/projects/miagro' },
      { label: 'Back-Rooted', href: '/projects/back-rooted' },
      { label: 'Felix Flecz', href: '/projects/felix-flecz' },
      { label: 'CarsVid', href: '/projects/carsvid' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Mobile Dev', mobileLabel: 'Mobile Development', href: '/services/mobile-dev' },
      { label: 'Product Dev', mobileLabel: 'Product Development', href: '/services/product-dev' },
      { label: 'Web Design', href: '/services/web-design' },
      { label: 'UI/UX', href: '/services/ui-ux' },
      { label: 'Web Dev', mobileLabel: 'Web Development', href: '/services/web-dev' },
      { label: 'Consultation', href: '/services/consultation' },
    ],
  },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'careers', label: 'Careers', href: '/careers' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const defaultLegalLinks: PortfolioTwoFooterLink[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
];

export const defaultSocialLinks: PortfolioTwoFooterLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'Instagram', href: 'https://www.instagram.com' },
  { label: 'x.com', href: 'https://x.com' },
  { label: 'Medium', href: 'https://medium.com' },
];
