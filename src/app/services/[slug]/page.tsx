import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Phone,
  Sparkles,
  HelpCircle,
  Users,
} from "lucide-react";
import { SERVICES, COMPANY_INFO } from "@/data/siteData";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) return { title: "Service Not Found | TS Movers" };
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.seoDescription,
        provider: {
          "@type": "MovingCompany",
          name: COMPANY_INFO.name,
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
        },
        areaServed: "United States & International",
      },
      {
        "@type": "FAQPage",
        mainEntity: service.serviceFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <article className="bg-alabaster">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dark Editorial Hero */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-20 text-white lg:pt-40 lg:pb-24">
        <div className="luxury-grid-bg pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-gold-400">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-gold-400">
              Services
            </Link>
            <span>/</span>
            <span className="text-gold-400">{service.title}</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full border border-gold-500/40 bg-gold-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                {service.category} Division
              </span>
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg font-medium text-gold-300">
                {service.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/quote?service=${service.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-400"
                >
                  <Sparkles className="h-4 w-4" />
                  Get Binding Estimate
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  <Phone className="h-4 w-4 text-gold-400" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-navy-900 shadow-2xl">
                <img
                  src={service.image}
                  alt={`${service.title} by TS Movers`}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-2xl border border-white/15 bg-navy-950/90 px-4 py-2.5 backdrop-blur-md">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Starting From
                  </span>
                  <span className="font-serif text-xl font-bold text-gold-400 tabular-nums">
                    {service.startingFrom}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-Depth Overview + Specs */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
              Service Overview
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-900">
              What to Expect With {service.title}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600">
              {service.longOverview.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Technical Specifications & Ideal For */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-navy-900">
                Service Specifications
              </h3>
              <dl className="mt-5 divide-y divide-slate-100 text-sm">
                {service.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <dt className="text-slate-500">{spec.label}</dt>
                    <dd className="text-right font-semibold text-navy-900">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-3xl border border-gold-500/30 bg-navy-900 p-7 text-white shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                <Users className="h-4 w-4" />
                <span>Ideal For</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* White-Glove Deliverables */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
            Included Deliverables
          </span>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
            Every {service.title} Engagement Includes
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {service.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-alabaster p-4"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <span className="text-sm font-medium text-navy-900 sm:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Execution Process */}
        <div className="mt-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
              How It Works
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-900">
              Our 4-Step {service.title} Process
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.serviceSteps.map((st, idx) => (
              <div
                key={st.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 font-serif text-sm font-bold text-gold-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Service-Specific FAQs */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
            <HelpCircle className="h-4 w-4" />
            <span>Common Questions</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
            {service.title} FAQs
          </h2>
          <div className="mt-7">
            <FaqAccordion items={service.serviceFaqs} />
          </div>
        </div>

        {/* Other Services */}
        <div className="mt-20 border-t border-slate-200 pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              Explore Other TS Movers Services
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600"
            >
              <ArrowLeft className="h-4 w-4" />
              All Services
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-lg"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600">
                  {other.category}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-navy-900 group-hover:text-gold-600">
                  {other.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {other.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy-900">
                  View Details <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
