import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";

/**
 * Inner-page title banner: background image under a navy brand overlay,
 * eyebrow + title + optional subtitle, breadcrumb, optional CTA children.
 *
 * <PageBanner
 *   title="About Us"
 *   eyebrow="Who We Are"
 *   subtitle="One-line intro."
 *   image="/images/about_hero_bg.webp"
 *   breadcrumbs={[{ label: "About Us" }]}          // "Home" is prepended automatically
 * >
 *   <optional buttons />
 * </PageBanner>
 */
export default function PageBanner({ title, eyebrow, subtitle, image = "/images/home_bg.webp", breadcrumbs = [], children }) {
  const crumbs = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section className="relative overflow-hidden bg-primary-950">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-900/85 to-primary-800/60" />
      {/* decorative accents */}
      <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full border-[40px] border-accent-500/10" />
      <div className="absolute left-0 bottom-0 h-1 w-full bg-gradient-to-r from-accent-500 via-accent-400 to-primary-500" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 py-9 sm:py-10 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur px-4 py-1.5 text-xs sm:text-sm">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={`${c.label}-${i}`} className="inline-flex items-center gap-1.5">
                  {i > 0 && <ChevronRight size={13} className="text-white/40" />}
                  {c.href && !last ? (
                    <Link href={c.href} className="inline-flex items-center gap-1 text-white/75 hover:text-accent-300 transition-colors">
                      {i === 0 && <Home size={13} />}
                      {c.label}
                    </Link>
                  ) : (
                    <span className={`inline-flex items-center gap-1 ${last ? "text-accent-300 font-semibold" : "text-white/75"}`} aria-current={last ? "page" : undefined}>
                      {i === 0 && <Home size={13} />}
                      {c.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-300 mb-3">
            <span className="h-[2px] w-7 rounded-full bg-accent-500" />
            {eyebrow}
          </p>
        )}
        {/* Inline font-size: globals.css has an unlayered `h1 { font-size: clamp(...) }`
            that outranks Tailwind text-* utilities. */}
        <h1
          className="font-heading font-bold text-white tracking-tight leading-[1.15] max-w-[860px]"
          style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.4rem)" }}
        >
          {title}
        </h1>
        {subtitle && <p className="mt-3 text-white/80 text-sm sm:text-base leading-relaxed max-w-[640px]">{subtitle}</p>}
        {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
