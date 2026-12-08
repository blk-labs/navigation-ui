import AnimatedCompanyNav from '@/shared/components/animated-company-nav';
import {
  animatedCompanyPagePath,
  libraryCompanyLinks,
  libraryCompanyPrimaryAction,
  libraryCompanySecondaryAction,
} from '@/shared/components/animated-company-nav/libraryContent';

export default function AnimatedCompanyNavPage() {
  return (
    <div className="min-h-screen bg-white">
      <AnimatedCompanyNav
        brandHref={animatedCompanyPagePath}
        links={libraryCompanyLinks}
        primaryAction={libraryCompanyPrimaryAction}
        secondaryAction={libraryCompanySecondaryAction}
      />
    </div>
  );
}
