"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Home,
  Building2,
  Globe,
  Route,
  Check,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Truck,
  Users,
  Phone,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/siteData";

type MoveType = "local" | "interstate" | "international" | "commercial";
type PropertySize = "studio" | "2br" | "4br" | "office";

interface AddonItem {
  id: string;
  label: string;
  description: string;
  price: number;
}

const MOVE_TYPES: {
  id: MoveType;
  label: string;
  subtitle: string;
  multiplier: number;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "local",
    label: "Local Moving",
    subtitle: "Same metro area (under 100 mi)",
    multiplier: 1,
    icon: Home,
  },
  {
    id: "interstate",
    label: "Long-Distance",
    subtitle: "Coast-to-coast US interstate",
    multiplier: 2.6,
    icon: Route,
  },
  {
    id: "international",
    label: "International",
    subtitle: "Global air & ocean freight",
    multiplier: 4.5,
    icon: Globe,
  },
  {
    id: "commercial",
    label: "Corporate / Office",
    subtitle: "Zero-downtime business move",
    multiplier: 1.8,
    icon: Building2,
  },
];

const PROPERTY_SIZES: {
  id: PropertySize;
  label: string;
  subtitle: string;
  basePrice: number;
  crew: string;
  truck: string;
}[] = [
  {
    id: "studio",
    label: "Studio / 1 Bedroom",
    subtitle: "Up to 900 sq ft",
    basePrice: 750,
    crew: "2–3 Specialists",
    truck: "16 ft Air-Ride Box Truck",
  },
  {
    id: "2br",
    label: "2 – 3 Bedroom Home",
    subtitle: "1,000 – 2,200 sq ft",
    basePrice: 1450,
    crew: "3–4 Specialists",
    truck: "26 ft Air-Ride Box Truck",
  },
  {
    id: "4br",
    label: "4+ Bedroom Estate",
    subtitle: "2,500+ sq ft Residence",
    basePrice: 2600,
    crew: "5–6 Specialists",
    truck: "Dedicated 53 ft Semi / Dual Trucks",
  },
  {
    id: "office",
    label: "Corporate Suite",
    subtitle: "15 – 80 Workstations",
    basePrice: 2200,
    crew: "6+ Commercial Specialists",
    truck: "Dedicated Commercial Fleet",
  },
];

const ADDONS: AddonItem[] = [
  {
    id: "full-packing",
    label: "Full White-Glove Packing & Unpacking",
    description: "All archival boxes, wardrobe cartons, wrapping & debris removal.",
    price: 680,
  },
  {
    id: "art-crating",
    label: "Fine Art / Piano Custom Wood Crating",
    description: "On-site custom-milled crating for paintings, sculptures & pianos.",
    price: 490,
  },
  {
    id: "climate-storage",
    label: "Climate-Controlled Vault Storage (1st Mo)",
    description: "24/7 biometrically secured private vault with digital inventory.",
    price: 240,
  },
  {
    id: "full-valuation",
    label: "Full Value Replacement Protection",
    description: "Comprehensive zero-deductible executive coverage for high-value items.",
    price: 350,
  },
  {
    id: "dedicated-express",
    label: "Dedicated Express GPS Delivery",
    description: "Exclusive truck allocation with guaranteed direct arrival window.",
    price: 550,
  },
];

function inferMoveTypeFromService(service: string | null): MoveType {
  if (service === "long-distance") return "interstate";
  if (service === "international-relocation") return "international";
  if (service === "corporate-office") return "commercial";
  return "local";
}

function inferSizeFromParam(size: string | null): PropertySize {
  if (size === "studio" || size === "2br" || size === "4br" || size === "office") {
    return size;
  }
  return "2br";
}

