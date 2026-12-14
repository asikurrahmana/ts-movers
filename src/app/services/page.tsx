import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";

export const metadata = {
  title: "Luxury Moving Services | TS Movers",
  description:
    "Explore TS Movers residential, interstate, international, fine art crating, corporate office, and climate-controlled storage services.",
};

export default function ServicesPage() {
  return (
    <div className="bg-alabaster">
      {/* Dark Editorial Hero */}
      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-20 text-white lg:pt-44 lg:pb-24">
        <div className="luxury-grid-bg pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                <span className="h-[1px] w-6 bg-gold-500" />
                <span>Capabilities &amp; Divisions</span>
              </div>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Bespoke Relocation,{" "}
                <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">
                  Engineered to Perfection.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From Manhattan penthouses and museum-grade fine art crating to
                coast-to-coast corporate headquarters and international freight—every
                division operates under one binding flat-rate standard.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400"
              >
                <Sparkles className="h-4 w-4" />
                Build Custom Estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
                USDOT &amp; MC Licensed &bull; $10M Coverage
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Catalog */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ServicesCatalog />
      </section>
    </div>
  );
}
