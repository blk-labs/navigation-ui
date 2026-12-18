import {
  HomeEnterpriseShowcase,
  HomeEcommerceShowcase,
  HomeHero,
  HomeGovernmentShowcase,
  HomeLibraryFooter,
  HomeNavbar,
  HomeMobileShowcase,
  HomePortfolioShowcase,
  HomeSaasShowcase,
  HomeWebsiteShowcase,
} from '@/shared/components/home';
export default function Home() {
  return (
    <>
      <HomeNavbar />
      <main className="bg-[#f5f2fe]">
        <HomeHero />
        <HomeWebsiteShowcase />
        <HomeEnterpriseShowcase />
        <HomeEcommerceShowcase />
        <HomeMobileShowcase />
        <HomeGovernmentShowcase />
        <HomeSaasShowcase />
        <HomePortfolioShowcase />
        <HomeLibraryFooter />
      </main>
    </>
  );
}
