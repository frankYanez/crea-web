import { SiteHeader, SiteFooter } from '@/components/landing/Chrome';
import { Hero } from '@/components/landing/Hero';
import { ClientBand } from '@/components/landing/ClientBand';
import { Stats } from '@/components/landing/Stats';
import { Services, Process } from '@/components/landing/Services';
import { PrintAdsShowcase } from '@/components/landing/PrintAds';
import { AgencyStatement } from '@/components/landing/Agency';
import { Projects, Testimonials } from '@/components/landing/Work';
import { Reels } from '@/components/landing/Reels';
import { PhoneBleed } from '@/components/landing/PhoneBleed';
import { Recursos } from '@/components/landing/Recursos';
import { ClosingCTA } from '@/components/landing/Closing';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ClientBand />
        <Stats />
        <Services />
        <PrintAdsShowcase />
        <AgencyStatement />
        <Process />
        <Projects />
        <Reels />
        <PhoneBleed />
        <Testimonials />
        <Recursos />
        <ClosingCTA />
      </main>
      <SiteFooter />
    </>
  );
}
