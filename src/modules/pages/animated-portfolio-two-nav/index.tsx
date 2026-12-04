import AnimatedPortfolioTwoNav from '@/shared/components/animated-portfolio-two-nav';
import type {
  PortfolioTwoFooterLink,
  PortfolioTwoNavLink,
} from '@/shared/components/animated-portfolio-two-nav';
import {
  defaultLegalLinks,
  defaultLinks,
  defaultSocialLinks,
} from '@/shared/components/animated-portfolio-two-nav/content';

const pagePath = '/animated-portfolio-two-nav';

function scopeHref(href: string) {
  if (href.startsWith('http')) return href;
  if (href === '/') return pagePath;
  return `${pagePath}${href}`;
}

function scopeLinks(links: readonly PortfolioTwoNavLink[]): PortfolioTwoNavLink[] {
  return links.map((link) => ({
    ...link,
    href: scopeHref(link.href),
    children: link.children?.map((child) => ({
      ...child,
      href: scopeHref(child.href),
    })),
  }));
}

function scopeFooter(links: readonly PortfolioTwoFooterLink[]): PortfolioTwoFooterLink[] {
  return links.map((link) => ({ ...link, href: scopeHref(link.href) }));
}

export default function AnimatedPortfolioTwoNavPage() {
  return (
    <div className="min-h-screen bg-[#14161f]">
      <AnimatedPortfolioTwoNav
        brandHref={pagePath}
        links={scopeLinks(defaultLinks)}
        legalLinks={scopeFooter(defaultLegalLinks)}
        socialLinks={scopeFooter(defaultSocialLinks)}
      />
    </div>
  );
}
