import React from "react";
import Link from "next/link";
import { CheckCircle2, Shield, ArrowRight, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

const PROMISES = [
  {
    title: "Written Flat-Rate Binding Estimates",
    detail: "Your confirmed price never increases on moving day—no surprise hourly overages.",
  },
  {
    title: "Zero Hidden Access or Fuel Fees",
    detail: "Stairs, long carries, elevator protection, and mileage are transparently itemized upfront.",
  },
  {
    title: "Full-Time Background-Checked Specialists",
    detail: "We never use day labor or unvetted brokers. Every crew member is TS Movers trained.",
  },
  {
    title: "Comprehensive Valuation Protection",
    detail: "Protect fine art, designer furniture, and heirlooms with up to $10M coverage options.",
  },
];

export function PricingPromise() {
  return (
    <section className="bg-alabaster py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual */}
          <FadeIn className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-navy-900 shadow-2xl shadow-navy-900/10">
                <img
                  src="/images/white-glove-packing.jpg"
                  alt="TS Movers white-glove packing specialists"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Floating Trust Card */}
              <div className="mt-4 rounded-2xl border border-gold-500/30 bg-navy-900 p-5 text-white shadow-xl sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-xs">
                <div className="flex items-center gap-2.5 text-gold-400">
                  <Shield className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Price-Lock Guarantee
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  99.8% of TS Movers invoices match our initial binding estimate
                  to the exact dollar.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right Content */}
          <FadeIn delay={0.12} className="lg:col-span-6">
            <SectionHeader
              eyebrow="Transparent Pricing"
              title="Luxury Care Without the Guesswork"
              description="Traditional movers hide behind vague hourly ranges and surprise surcharges. TS Movers delivers clear, executive-grade flat-rate pricing before we ever lift a box."
            />

            <div className="mt-8 space-y-5">
              {PROMISES.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 transition-all hover:bg-gold-500 hover:text-navy-950"
              >
                <Sparkles className="h-4 w-4 text-gold-400" />
                Launch Cost Estimator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
              >
                Meet Our Fleet &amp; Crew
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
