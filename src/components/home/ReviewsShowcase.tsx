import React from "react";
import Link from "next/link";
import { Star, ArrowUpRight, Quote } from "lucide-react";
import { REVIEWS } from "@/data/siteData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export function ReviewsShowcase() {
  const featured = REVIEWS.slice(0, 3);

  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Client Stories"
            title="Trusted by Discerning Homeowners & Executives"
            description="Verified reviews from families, interior designers, diplomats, and Fortune 500 teams who entrusted their moves to TS Movers."
          />
          <Link
            href="/reviews"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-600"
          >
            Read All Verified Reviews
            <ArrowUpRight className="h-4 w-4 text-gold-600" />
          </Link>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {featured.map((review, idx) => (
            <FadeIn key={review.id} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-alabaster p-7 transition-all duration-300 hover:border-gold-500/40 hover:bg-white hover:shadow-xl hover:shadow-navy-900/5">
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
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {review.verifiedSource} Verified
                    </span>
                  </div>

                  <div className="mt-4 inline-block rounded-lg bg-navy-900/5 px-3 py-1 text-xs font-semibold text-navy-800">
                    {review.route}
                  </div>

                  <div className="relative mt-5">
                    <Quote className="mb-2 h-6 w-6 text-gold-500/40" />
                    <p className="text-sm leading-relaxed text-slate-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-200/80 pt-5">
                  <div>
                    <div className="font-display text-sm font-bold text-navy-900">
                      {review.name}
                    </div>
                    <div className="text-xs text-slate-500">{review.role}</div>
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {review.date}
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
