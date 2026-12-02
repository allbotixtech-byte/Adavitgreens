"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, FileCheck, CheckCircle, Leaf, Phone, Truck } from "lucide-react";
import { services } from "@/data/services";
import { companyInfo } from "@/data/navigation";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink from "@/components/ui/PillLink";

const trustBadges = [
  { label: "CPCB Registered Recycler", icon: ShieldCheck },
  { label: "GPCB Authorisation", icon: FileCheck },
  { label: "ISO 9001:2015", icon: CheckCircle },
  { label: "ISO 14001:2015", icon: Leaf },
  { label: "ISO 45001:2018", icon: ShieldCheck },
];

export default function ServicesIndex() {
  return (
    <>
      <PageBanner
        eyebrow="What We Do"
        title="Seven Services. One Accountable Partner."
        subtitle="Every waste stream handled under valid authorisation, with audit-ready documentation."
        image="/images/E-West-Managment-4.webp"
        breadcrumbs={[{ label: "Services" }]}
      >
        <PillLink href="/contact" variant="green">
          Talk to Our Team <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── TRUST BAR ── */}
      <section className="bg-white border-b border-secondary-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-accent-700 mb-5">
            Authorised &amp; Certified
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-3 rounded-xl border border-secondary-100 bg-secondary-50 px-4 py-3 hover:border-accent-400 transition-colors"
              >
                <span className="w-9 h-9 shrink-0 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                  <badge.icon size={17} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-primary-800 leading-snug">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE LIST ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Services"
            title="Every Waste Stream You Are Accountable For"
            intro="From e-waste and plastics to biomedical, solid waste and pollution control equipment - every stream handled under valid authorisation, with the documentation your audit file needs."
            className="mb-12"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: [0.2, 0, 0, 1] }}
                // A single card on the last row sits in the middle column.
                className={services.length % 3 === 1 && i === services.length - 1 ? "lg:col-start-2" : ""}
              >
                <Link
                  href={svc.href}
                  className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 via-transparent to-transparent" />
                  </div>

                  <div className="relative flex flex-col flex-1 p-6 pt-10">
                    <span className="absolute -top-7 left-6 w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-accent-700 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                      <svc.icon size={24} strokeWidth={1.8} />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-primary-800 leading-snug mb-3 group-hover:text-accent-700 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-secondary-600 leading-relaxed mb-5">{svc.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700">
                      Know More
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENQUIRY CARD ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-accent-50 border border-accent-200 px-6 py-10 sm:px-10 lg:px-14 lg:py-12 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[32px] border-accent-200/50" />
            <div className="relative">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-800 tracking-tight mb-3">
                Not Sure Which Service You Actually Need?
              </h2>
              <p className="text-secondary-600 leading-relaxed max-w-[60ch]">
                Describe what you have and where it is. We will tell you which stream it falls under, what the law requires of you, and what we would charge to handle it.
              </p>
            </div>
            <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-end xl:items-center lg:justify-end">
              <PillLink href="/contact" variant="navy">
                Talk to Our Team <ArrowRight size={15} />
              </PillLink>
              <a
                href={`tel:${companyInfo.tollFree.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-3 px-2"
              >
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
