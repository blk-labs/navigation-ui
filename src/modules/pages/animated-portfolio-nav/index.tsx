import AnimatedPortfolioNav from '@/shared/components/animated-portfolio-nav';
import {
  libraryPortfolioLinks,
  portfolioPagePath,
} from '@/shared/components/animated-portfolio-nav/libraryContent';

export default function AnimatedPortfolioNavPage() {
  return (
    <div className="min-h-screen bg-white min-[960px]:bg-[#ebedf3]">
      <AnimatedPortfolioNav brandHref={portfolioPagePath} links={libraryPortfolioLinks} />
    </div>
  );
}