export function QuoteCalculator() {
  const searchParams = useSearchParams();

  const [step, setStep] = useState<number>(1);
  const [moveType, setMoveType] = useState<MoveType>(() =>
    inferMoveTypeFromService(searchParams.get("service"))
  );
  const [origin, setOrigin] = useState(searchParams.get("from") || "");
  const [destination, setDestination] = useState(searchParams.get("to") || "");
  const [moveDate, setMoveDate] = useState(searchParams.get("date") || "");
  const [propertySize, setPropertySize] = useState<PropertySize>(() =>
    inferSizeFromParam(searchParams.get("size"))
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "full-packing",
  ]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const typeObj = MOVE_TYPES.find((t) => t.id === moveType) || MOVE_TYPES[0];
    const sizeObj =
      PROPERTY_SIZES.find((s) => s.id === propertySize) || PROPERTY_SIZES[1];

    const baseRelocation = Math.round(sizeObj.basePrice * typeObj.multiplier);
    const addonsTotal = selectedAddons.reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);

    const low = Math.round((baseRelocation + addonsTotal) * 0.95);
    const high = Math.round((baseRelocation + addonsTotal) * 1.08);

    return {
      baseRelocation,
      addonsTotal,
      low,
      high,
      crew: sizeObj.crew,
      truck: sizeObj.truck,
      typeLabel: typeObj.label,
      sizeLabel: sizeObj.label,
    };
  }, [moveType, propertySize, selectedAddons]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`TSM-2026-${randomCode}`);
  };

  const formatUSD = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <span className="mt-5 inline-block rounded-full bg-gold-500/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-600">
          Reference #{submittedRef}
        </span>
        <h2 className="mt-4 font-serif text-3xl font-semibold text-navy-900 sm:text-4xl">
          Your Binding Estimate Request Is Confirmed
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Thank you, <strong className="text-navy-900">{fullName || "Valued Client"}</strong>. A
          dedicated TS Movers Relocation Director will reach out within{" "}
          <strong className="text-navy-900">15 minutes</strong> during operating
          hours to finalize your written flat-rate guarantee.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-alabaster p-6 text-left">
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Move Type &amp; Size
              </span>
              <p className="mt-1 font-semibold text-navy-900">
                {estimate.typeLabel} &bull; {estimate.sizeLabel}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Route
              </span>
              <p className="mt-1 font-semibold text-navy-900">
                {origin || "Origin TBD"} &rarr; {destination || "Destination TBD"}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Target Date
              </span>
              <p className="mt-1 font-semibold text-navy-900">
                {moveDate || "Flexible"}
              </p>
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Estimated Range
              </span>
              <p className="mt-1 font-serif text-lg font-bold text-gold-600 tabular-nums">
                {formatUSD(estimate.low)} – {formatUSD(estimate.high)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-navy-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-500 hover:text-navy-950"
          >
            Return to Home
          </Link>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
          >
            <Phone className="h-4 w-4 text-gold-600" />
            Speak With Concierge Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Multi-Step Form */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-navy-900/5 sm:p-8 lg:col-span-8">
        {/* Progress Stepper */}
        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-6">
          {[
            { num: 1, label: "Route & Type" },
            { num: 2, label: "Property Size" },
            { num: 3, label: "White-Glove" },
            { num: 4, label: "Confirm" },
          ].map((item) => {
            const active = step === item.num;
            const completed = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => item.num < step && setStep(item.num)}
                className={`flex items-center gap-2 text-left transition-colors ${
                  item.num < step ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    active
                      ? "bg-navy-900 text-gold-400 ring-4 ring-gold-500/20"
                      : completed
                      ? "bg-gold-500 text-navy-950"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {completed ? <Check className="h-4 w-4" /> : item.num}
                </div>
                <span
                  className={`hidden text-xs font-semibold sm:inline ${
                    active
                      ? "text-navy-900"
                      : completed
                      ? "text-slate-700"
                      : "text-slate-400"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* STEP 1: Route & Move Type */}
        {step === 1 && (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              1. Select Your Relocation Type &amp; Route
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Tell us where you&apos;re headed so we can assign the ideal fleet and crew.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {MOVE_TYPES.map((type) => {
                const Icon = type.icon;
                const selected = moveType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setMoveType(type.id)}
                    className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? "border-gold-500 bg-gold-500/5 ring-2 ring-gold-500/20"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        selected
                          ? "bg-navy-900 text-gold-400"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-navy-900">
                        {type.label}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {type.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Origin City or ZIP
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-600" />
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g. New York, NY 10016"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Destination City, ZIP, or Country
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-700" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Miami, FL or London, UK"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Target Moving Date (Optional)
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="date"
                    value={moveDate}
                    onChange={(e) => setMoveDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Property Size */}
        {step === 2 && (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              2. Select Residence or Office Size
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Your selection calibrates truck allocation, specialist crew size, and base pricing.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PROPERTY_SIZES.map((item) => {
                const selected = propertySize === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPropertySize(item.id)}
                    className={`flex cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all ${
                      selected
                        ? "border-gold-500 bg-gold-500/5 ring-2 ring-gold-500/20"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-semibold text-navy-900">
                        {item.label}
                      </span>
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          selected
                            ? "border-gold-500 bg-gold-500 text-navy-950"
                            : "border-slate-300"
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </div>
                    </div>
                    <span className="mt-1 text-xs text-slate-500">
                      {item.subtitle}
                    </span>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200/70 pt-3 text-[11px] font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 shadow-2xs">
                        <Users className="h-3 w-3 text-gold-600" />
                        {item.crew}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 shadow-2xs">
                        <Truck className="h-3 w-3 text-navy-700" />
                        {item.truck}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: White-Glove Add-ons */}
        {step === 3 && (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              3. Customize White-Glove Services
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Select any concierge upgrades you&apos;d like included in your estimate.
            </p>

            <div className="mt-6 space-y-3">
              {ADDONS.map((addon) => {
                const selected = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? "border-gold-500 bg-gold-500/5 ring-2 ring-gold-500/20"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          selected
                            ? "border-gold-500 bg-gold-500 text-navy-950"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </div>
                      <div>
                        <div className="font-display text-sm font-bold text-navy-900">
                          {addon.label}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {addon.description}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-display text-sm font-bold text-navy-900 tabular-nums">
                      +{formatUSD(addon.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Contact Details */}
        {step === 4 && (
          <form id="quote-final-form" onSubmit={handleSubmit}>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              4. Lock In Your Binding Estimate
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your contact details to receive your written estimate PDF and concierge callback.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Eleanor Vance"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="eleanor@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0199"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Special Items or Building Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Baby grand piano, high-rise elevator reservation, fine art pieces..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>
            </div>
          </form>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-navy-900 px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-gold-500 hover:text-navy-950"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              form="quote-final-form"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold-500/25 transition-all hover:bg-gold-400"
            >
              <Sparkles className="h-4 w-4" />
              Lock In Binding Quote
            </button>
          )}
        </div>
      </div>

      {/* Right Sticky Real-Time Estimate Sidebar */}
      <aside className="rounded-3xl border border-gold-500/30 bg-navy-900 p-6 text-white shadow-2xl shadow-navy-950/30 lg:sticky lg:top-28 lg:col-span-4 lg:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            Live Estimate
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
            Flat-Rate Eligible
          </span>
        </div>

        <div className="mt-5">
          <div className="text-xs text-slate-400">Estimated Binding Range</div>
          <div className="mt-1 font-serif text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
            {formatUSD(estimate.low)} – {formatUSD(estimate.high)}
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Updates automatically as you customize your move.
          </p>
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Relocation Type</span>
            <span className="font-semibold text-white">{estimate.typeLabel}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Property Size</span>
            <span className="font-semibold text-white">{estimate.sizeLabel}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Assigned Crew</span>
            <span className="font-semibold text-gold-300">{estimate.crew}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Base Relocation</span>
            <span className="font-semibold text-white tabular-nums">
              {formatUSD(estimate.baseRelocation)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">
              White-Glove Add-ons ({selectedAddons.length})
            </span>
            <span className="font-semibold text-white tabular-nums">
              +{formatUSD(estimate.addonsTotal)}
            </span>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-navy-950/70 p-4 text-xs leading-relaxed text-slate-300">
          <div className="flex items-center gap-2 font-semibold text-gold-400">
            <ShieldCheck className="h-4 w-4" />
            TS Movers Zero-Surprise Guarantee
          </div>
          <p className="mt-1.5 text-slate-400">
            Includes floor &amp; doorframe protection, COI coordination, and
            full-time uniformed specialists. No hidden fuel or stair fees.
          </p>
        </div>
      </aside>
    </div>
  );
}
