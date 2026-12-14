import React from "react";
import Link from "next/link";
import {
  Home,
  Route,
  Globe,
  Palette,
  Building2,
  Warehouse,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

const ICONS: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Home,
  Route,
  Globe,
  Palette,
  Building2,
  Warehouse,
};

export function ServicesGrid() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Signature Services"
            title="Tailored Relocation for Every Destination"
            description="Whether moving across Manhattan, coast-to-coast, or internationally, every TS Movers engagement is executed with white-glove discipline."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-600"
          >
            Explore All Services
            <ArrowUpRight className="h-4 w-4 text-gold-600" />
          </Link>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[service.iconName];
            return (
              <FadeIn key={service.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-navy-900/5">
                  {/* Image Header */}
                  <div className="relative h-52 overflow-hidden bg-navy-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300 backdrop-blur-md">
                      {service.category}
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-navy-950 shadow-md">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-medium text-slate-200">
                        From{" "}
                        <strong className="font-semibold text-white">
                          {service.startingFrom}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-xl font-semibold text-navy-900 transition-colors group-hover:text-gold-600">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.tagline}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-600"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between pt-6">
                      <Link
                        href={`/services/${service.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors group-hover:text-gold-600"
                      >
                        View Details
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <Link
                        href={`/quote?service=${service.id}`}
                        className="text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
