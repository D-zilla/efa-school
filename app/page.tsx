import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import QuickLinks from "@/components/home/QuickLinks";
import AboutSection from "@/components/home/AboutSection";
import AcademicsSection from "@/components/home/AcademicsSection";
import NewsSection, { NewsSectionSkeleton } from "@/components/home/NewsSection";
import FeesVisitDuo from "@/components/home/FeesVisitDuo";
import GallerySection from "@/components/home/GallerySection";
import CtaBand from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <QuickLinks />
      <AboutSection />
      <AcademicsSection />
      <Suspense
        fallback={
          <section className="bg-paper py-[88px] max-nav:py-16">
            <div className="wrap">
              <NewsSectionSkeleton />
            </div>
          </section>
        }
      >
        <NewsSection />
      </Suspense>
      <FeesVisitDuo />
      <GallerySection />
      <CtaBand />
    </>
  );
}
