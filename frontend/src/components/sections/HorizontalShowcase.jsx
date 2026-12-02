"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * "What we handle" showcase: a responsive grid of image cards with an icon
 * chip, title and description. Items that carry an `href` become links.
 *
 * Previously a scroll-pinned horizontal track; replaced by a plain grid to
 * match the site-wide card layout (and so it never hijacks scrolling).
 * Props are unchanged: { eyebrow, title, items: [{ icon, label, desc, image, href? }], badge }.
 */
export default function HorizontalShowcase({ eyebrow, title, items = [], badge = "GPCB Authorised" }) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} className="mb-12" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const Wrapper = item.href ? Link : "article";
            const wrapperProps = item.href ? { href: item.href } : {};
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: [0.2, 0, 0, 1] }}
              >
                <Wrapper
                  {...wrapperProps}
                  className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-xl border border-secondary-100 transition-shadow duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.label}
                      loading={i < 3 ? "eager" : "lazy"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 text-primary-800 text-[11px] font-bold px-2.5 py-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute top-4 right-4 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary-900/60 backdrop-blur text-white text-[11px] font-medium px-3 py-1">
                      <ShieldCheck size={12} className="text-accent-300" /> {badge}
                    </span>
                  </div>

                  <div className="relative flex flex-col flex-1 p-6 pt-9">
                    <span className="absolute -top-7 left-6 w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-accent-700 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                      {item.icon && <item.icon size={24} strokeWidth={1.8} />}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-primary-800 leading-snug mb-2 group-hover:text-accent-700 transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-sm text-secondary-600 leading-relaxed">{item.desc}</p>
                    {item.href && (
                      <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700">
                        Know More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    )}
                  </div>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
