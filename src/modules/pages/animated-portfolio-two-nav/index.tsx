import AnimatedPortfolioTwoNav from '@/shared/components/animated-portfolio-two-nav';
import {
  libraryPortfolioTwoLegalLinks,
  libraryPortfolioTwoLinks,
  libraryPortfolioTwoSocialLinks,
  portfolioTwoPagePath,
} from '@/shared/components/animated-portfolio-two-nav/libraryContent';

export default function AnimatedPortfolioTwoNavPage() {
  return (
    <div className="min-h-screen bg-[#14161f]">
      <AnimatedPortfolioTwoNav
        brandHref={portfolioTwoPagePath}
        links={libraryPortfolioTwoLinks}
        legalLinks={libraryPortfolioTwoLegalLinks}
        socialLinks={libraryPortfolioTwoSocialLinks}
      />
    </div>
  );
}
