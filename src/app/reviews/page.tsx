import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ReviewsFeed } from "@/components/reviews/ReviewsFeed";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FAQS } from "@/data/siteData";

export const metadata = {
  title: "Verified Client Reviews | TS Movers",
  description:
    "Read 4.9/5 verified client stories from local, long-distance, corporate, and international relocations with TS Movers.",
};

export default function ReviewsPage() {
  return (
    <div className="bg-alabaster pt-32 pb-24 lg:pt-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Testimonials"
          title="Verified Stories of Seamless Moves"
          description="Every review below represents a real residence, corporate headquarters, or international shipment entrusted to TS Movers."
          align="center"
        />

        <div className="mt-12">
          <ReviewsFeed />
        </div>

        <div className="mx-auto mt-20 max-w-4xl rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
          <SectionHeader
            eyebrow="Relocation FAQs"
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
