"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import IntelligentMarketingSection from "@/components/IntelligentMarketingSection";
import CreatorMarketingSection from "@/components/CreatorMarketingSection";
import OurServicesSection from "@/components/OurServicesSection";
import CategoryAgnosticSection from "@/components/CategoryAgnosticSection";
import WorkWithUsSection from "@/components/WorkWithUsSection";
import CtaSection from "@/components/CtaSection";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <IntelligentMarketingSection />
        <CreatorMarketingSection />
        <OurServicesSection />
        <CategoryAgnosticSection />
        <WorkWithUsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
