import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Truck,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, TRUST_STATS, FAQS } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata = {
  title: "About TS Movers | Fleet, Crew & Standards",
  description:
    "Discover the story, full-time white-glove specialists, and modern air-ride fleet behind TS Movers.",
};

const PILLARS = [
  {
    icon: Users,
    title: "100% Full-Time Vetted Specialists",
    description:
      "We never outsource to day laborers or third-party brokers. Every specialist completes 120 hours of fine-furniture and crating certification.",
  },
  {
    icon: Truck,
    title: "Modern Air-Ride & GPS Fleet",
    description:
      "Our late-model trucks feature pneumatic air-ride suspension, climate insulation, hydraulic liftgates, and real-time satellite tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed, Bonded & Insured",
    description: `Operating under ${COMPANY_INFO.usdot} and ${COMPANY_INFO.mc} with up to $10M comprehensive valuation coverage and seamless building COI issuance.`,
  },
  {
    icon: Award,
    title: "Dedicated Move Director",
    description:
      "From pre-move walkthrough to final box pickup, you have one direct executive point of contact—never a call center.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pt-28 lg:pt-36">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={`Established ${COMPANY_INFO.founded}`}
              title="Reinventing Relocation Around Hospitality & Precision"
              description="TS Movers was founded on a simple conviction: moving your home or company should feel like checking into a five-star hotel, not managing a logistics crisis."
            />
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Over the past decade, we have built a coast-to-coast US fleet and
              a global freight network trusted by homeowners, interior
              designers, art collectors, and Fortune 500 leadership teams.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
              >
                Start Your Estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
              >
                Visit Our Hubs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-navy-900 shadow-2xl shadow-navy-900/10">
              <img
                src="/images/fleet-highway.jpg"
                alt="TS Movers modern air-ride fleet"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Band */}
      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="font-serif text-3xl font-bold text-gold-400 tabular-nums sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-alabaster py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why TS Movers"
            title="The Executive Difference"
            align="center"
          />

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vault & Safety Showcase */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
                <img
                  src="/images/international-storage.jpg"
                  alt="TS Movers climate-controlled storage vaults"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Infrastructure & Security"
                title="Climate-Regulated Vaults & Global Logistics"
                description="Our private facilities in New York, Los Angeles, Miami, and Chicago protect fine art, wine, and estate furnishings under 24/7 biometric security."
              />
              <ul className="mt-7 space-y-3.5 text-sm text-slate-700">
                {[
                  "ISPM-15 certified custom timber crating for international freight",
                  "Digital photo-verified inventory accessible from your client portal",
                  "Active humidity & temperature control (65°F–72°F year-round)",
                  "Direct port & air-cargo customs brokerage across 40+ countries",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-alabaster py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
