import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata = {
  title: "Contact & US Regional Hubs | TS Movers",
  description:
    "Connect with the TS Movers concierge desk in New York, Los Angeles, Miami, or Chicago, or browse our relocation FAQs.",
};

export default function ContactPage() {
  return (
    <div className="bg-alabaster pt-32 pb-24 lg:pt-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Concierge Support"
          title="Connect With TS Movers"
          description="Whether planning an interstate estate move, corporate office transition, or international shipment, our Move Directors are here to help."
          align="center"
        />

        <div className="mt-12">
          <ContactClient />
        </div>
      </div>
    </div>
  );
}
