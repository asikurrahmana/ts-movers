import React from "react";
import { TRUST_STATS } from "@/data/siteData";
import { FadeIn } from "@/components/ui/FadeIn";

export function TrustBar() {
  return (
    <section className="border-b border-slate-200 bg-alabaster py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {TRUST_STATS.map((stat, idx) => (
            <FadeIn key={stat.label} delay={idx * 0.08}>
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <span className="font-serif text-3xl font-bold tracking-tight text-navy-900 tabular-nums sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-slate-500 sm:text-sm sm:normal-case sm:tracking-normal">
                  {stat.label}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
