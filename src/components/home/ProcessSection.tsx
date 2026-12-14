import React from "react";
import { PROCESS_STEPS } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white lg:py-28">
      <div className="luxury-grid-bg pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The TS Movers Standard"
          title="Four Steps to an Effortless Move"
          description="Every relocation is orchestrated by a single dedicated Move Director—eliminating guesswork from the first box to the final placement."
          align="center"
          dark
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line on desktop */}
          <div className="pointer-events-none absolute left-10 right-10 top-10 hidden h-[1px] bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:block" />

          {PROCESS_STEPS.map((item, idx) => (
            <FadeIn key={item.step} delay={idx * 0.1}>
              <div className="relative flex h-full flex-col rounded-2xl border border-white/10 bg-navy-800/60 p-7 backdrop-blur-sm transition-colors hover:border-gold-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-950 font-serif text-lg font-bold text-gold-400 shadow-lg shadow-navy-950/40">
                  {item.step}
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
