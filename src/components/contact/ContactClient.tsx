"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { COMPANY_INFO, HUB_LOCATIONS, FAQS } from "@/data/siteData";

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Relocation Consultation");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="space-y-20">
      {/* Main Grid: Form + Direct Concierge Info */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-navy-900/5 sm:p-10 lg:col-span-7">
          {sent ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-900">
                Message Received by Concierge
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Thank you, <strong>{name}</strong>. A TS Movers Move Director
                will respond to <strong>{email}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setEmail("");
                  setPhone("");
                  setMessage("");
                }}
                className="mt-6 cursor-pointer rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gold-500 hover:text-navy-950"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  Message Our Concierge Desk
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Average response time under 15 minutes during business hours.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (800) 555-0194"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Inquiry Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  >
                    <option>Relocation Consultation</option>
                    <option>Corporate &amp; Office Moving</option>
                    <option>International Freight &amp; Customs</option>
                    <option>Fine Art / Piano Crating</option>
                    <option>Climate-Controlled Storage</option>
                    <option>Building COI Request</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  How Can We Help? *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your origin, destination, ideal dates, or any specialty requirements..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-gold-500 hover:text-navy-950"
              >
                <Send className="h-4 w-4" />
                Send Message to Concierge
              </button>
            </form>
          )}
        </div>

        {/* Direct Concierge Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-gold-500/30 bg-navy-900 p-8 text-white shadow-xl lg:col-span-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Direct Concierge
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold">
              Speak Directly With a Move Director
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Prefer a live walkthrough or immediate scheduling? Our dedicated
              US headquarters desk is ready to assist you.
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-3.5 text-slate-200 transition-colors hover:text-gold-400"
              >
                <Phone className="mt-0.5 h-5 w-5 text-gold-400" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400">
                    Toll-Free Concierge
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-white">
                    {COMPANY_INFO.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-3.5 text-slate-200 transition-colors hover:text-gold-400"
              >
                <Mail className="mt-0.5 h-5 w-5 text-gold-400" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400">
                    Email Desk
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-white">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3.5 text-slate-200">
                <Clock className="mt-0.5 h-5 w-5 text-gold-400" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400">
                    Operating Hours
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-white">
                    {COMPANY_INFO.hours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-navy-950/60 p-4 text-xs text-slate-400">
            <strong className="text-gold-400">Licensing:</strong>{" "}
            {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mc}. All interstate and
            international shipments fully bonded and insured.
          </div>
        </div>
      </div>

      {/* Regional Hubs */}
      <div>
        <h2 className="font-serif text-3xl font-semibold text-navy-900">
          Our US Regional Hubs
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HUB_LOCATIONS.map((hub) => (
            <div
              key={hub.city}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-2 font-serif text-lg font-semibold text-navy-900">
                <MapPin className="h-4 w-4 text-gold-600" />
                {hub.city}
              </div>
              <div className="mt-1 text-xs font-semibold text-gold-600">
                {hub.region}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {hub.address}
              </p>
              <p className="mt-3 text-xs font-semibold text-navy-900">
                {hub.phone}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">{hub.hours}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-navy-900">
            Everything You Need to Know
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-sm font-bold text-navy-900 sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
