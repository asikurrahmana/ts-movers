"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", hasSubmenu: true },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const solidNav = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidNav
          ? "border-b border-white/10 bg-navy-900/95 shadow-lg shadow-navy-950/20 backdrop-blur-md"
          : "bg-gradient-to-b from-navy-950/80 via-navy-950/40 to-transparent"
      }`}
    >
      {/* Top micro trust bar on desktop */}
      <div className="hidden border-b border-white/10 bg-navy-950/60 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-slate-300">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-gold-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Licensed &amp; Insured
            </span>
            <span className="text-white/20">|</span>
            <span>{COMPANY_INFO.usdot}</span>
            <span className="text-white/20">|</span>
            <span>{COMPANY_INFO.mc}</span>
          </div>
          <div className="flex items-center gap-5">
            <span>US Coast-to-Coast &amp; 40+ Global Destinations</span>
            <span className="text-white/20">|</span>
            <span>{COMPANY_INFO.hours}</span>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/40 bg-gradient-to-br from-navy-800 to-navy-950 shadow-inner transition-transform duration-300 group-hover:scale-105">
            <span className="font-serif text-lg font-bold tracking-tight text-gold-400">
              TS
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-wide text-white">
              TS <span className="font-light text-gold-400">MOVERS</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
              White-Glove Relocation
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            if (link.hasSubmenu) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors ${
                      active ? "text-gold-400" : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180 text-gold-400" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-gold-400" />
                    )}
                  </Link>

                  {/* Dropdown Submenu */}
                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-3">
                      <div className="w-80 overflow-hidden rounded-2xl border border-white/15 bg-navy-900 p-2 shadow-2xl shadow-navy-950/60 backdrop-blur-xl">
                        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">
                          Relocation Divisions
                        </div>
                        <div className="space-y-0.5">
                          {SERVICES.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services/${service.id}`}
                              className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
                            >
                              <div className="text-sm font-semibold text-white">
                                {service.title}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {service.category} &bull; From {service.startingFrom}
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-1 border-t border-white/10 pt-1">
                          <Link
                            href="/services"
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-gold-400 transition-colors hover:bg-white/5"
                          >
                            <span>View All Services</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active ? "text-gold-400" : "text-slate-200 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-gold-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-gold-400"
          >
            <Phone className="h-4 w-4 text-gold-400" />
            <span className="hidden xl:inline">{COMPANY_INFO.phone}</span>
          </a>
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-md shadow-gold-500/20 transition-all duration-200 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/30"
          >
            Get Instant Quote
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-gold-400/50 hover:text-gold-400 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-navy-900 px-6 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasSubmenu) {
                return (
                  <div key={link.href} className="rounded-lg bg-white/[0.02]">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                        active
                          ? "bg-white/5 text-gold-400"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileServicesOpen ? "rotate-180 text-gold-400" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="space-y-1 border-t border-white/10 px-3 py-2">
                        <Link
                          href="/services"
                          className="block rounded-md px-2 py-1.5 text-xs font-semibold text-gold-400"
                        >
                          All Services Overview
                        </Link>
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            className="block rounded-md px-2 py-1.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-white/5 text-gold-400"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-sm font-medium text-white"
            >
              <Phone className="h-4 w-4 text-gold-400" />
              {COMPANY_INFO.phone}
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-500 py-3 text-sm font-semibold text-navy-950"
            >
              Get Instant Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
