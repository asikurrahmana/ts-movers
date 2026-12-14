import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PricingPromise } from "@/components/home/PricingPromise";
import { ReviewsShowcase } from "@/components/home/ReviewsShowcase";
import { NetworkAndCta } from "@/components/home/NetworkAndCta";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQS } from "@/data/siteData";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesGrid />
      <ProcessSection />
      <PricingPromise />
      <ReviewsShowcase />
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Relocation FAQs"
            title="Frequently Asked Questions"
            description="Clear answers on binding flat-rate pricing, building COIs, valuation coverage, and white-glove logistics."
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
      <NetworkAndCta />
    </>
  );
}
