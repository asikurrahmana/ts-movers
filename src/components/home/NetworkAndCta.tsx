import React from "react";
import Link from "next/link";
import { Globe2, MapPin, Phone, ArrowRight } from "lucide-react";
import { COMPANY_INFO, HUB_LOCATIONS } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

const GLOBAL_CORRIDORS = [
  "New York ↔ Miami",
  "Los Angeles ↔ New York",
  "San Francisco ↔ London",
  "Chicago ↔ Austin",
  "Washington D.C. ↔ Zurich",
  "Boston ↔ Singapore",
  "Miami ↔ Dubai",
  "Seattle ↔ Toronto",
];

export function NetworkAndCta() {
  return (
    <>
      {/* US & Global Network Section */}
      <section className="border-t border-slate-200 bg-alabaster py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <SectionHeader
                eyebrow="Nationwide & Global Reach"
                title="Coast-to-Coast US Hubs & Global Freight Lanes"
                description="With flagship operations in New York, Los Angeles, Miami, and Chicago—and vetted international partners across 40+ countries—your shipment stays in trusted hands everywhere."
              />

              <div className="mt-8 flex flex-wrap gap-2">
                {GLOBAL_CORRIDORS.map((route) => (
                  <span
                    key={route}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-navy-900 shadow-xs"
                  >
                    <Globe2 className="h-3.5 w-3.5 text-gold-600" />
                    {route}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {HUB_LOCATIONS.map((hub) => (
                  <div
                    key={hub.city}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-gold-500/50 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gold-600" />
                        <h3 className="font-serif text-lg font-semibold text-navy-900">
                          {hub.city}
                        </h3>
                      </div>
                      {hub.isFlagship && (
                        <span className="rounded-full bg-gold-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-600">
                          Flagship
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {hub.region}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {hub.address}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-navy-900">
                      {hub.phone}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Executive Dark CTA Banner */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="/images/fleet-highway.jpg"
            alt="TS Movers highway fleet"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-950" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <span className="inline-block rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              Concierge Booking Open
            </span>
            <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Ready for a Stress-Free Move?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Get your personalized, binding flat-rate estimate online in under
              a minute—or speak directly with a TS Movers Relocation Director.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-sm font-bold text-navy-950 shadow-xl shadow-gold-500/25 transition-all hover:bg-gold-400 sm:w-auto"
              >
                Get Your Instant Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold-400 hover:text-gold-400 sm:w-auto"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                Call {COMPANY_INFO.phone}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
