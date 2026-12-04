import { HomeHero, HomeNavbar } from '@/shared/components/home';


export default function Home() {
  return (
    <>
      <HomeNavbar />
      <main className="bg-[#f5f2fe]">
        <HomeHero />
        <section className="px-8 py-10">          
        </section>
      </main>
    </>
  );
}

