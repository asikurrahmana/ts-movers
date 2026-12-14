"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Home,
  ArrowRight,
  ShieldCheck,
  Star,
  Award,
} from "lucide-react";

const MOVE_SIZES = [
  { value: "studio", label: "Studio / 1 Bedroom" },
  { value: "2br", label: "2 – 3 Bedroom Home" },
  { value: "4br", label: "4+ Bedroom Estate" },
  { value: "office", label: "Corporate / Office" },
];

export function HeroSection() {
  const router = useRouter();
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [size, setSize] = useState("2br");
  const [date, setDate] = useState("");

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin.trim()) params.set("from", origin.trim());
    if (destination.trim()) params.set("to", destination.trim());
    if (size) params.set("size", size);
    if (date) params.set("date", date);
    router.push(`/quote?${params.toString()}`);
  };

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Background Image + Luxury Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-luxury-move.jpg"
          alt="TS Movers luxury residential relocation at golden hour"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60" />
      </div>

      {/* Subtle architectural gold grid */}
      <div className="luxury-grid-bg pointer-events-none absolute inset-0 z-0 opacity-40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/35 bg-navy-900/70 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-300 backdrop-blur-md"
          >
            <Award className="h-3.5 w-3.5 text-gold-400" />
            <span>US Coast-to-Coast &amp; International White-Glove Movers</span>
          </motion.div>

          {/* Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            White-Glove Relocation,{" "}
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">
              Perfected.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            From Manhattan penthouses to international estates and corporate
            headquarters, <strong className="font-semibold text-white">TS Movers</strong>{" "}
            delivers binding flat-rate pricing, museum-grade crating, and
            GPS-tracked dedicated trucks—with zero stress.
          </motion.p>

          {/* Micro Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300 sm:text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              <span>4.9/5 across 2,400+ verified moves</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              <span>$10M Comprehensive Coverage</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Binding Flat-Rate Guarantee</span>
            </span>
          </motion.div>
        </div>

        {/* Interactive Quick-Quote Bar */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mt-12 rounded-2xl border border-white/15 bg-white/95 p-4 shadow-2xl shadow-navy-950/60 backdrop-blur-xl sm:p-5 lg:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-navy-900">
              Instant Binding Estimate
            </span>
            <span className="text-xs text-slate-500">
              Takes under 60 seconds &bull; No obligation
            </span>
          </div>

          <form
            onSubmit={handleQuickQuote}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
          >
            {/* Origin */}
            <div className="lg:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Moving From
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-600" />
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="City or ZIP (e.g. New York)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>
            </div>

            {/* Destination */}
            <div className="lg:col-span-3">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Moving To
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-700" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="City, ZIP, or Country"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>
            </div>

            {/* Property Size */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Move Size
              </label>
              <div className="relative">
                <Home className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-7 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                >
                  {MOVE_SIZES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date */}
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Target Date
              </label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 transition-all duration-200 hover:bg-gold-500 hover:text-navy-950"
              >
                <span>Calculate</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
