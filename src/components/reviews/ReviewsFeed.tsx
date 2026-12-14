"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight, ShieldCheck } from "lucide-react";
import { REVIEWS, type ReviewItem } from "@/data/siteData";

const FILTERS: ("All" | ReviewItem["moveType"])[] = [
  "All",
  "Local",
  "Long-Distance",
  "International",
  "Commercial",
];

export function ReviewsFeed() {
  const [filter, setFilter] = useState<"All" | ReviewItem["moveType"]>("All");

  const visibleReviews =
    filter === "All" ? REVIEWS : REVIEWS.filter((r) => r.moveType === filter);

  return (
    <>
      {/* Rating Summary Dashboard */}
      <div className="grid gap-6 rounded-3xl border border-gold-500/30 bg-navy-900 p-8 text-white shadow-xl lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-5xl font-bold text-gold-400 tabular-nums">
              4.9
            </span>
            <span className="text-sm text-slate-300">out of 5.0</span>
          </div>
          <div className="mt-2 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-5 w-5 fill-gold-400 text-gold-400"
              />
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-300">
            Based on <strong className="text-white">2,480+ verified moves</strong>{" "}
            across Google, Trustpilot, and the Better Business Bureau.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {[
            { source: "Google Reviews", score: "4.9 ★", count: "1,620 reviews" },
            { source: "Trustpilot", score: "4.9 ★", count: "640 reviews" },
            { source: "BBB Accredited", score: "A+ Rating", count: "Zero unresolved" },
          ].map((item) => (
            <div
              key={item.source}
              className="rounded-2xl border border-white/10 bg-navy-950/60 p-4"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {item.source}
              </div>
              <div className="mt-2 font-serif text-2xl font-bold text-white">
                {item.score}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{item.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? "bg-navy-900 text-gold-400 shadow-md"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Reviews Grid */}
      <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-gold-500/40 hover:shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold-500 text-gold-500"
                    />
                  ))}
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {review.verifiedSource} Verified
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-navy-900/5 px-3 py-1 text-xs font-semibold text-navy-900">
                  {review.route}
                </span>
                <span className="rounded-lg bg-gold-500/15 px-2.5 py-1 text-[11px] font-semibold text-gold-600">
                  {review.moveType}
                </span>
              </div>

              <div className="mt-5">
                <Quote className="mb-2 h-6 w-6 text-gold-500/40" />
                <p className="text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
              <div>
                <div className="font-display text-sm font-bold text-navy-900">
                  {review.name}
                </div>
                <div className="text-xs text-slate-500">{review.role}</div>
              </div>
              <span className="text-xs text-slate-400">{review.date}</span>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 text-center sm:p-10">
        <h3 className="font-serif text-2xl font-semibold text-navy-900">
          Experience Five-Star Moving for Yourself
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
          Get a transparent binding flat-rate estimate for your upcoming local,
          interstate, or international relocation.
        </p>
        <Link
          href="/quote"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
        >
          Calculate Your Estimate
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
}
