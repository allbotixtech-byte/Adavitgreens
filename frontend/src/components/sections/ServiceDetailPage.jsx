"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Phone } from "lucide-react";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import WhyAdvaitGreen from "@/components/sections/WhyAdvaitGreen";
import HorizontalShowcase from "@/components/sections/HorizontalShowcase";
import BenefitsMarquee from "@/components/sections/BenefitsMarquee";
import PageBanner from "@/components/ui/PageBanner";
import PillLink from "@/components/ui/PillLink";
import { getService } from "@/data/services";
import { companyInfo } from "@/data/navigation";

/**
 * Shared layout for service detail pages.
 *
 * banner → overview (+ slide gallery) → what we handle → process → benefits →
 * why us → compliance → enquiry card.
 * Content comes from the `detail` object on a service in src/data/services.js.
 */

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay, ease: [0.2, 0, 0, 1] },
});

/** Banner subtitle: first sentence only (the full text sits in the overview). */
function firstSentence(text = "") {
  const m = text.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : text;
}

/**
 * Takes a `slug` rather than the service object itself: the catalogue holds
 * icon components, which cannot cross the server/client boundary as props.
 * Looking the service up here keeps each route file a server component that
 * can still export `metadata`.
 */
export default function ServiceDetailPage({ slug }) {
  const service = getService(slug);
  const d = service?.detail;
  if (!d) return null;

  const slides = d.heroSlides ?? [];
  const bannerImage = slides[0]?.image || d.heroImage || service.image;
  // The banner shows the first sentence of heroDesc; the overview lead shows the rest.
  const heroLead = firstSentence(d.heroDesc);
  const heroRest = (d.heroDesc || "").slice(heroLead.length).trim();

  return (
    <>
      <PageBanner
        eyebrow={d.eyebrow}
        title={`${d.heroTitle} ${d.heroHighlight}`}
        subtitle={heroLead}
        image={bannerImage}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      >
        <PillLink href="/contact" variant="green">
          Talk to Our Team <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── OVERVIEW ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...reveal()} className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.overview.image} alt={service.title} className="w-full h-full object-cover" />
              </div>
              {(d.overview.badgeLabel || d.overview.badgeSub) && (
                <div className="absolute -bottom-6 right-4 sm:-right-4 lg:-right-6 bg-primary-800 text-white rounded-2xl p-5 shadow-xl flex items-center gap-4 max-w-[300px]">
                  <span className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center shrink-0">
                    <ShieldCheck size={24} />
                  </span>
                  <div>
                    <p className="font-heading font-bold leading-tight">{d.overview.badgeLabel}</p>
                    <p className="text-sm text-white/75 mt-0.5">{d.overview.badgeSub}</p>
                  </div>
                </div>
              )}
              <div className="hidden sm:block absolute -top-5 -left-5 w-28 h-28 rounded-2xl bg-accent-100 -z-10" />
            </motion.div>

            <motion.div {...reveal(0.1)} className="order-1 lg:order-2">
              <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-700 mb-3">
                <span className="h-[2px] w-7 rounded-full bg-accent-500" />
                {d.overview.eyebrow}
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-4xl lg:text-[2.4rem] font-bold tracking-tight leading-[1.15] text-primary-800">
                {d.overview.title}
              </h2>
              {heroRest && (
                <p className="mt-5 text-base sm:text-lg font-medium leading-relaxed text-primary-700 border-l-4 border-accent-500 pl-4">
                  {heroRest}
                </p>
              )}
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-secondary-600">
                {d.overview.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Extra hero images, shown as a captioned gallery */}
          {slides.length > 1 && (
            <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {slides.map((s, i) => (
                <motion.figure
                  key={s.image}
                  {...reveal(i * 0.08)}
                  className="group relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shadow-card last:odd:col-span-2 lg:last:odd:col-span-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.caption || ""}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {s.caption && (
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-primary-950/90 via-primary-950/40 to-transparent">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                        <span className="h-[3px] w-5 rounded-full bg-accent-500" />
                        {s.caption}
                      </span>
                    </figcaption>
                  )}
                </motion.figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── WHAT WE HANDLE ── */}
      <HorizontalShowcase eyebrow={d.handlesEyebrow} title={d.handlesTitle} items={d.handles} />

      {/* ── PROCESS ── */}
      <ProcessTimeline subtitle={d.processSubtitle} title={d.processTitle} steps={d.process} />

      {/* ── BENEFITS ── */}
      <BenefitsMarquee eyebrow={d.benefitsEyebrow} title={d.benefitsTitle} items={d.benefits} />

      {/* ── WHY ADVAIT GREEN ── */}
      <WhyAdvaitGreen title={d.whyTitle} highlight={d.whyHighlight} desc={d.whyDesc} stats={d.stats} />

      {/* ── COMPLIANCE ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...reveal()}>
              <p className="inline-flex items-center gap-2 rounded-full bg-primary-50 border border-primary-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-700 mb-5">
                <ShieldCheck size={14} className="text-accent-600" />
                {d.compliance.badge}
              </p>
              <h2 className="font-heading text-[1.75rem] sm:text-4xl lg:text-[2.4rem] font-bold tracking-tight leading-[1.15] text-primary-800 mb-5">
                {d.compliance.title} <span className="text-accent-600">{d.compliance.highlight}</span>
              </h2>
              {d.compliance.paragraphs.map((p, i) => (
                <p key={i} className="text-[15px] leading-relaxed mb-4 text-secondary-600">
                  {p}
                </p>
              ))}
              <PillLink href={d.compliance.cta.href} variant="navy" className="mt-3">
                {d.compliance.cta.label} <ArrowRight size={15} />
              </PillLink>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {d.compliance.items.map((item, i) => (
                <motion.div
                  key={item.title}
                  {...reveal(0.1 + i * 0.06)}
                  className="group bg-white rounded-2xl p-6 shadow-card border-t-4 border-accent-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="w-12 h-12 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center mb-4 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                    <item.icon size={22} strokeWidth={1.8} />
                  </span>
                  <h3 className="font-heading font-bold text-primary-800 mb-1.5">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-secondary-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ENQUIRY CARD ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-accent-50 border border-accent-200 px-6 py-10 sm:px-10 lg:px-14 lg:py-12 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[32px] border-accent-200/50" />
            <div className="relative">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-800 tracking-tight mb-3">{d.ctaTitle}</h2>
              <p className="text-secondary-600 leading-relaxed max-w-[60ch]">{d.ctaDesc}</p>
            </div>
            <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-end xl:items-center lg:justify-end">
              <PillLink href="/contact" variant="navy">
                Contact Us <ArrowRight size={15} />
              </PillLink>
              <a href={`tel:${companyInfo.tollFree.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 px-2">
                <span className="w-11 h-11 rounded-full bg-white text-accent-700 flex items-center justify-center shadow-sm">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="block text-xs text-secondary-500">Call us</span>
                  <span className="block font-semibold text-primary-800">{companyInfo.tollFree}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
