"use client";

import { motion } from "framer-motion";

/**
 * "Why Advait Green for …" — dark brand band: heading + description on the
 * left, a grid of stat cards on the right. Props unchanged:
 * { title, highlight, desc, stats: [{ stat, label }] }.
 */
export default function WhyAdvaitGreen({ title, highlight, desc, stats = [] }) {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden bg-primary-900">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/home_bg.webp" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-15" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950/95 via-primary-900/90 to-primary-700/80" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
        >
          <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-300 mb-3">
            <span className="h-[2px] w-7 rounded-full bg-accent-500" />
            Why Choose Us
          </p>
          <h2 className="font-heading text-[1.75rem] sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-white">
            {title} <span className="text-accent-400">{highlight}</span>
          </h2>
          <p className="mt-5 text-white/75 leading-relaxed max-w-[50ch]">{desc}</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {stats.map((row, i) => (
            <motion.div
              key={`${row.label}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.06, ease: [0.2, 0, 0, 1] }}
              className="group rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-sm p-5 sm:p-6 hover:bg-white/[0.12] hover:border-accent-400/50 transition-colors"
            >
              <p className="font-heading text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-accent-400 tabular-nums leading-none">
                {row.stat}
              </p>
              <span className="block h-[3px] w-8 rounded-full bg-accent-500/70 my-3 transition-all group-hover:w-14" />
              <p className="text-sm text-white/80 leading-snug">{row.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
