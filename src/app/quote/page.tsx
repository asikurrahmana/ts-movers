import React, { Suspense } from "react";
import { QuoteCalculator } from "@/components/quote/QuoteCalculator";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FAQS } from "@/data/siteData";

export const metadata = {
  title: "Instant Moving Cost Estimator | TS Movers",
  description:
    "Calculate your white-glove US or international moving estimate in under 60 seconds with TS Movers.",
};

export default function QuotePage() {
  return (
    <div className="bg-alabaster pt-32 pb-24 lg:pt-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Instant Quote Estimator"
          title="Build Your Custom Relocation Plan"
          description="Configure your route, residence size, and white-glove upgrades for an immediate transparent price range."
          align="center"
        />

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                Loading TS Movers Estimator...
              </div>
            }
          >
            <QuoteCalculator />
          </Suspense>
        </div>

        <div className="mx-auto mt-20 max-w-4xl rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
          <SectionHeader
            eyebrow="Estimate & Pricing FAQs"
            title="Frequently Asked Questions"
            align="center"
          />
          <div className="mt-8">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </div>
    </div>
  );
}
