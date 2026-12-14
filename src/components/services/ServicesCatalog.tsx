"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  ArrowUpRight,
  Home,
  Route,
  Globe,
  Palette,
  Building2,
  Warehouse,
} from "lucide-react";
import { SERVICES, FAQS, type ServiceItem } from "@/data/siteData";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

const CATEGORIES: ("All" | ServiceItem["category"])[] = [
  "All",
  "Residential",
  "Commercial",
  "International",
  "Specialty & Storage",
];

const ICONS: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Home,
  Route,
  Globe,
  Palette,
  Building2,
  Warehouse,
};

export function ServicesCatalog() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ServiceItem["category"]
  >("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <>
      {/* Sleek Category Filter Bar */}
      <div className="flex flex-col items-center justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
            Filter by Division
          </span>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filtered.length} specialized relocation{" "}
            {filtered.length === 1 ? "service" : "services"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  active
                    ? "bg-navy-900 text-gold-400 shadow-md shadow-navy-900/15"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Editorial Service Showcases */}
      <div className="mt-12 space-y-10">
        {filtered.map((service, index) => {
          const Icon = ICONS[service.iconName];
          const isDark = index % 2 === 1;
          const imageRight = index % 2 === 1;
          const numLabel = String(index + 1).padStart(2, "0");

          return (
            <article
              key={service.id}
              className={`group overflow-hidden rounded-3xl border transition-all duration-300 hover:shadow-2xl ${
                isDark
                  ? "border-gold-500/25 bg-navy-900 text-white shadow-xl shadow-navy-950/20"
                  : "border-slate-200 bg-white text-navy-900 shadow-sm hover:border-gold-500/40"
              }`}
            >
              <div className="grid lg:grid-cols-12">
                {/* Image Column */}
                <div
                  className={`relative min-h-[280px] overflow-hidden bg-navy-950 lg:col-span-5 ${
                    imageRight ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/20" />

                  {/* Floating Index & Category */}
                  <div className="absolute left-5 top-5 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-500/40 bg-navy-950/85 font-serif text-sm font-bold text-gold-400 backdrop-blur-md">
                      {numLabel}
                    </span>
                    <span className="rounded-full bg-navy-950/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Floating Starting Price */}
                  <div className="absolute bottom-5 left-5 rounded-xl border border-white/15 bg-navy-950/85 px-4 py-2 backdrop-blur-md">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                      Starting From
                    </span>
                    <span className="font-serif text-lg font-bold text-gold-400 tabular-nums">
                      {service.startingFrom}
                    </span>
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
                    imageRight ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          isDark
                            ? "bg-gold-500/15 text-gold-400"
                            : "bg-navy-900 text-gold-400"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                          isDark ? "text-gold-400" : "text-gold-600"
                        }`}
                      >
                        {service.tagline}
                      </span>
                    </div>

                    <h2 className="mt-5 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
                      {service.title}
                    </h2>

                    <p
                      className={`mt-3 text-sm leading-relaxed sm:text-base ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {service.description}
                    </p>

                    <div
                      className={`mt-7 grid gap-3 border-t pt-6 sm:grid-cols-2 ${
                        isDark ? "border-white/10" : "border-slate-100"
                      }`}
                    >
                      {service.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDark ? "text-gold-400" : "text-gold-600"
                            }`}
                          />
                          <span
                            className={
                              isDark ? "text-slate-200" : "text-slate-700"
                            }
                          >
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={`/services/${service.id}`}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                        isDark
                          ? "bg-gold-500 text-navy-950 hover:bg-gold-400"
                          : "bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950"
                      }`}
                    >
                      View Service Details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/quote?service=${service.id}`}
                      className={`text-sm font-semibold transition-colors ${
                        isDark
                          ? "text-slate-300 hover:text-gold-400"
                          : "text-slate-600 hover:text-navy-900"
                      }`}
                    >
                      Get Instant Quote &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* General Services FAQ Section */}
      <div className="mt-20 rounded-3xl border border-slate-200 bg-white p-7 sm:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
            Relocation FAQs
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-navy-900">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mx-auto mt-8 max-w-4xl">
          <FaqAccordion items={FAQS} />
        </div>
      </div>
    </>
  );
}
