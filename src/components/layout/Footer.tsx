import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/40 bg-navy-900">
                <span className="font-serif text-lg font-bold text-gold-400">
                  TS
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-wide text-white">
                  TS <span className="font-light text-gold-400">MOVERS</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  White-Glove Relocation
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              A modern white-glove moving company built around transparent
              flat-rate pricing, dedicated care, and zero moving-day surprises.
            </p>

            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-gold-400"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                {COMPANY_INFO.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-gold-400"
              >
                <Mail className="h-4 w-4 text-gold-400" />
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="transition-colors hover:text-white">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link href="/quote" className="transition-colors hover:text-white">
                  Instant Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Single HQ & Booking Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-navy-900/70 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                Headquarters
              </h3>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>450 Park Avenue South, Suite 1200, New York, NY 10016</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{COMPANY_INFO.hours}</span>
                </div>
              </div>
              <Link
                href="/quote"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
              >
                Get Instant Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="h-4 w-4 text-gold-500" />
              {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mc}
            </span>
            <span>&bull;</span>
            <span>Licensed &amp; Insured</span>
          </div>
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
