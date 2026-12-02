"use client";

import SectionHeading from "@/components/ui/SectionHeading";

/**
 * "Why It Matters" rail: section heading over an infinitely looping row of
 * benefit cards. Items are duplicated once and the track translates -50%, so
 * the loop is seamless. Motion/pause/reduced-motion come from .marquee-x in
 * globals.css.
 */
export default function BenefitsMarquee({ eyebrow, title, items = [] }) {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-12">
        <SectionHeading eyebrow={eyebrow} title={title} />
      </div>

      <div className="relative">
        <div className="overflow-hidden marquee-rail">
          <div className="flex gap-5 w-max marquee-x py-3 px-5" style={{ "--marquee-duration": "52s" }}>
            {[...items, ...items].map((item, i) => (
              <article
                key={`${item.title}-${i}`}
                aria-hidden={i >= items.length}
                className="group relative shrink-0 w-[270px] sm:w-[320px] lg:w-[340px] min-h-[300px] bg-white rounded-2xl p-7 flex flex-col border-t-4 border-accent-500 shadow-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <span className="w-14 h-14 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center group-hover:bg-accent-600 group-hover:text-white transition-colors">
                  {item.icon && <item.icon size={26} strokeWidth={1.7} />}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-primary-800 mt-5 mb-3 leading-tight">{item.title}</h3>
                <p className="text-sm text-secondary-600 leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 pointer-events-none bg-gradient-to-r from-white to-transparent" />
        <div aria-hidden="true" className="hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 pointer-events-none bg-gradient-to-l from-white to-transparent" />
      </div>
    </section>
  );
}
