"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ChevronLeft, ChevronRight, Truck, Cpu, FileCheck, ShieldCheck,
  CheckCircle2, Leaf, Award, Phone, Mail, MapPin, Factory, Building2,
  ClipboardCheck, PackageCheck, Wrench, RotateCcw, Calendar, Stethoscope,
  Smartphone, GraduationCap, Landmark, ShoppingCart,
} from "lucide-react";
import { services } from "@/data/services";
import { companyInfo } from "@/data/navigation";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink from "@/components/ui/PillLink";
import { SocialIcon } from "@/components/ui/SocialIcons";

/* ──────────────────────────────────────────────────────────────────────────
   CONTENT
   ────────────────────────────────────────────────────────────────────────── */

const heroSlides = [
  {
    image: "/images/E-West-Managment-1.webp",
    eyebrow: "E-Waste Recycling",
    title: "Recover the Metal.",
    highlight: "Spare the Mountain.",
    desc: "Every discarded laptop, server and handset holds recoverable gold, copper and rare earths. We extract them responsibly, so the earth doesn't have to be dug up again.",
    cta: { label: "Explore E-Waste Recycling", href: "/services/e-waste" },
  },
  {
    image: "/images/plastic-west.webp",
    eyebrow: "Plastic Waste Management",
    title: "Plastic Was Never Meant",
    highlight: "to Be a One-Way Journey.",
    desc: "We collect, sort, granulate and return plastic waste to the production line, closing the loop for brands serious about their EPR obligations.",
    cta: { label: "Explore Plastic Recycling", href: "/services/plastic-waste" },
  },
  {
    image: "/images/Extended-Producer-Responsibility-Hero-1.webp",
    eyebrow: "Compliance / EPR",
    title: "Compliance, Documented.",
    highlight: "Impact, Verified.",
    desc: "From EPR registration to certificate generation, we handle the paperwork behind your sustainability promise. Audit-ready, every quarter.",
    cta: { label: "EPR Services", href: "/services/epr" },
  },
  {
    image: "/images/home_bg.webp",
    eyebrow: "Zero Landfill Commitment",
    title: "Responsible Recycling.",
    highlight: "Measurable Impact.",
    desc: "CPCB and GPCB authorised recycling for e-waste, plastics, biomedical and solid waste, with the certificates your compliance file needs.",
    cta: { label: "About Advait Green", href: "/about" },
  },
];

const quickActions = [
  {
    icon: Truck,
    title: "Schedule a Free Pickup",
    desc: "Book a doorstep collection for e-waste or plastic waste. We respond within one working day.",
    cta: { label: "Book Pickup", href: "/schedule-pickup" },
  },
  {
    icon: Cpu,
    title: "E-Waste Management",
    desc: "Authorised dismantling, metal recovery and certified data destruction for IT and electronic assets.",
    cta: { label: "Know More", href: "/services/e-waste" },
  },
  {
    icon: FileCheck,
    title: "EPR Compliance",
    desc: "Registration, targets, certificates and quarterly filings handled end to end for producers and brands.",
    cta: { label: "Know More", href: "/services/epr" },
  },
  {
    icon: "whatsapp",
    title: "Donate / Dispose Your Waste",
    desc: "Have old electronics at home or office? Message us and we will guide you to the right channel.",
    cta: { label: "Chat With Us", href: companyInfo.whatsapp, external: true },
  },
];

const aboutPoints = [
  "CPCB & GPCB authorised recycling facility",
  "Certificate of Recycling & Data Destruction",
  "GPS-tracked, manifest-backed transport",
  "Zero-landfill processing target",
];

const disposeOptions = [
  {
    icon: Truck,
    title: "Door-to-Door Pickup",
    desc: "We collect from your home, office, warehouse or plant, with weighment recorded at pickup.",
    lineLabel: "Call us",
    line: companyInfo.tollFree,
    lineHref: `tel:${companyInfo.tollFree.replace(/\s/g, "")}`,
    cta: { label: "Schedule Pickup", href: "/schedule-pickup" },
  },
  {
    icon: MapPin,
    title: "Drop at Our Facility",
    desc: "Bring your material directly to our authorised recycling plant at Vamaj, Mahesana, Gujarat.",
    lineLabel: "Plant",
    line: "Vamaj Road, Mahesana",
    lineHref: companyInfo.mapUrl,
    cta: { label: "Locate Us", href: companyInfo.mapUrl, external: true },
  },
  {
    icon: Building2,
    title: "Business & Bulk Enquiry",
    desc: "Corporate IT refresh, factory scrap or AMC contracts. Get a collection plan and indicative valuation.",
    lineLabel: "Email",
    line: companyInfo.email,
    lineHref: `mailto:${companyInfo.email}`,
    cta: { label: "Contact Us", href: "/contact" },
  },
];

const processSteps = [
  { num: "01", title: "Assess", icon: ClipboardCheck, desc: "We audit your waste stream and categorise it under the applicable rules." },
  { num: "02", title: "Collect", icon: PackageCheck, desc: "Sealed, GPS-tracked transport under a valid manifest." },
  { num: "03", title: "Dismantle", icon: Wrench, desc: "Manual de-manufacturing and segregation into clean fractions." },
  { num: "04", title: "Recover", icon: RotateCcw, desc: "Shredding and separation return secondary raw material to industry." },
  { num: "05", title: "Certify", icon: Award, desc: "Certificates of Recycling and Data Destruction, plus EPR support." },
];

const certifications = [
  { label: "CPCB Registered Recycler", icon: ShieldCheck },
  { label: "GPCB Authorisation", icon: FileCheck },
  { label: "ISO 9001:2015", icon: CheckCircle2 },
  { label: "ISO 14001:2015", icon: Leaf },
  { label: "ISO 45001:2018", icon: Award },
];

const sectors = [
  { icon: Cpu, label: "IT & ITES", image: "/images/IT-ITES.webp" },
  { icon: Building2, label: "Banking & Finance", image: "/images/banking.webp" },
  { icon: Factory, label: "Manufacturing & Automotive", image: "/images/manufactring-automotive.webp" },
  { icon: Stethoscope, label: "Pharma & Healthcare", image: "/images/pharma-healthcare.webp" },
  { icon: Smartphone, label: "Telecom & Data Centres", image: "/images/telecom-data.webp" },
  { icon: GraduationCap, label: "Educational Institutions", image: "/images/educational-institute.webp" },
  { icon: Landmark, label: "Government & PSUs", image: "/images/goverment-psu.webp" },
  { icon: ShoppingCart, label: "Retail & E-Commerce", image: "/images/retail-e-commrace.webp" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.2, 0, 0, 1] },
  }),
};

const reveal = { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-60px" }, variants: fadeUp };

/* ──────────────────────────────────────────────────────────────────────────
   SMALL PIECES
   ────────────────────────────────────────────────────────────────────────── */

/* ──────────────────────────────────────────────────────────────────────────
   HERO SLIDER
   ────────────────────────────────────────────────────────────────────────── */

function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 6500);
    return () => clearInterval(id);
  }, [paused, go]);

  const slide = heroSlides[index];

  return (
    <section
      className="relative h-[560px] sm:h-[600px] lg:h-[660px] overflow-hidden bg-primary-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: "linear" } }}
        >
          <Image src={slide.image} alt="" fill priority={index === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>

      {/* Brand overlay: navy from the left, fading out to the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-900/75 to-primary-900/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary-950/60 to-transparent" />

      <div className="relative h-full max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center pb-16 lg:pb-20">
        <div className="max-w-[680px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
            >
              <p className="inline-flex items-center gap-2 rounded-full bg-accent-500/15 border border-accent-400/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-300 mb-5">
                <Leaf size={13} /> {slide.eyebrow}
              </p>
              <h1 className="font-heading text-[2.1rem] sm:text-5xl lg:text-[3.6rem] font-bold text-white leading-[1.08] tracking-tight mb-5">
                {slide.title} <span className="block text-accent-400">{slide.highlight}</span>
              </h1>
              <p className="text-white/85 text-base lg:text-lg leading-relaxed max-w-[56ch] mb-8">{slide.desc}</p>
              <div className="flex flex-wrap gap-3">
                <PillLink href={slide.cta.href} variant="green">
                  {slide.cta.label} <ArrowRight size={16} />
                </PillLink>
                <PillLink href="/schedule-pickup" variant="ghost">
                  <Truck size={16} /> Schedule a Free Pickup
                </PillLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Arrows */}
      <div className="hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 flex-col gap-3">
        {[
          { dir: -1, Icon: ChevronLeft, label: "Previous slide" },
          { dir: 1, Icon: ChevronRight, label: "Next slide" },
        ].map(({ dir, Icon, label }) => (
          <button
            key={label}
            onClick={() => go(dir)}
            aria-label={label}
            className="w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur text-white flex items-center justify-center hover:bg-accent-600 hover:border-accent-600 transition-colors"
          >
            <Icon size={22} />
          </button>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-24 sm:bottom-28 lg:bottom-32 left-0 right-0">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={s.image}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-[5px] rounded-full transition-all duration-500 ${
                i === index ? "w-12 bg-accent-500" : "w-6 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   LATEST INSIGHTS (reads the public blog API)
   ────────────────────────────────────────────────────────────────────────── */

function LatestInsights() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/blogs?limit=3")
      .then((r) => (r.ok ? r.json() : { blogs: [] }))
      .then((d) => alive && setPosts(d.blogs || []))
      .catch(() => alive && setPosts([]));
    return () => {
      alive = false;
    };
  }, []);

  if (!posts || posts.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeading eyebrow="News & Insights" title="Latest From Our Blog" align="left" />
          <PillLink href="/insights" variant="outline" className="self-start md:self-auto">
            View All Articles <ArrowRight size={16} />
          </PillLink>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article key={post.id} {...reveal} custom={i} className="group rounded-2xl overflow-hidden bg-white border border-secondary-100 shadow-card hover:shadow-xl transition-shadow">
              <Link href={`/insights/${post.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-primary-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.thumbnail || "/images/blog_hero_bg.webp"}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/blog_hero_bg.webp";
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {post.category && (
                    <span className="absolute top-4 left-4 rounded-full bg-accent-600 text-white text-xs font-semibold px-3 py-1">
                      {post.category}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  {post.createdAt && (
                    <p className="flex items-center gap-1.5 text-xs text-secondary-500 mb-2">
                      <Calendar size={13} className="text-accent-600" />
                      {new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  )}
                  <h3 className="font-heading text-lg font-bold text-primary-800 leading-snug mb-2 group-hover:text-accent-700 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-secondary-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-accent-700">
                    Read More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   PAGE
   ────────────────────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* ── QUICK ACTION CARDS (overlap the hero) ── */}
      <section className="relative z-10 -mt-16 sm:-mt-20 lg:-mt-24 pb-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickActions.map((card, i) => (
              <motion.div
                key={card.title}
                {...reveal}
                custom={i}
                className="group relative bg-white rounded-2xl p-6 lg:p-7 shadow-xl border-t-4 border-accent-500 hover:-translate-y-1.5 transition-transform duration-300 flex flex-col"
              >
                <div className="w-14 h-14 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center mb-5 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  {card.icon === "whatsapp" ? <SocialIcon name="whatsapp" size={26} /> : <card.icon size={26} />}
                </div>
                <h3 className="font-heading text-lg font-bold text-primary-800 mb-2">{card.title}</h3>
                <p className="text-sm text-secondary-600 leading-relaxed mb-5 flex-1">{card.desc}</p>
                <PillLink href={card.cta.href} external={card.cta.external} variant="outline" className="self-start !px-5 !py-2">
                  {card.cta.label} <ArrowRight size={15} />
                </PillLink>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal} className="relative">
            <div className="relative aspect-[4/3.4] rounded-3xl overflow-hidden shadow-xl">
              <Image src="/images/E-West-Managment-2.webp" alt="E-waste being processed at Advait Green" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 sm:-right-4 lg:-right-8 bg-primary-800 text-white rounded-2xl p-5 shadow-xl flex items-center gap-4 max-w-[280px]">
              <span className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center shrink-0">
                <ShieldCheck size={24} />
              </span>
              <div>
                <p className="font-heading font-bold leading-tight">CPCB & GPCB</p>
                <p className="text-sm text-white/75">Authorised Recycler</p>
              </div>
            </div>
            <div className="hidden sm:block absolute -top-5 -left-5 w-28 h-28 rounded-2xl bg-accent-100 -z-10" />
          </motion.div>

          <motion.div {...reveal} custom={1}>
            <SectionHeading eyebrow="About Advait Green" title="A Recycling Company Built for India's Next Decade of Waste" align="left" />
            <p className="mt-5 text-secondary-600 leading-relaxed">
              India generates over 1.7 million tonnes of electronic waste every year, and less than a third reaches a formal
              recycling channel. Advait Green Recycling exists to change that ratio. We are an authorised recycler
              processing electronic waste, plastic waste, battery waste and industrial scrap through mechanical and chemical
              recovery lines.
            </p>
            <p className="mt-5 font-heading text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-primary-700">
              Collect <span className="text-accent-500">|</span> Segregate <span className="text-accent-500">|</span> Recover{" "}
              <span className="text-accent-500">|</span> Recycle
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {aboutPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm font-medium text-secondary-800">
                  <CheckCircle2 size={18} className="text-accent-600 shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href="/about" variant="navy">
                Know More About Us <ArrowRight size={16} />
              </PillLink>
              <a href={`tel:${companyInfo.tollFree.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 px-2">
                <span className="w-11 h-11 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="block text-xs text-secondary-500">Call us anytime</span>
                  <span className="block font-semibold text-primary-800">{companyInfo.tollFree}</span>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Services"
            intro="End-to-end waste management, from collection and recycling to compliance documentation, under one accountable partner."
            className="mb-12"
          />
          <div className="grid lg:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.slug}
                {...reveal}
                custom={i % 2}
                // An odd last card sits centred instead of leaving a hole in the grid.
                className={
                  services.length % 2 === 1 && i === services.length - 1
                    ? "lg:col-span-2 lg:w-[calc(50%-12px)] lg:mx-auto"
                    : ""
                }
              >
                <Link
                  href={svc.href}
                  className="group flex flex-col sm:flex-row h-full bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative sm:w-[42%] shrink-0 aspect-[16/10] sm:aspect-auto sm:min-h-[220px] overflow-hidden">
                    <Image src={svc.image} alt={svc.title} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-primary-900/0 transition-colors" />
                  </div>
                  <div className="p-6 lg:p-7 flex flex-col">
                    <span className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                      <svc.icon size={22} />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-primary-800 mb-2 group-hover:text-accent-700 transition-colors">{svc.title}</h3>
                    <p className="text-sm text-secondary-600 leading-relaxed line-clamp-3 flex-1">{svc.summary}</p>
                    <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-accent-700">
                      Know More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO DISPOSE ── */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-primary-900">
        <Image src="/images/home_bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/90 via-primary-900/85 to-primary-700/80" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="How to Dispose"
            title="Three Easy Ways to Recycle With Us"
            intro="Whether you have a single laptop or a warehouse of scrap, there is a simple, compliant way to hand it over."
            tone="dark"
            className="mb-12"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {disposeOptions.map((opt, i) => (
              <motion.div
                key={opt.title}
                {...reveal}
                custom={i}
                className="relative rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-sm p-7 lg:p-8 hover:bg-white/[0.12] transition-colors flex flex-col"
              >
                <span className="absolute top-6 right-6 font-heading text-5xl font-bold text-white/10">0{i + 1}</span>
                <span className="w-14 h-14 rounded-full bg-accent-500 text-white flex items-center justify-center mb-5 shadow-lg">
                  <opt.icon size={26} />
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-2">{opt.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed mb-5 flex-1">{opt.desc}</p>
                <a href={opt.lineHref} className="block mb-6 text-sm">
                  <span className="text-white/55">{opt.lineLabel}: </span>
                  <span className="font-semibold text-accent-300 hover:text-accent-200 break-all">{opt.line}</span>
                </a>
                <PillLink href={opt.cta.href} external={opt.cta.external} variant="white" className="self-start">
                  {opt.cta.label} <ArrowRight size={15} />
                </PillLink>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Our Process" title="From Collection to Certificate" className="mb-14" />
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] border-t-2 border-dashed border-accent-300" />
            {processSteps.map((step, i) => (
              <motion.div key={step.num} {...reveal} custom={i} className="relative text-center group">
                <div className="relative mx-auto w-[88px] h-[88px] rounded-full bg-white border-4 border-primary-100 flex items-center justify-center shadow-md group-hover:border-accent-500 transition-colors">
                  <step.icon size={32} className="text-primary-600 group-hover:text-accent-600 transition-colors" />
                  <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent-600 text-white text-xs font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-primary-800">{step.title}</h3>
                <p className="mt-2 text-sm text-secondary-600 leading-relaxed max-w-[240px] mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FACILITY & CERTIFICATIONS ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal} className="order-2 lg:order-1">
            <SectionHeading eyebrow="Our Facility" title="An Authorised, Audit-Ready Recycling Plant in Gujarat" align="left" />
            <p className="mt-5 text-secondary-600 leading-relaxed">
              Our Mahesana facility runs manual de-manufacturing, mechanical segregation, shredding and metal recovery lines
              under valid CPCB and GPCB authorisation. Every consignment is weighed, tracked and documented, so your
              liability genuinely transfers.
            </p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {certifications.map((c, i) => (
                <motion.div
                  key={c.label}
                  {...reveal}
                  custom={i}
                  className="bg-white rounded-xl p-4 text-center shadow-card border border-secondary-100 hover:border-accent-400 transition-colors"
                >
                  <span className="mx-auto w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-2">
                    <c.icon size={20} />
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-primary-800 leading-snug">{c.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-8">
              <PillLink href="/services" variant="green">
                Explore All Services <ArrowRight size={16} />
              </PillLink>
            </div>
          </motion.div>
          <motion.div {...reveal} custom={1} className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/3.2] rounded-3xl overflow-hidden shadow-xl">
              <Image src="/images/E-Waste-Collection-Logistics.webp" alt="Collection and logistics" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 bg-white rounded-2xl px-6 py-4 shadow-xl flex items-center gap-3">
              <Leaf size={28} className="text-accent-600" />
              <div>
                <p className="font-heading font-bold text-primary-800 leading-tight">Zero Landfill</p>
                <p className="text-xs text-secondary-500">Processing target</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── INDUSTRIES WE SERVE (marquee) ── */}
      <section className="py-16 lg:py-24 bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Trusted Across Sectors"
            title="Industries We Serve"
            intro="From banks and hospitals to factories and data centres, organisations rely on us to dispose of their waste responsibly."
            className="mb-12"
          />
        </div>
        <div className="marquee-rail relative">
          <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <div className="marquee-x flex w-max gap-5 px-5" style={{ "--marquee-duration": "50s" }}>
            {[...sectors, ...sectors].map((s, i) => (
              <div key={i} aria-hidden={i >= sectors.length} className="group relative w-[240px] sm:w-[280px] h-[300px] rounded-2xl overflow-hidden shrink-0">
                <Image src={s.image} alt={i < sectors.length ? s.label : ""} fill sizes="280px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-900/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-accent-500 text-white flex items-center justify-center shrink-0">
                    <s.icon size={19} />
                  </span>
                  <p className="font-heading font-bold text-white leading-tight">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LatestInsights />

      {/* ── CONTACT STRIP ── */}
      <section className="py-14 lg:py-16 bg-secondary-50 border-t border-secondary-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
          {[
            { icon: Phone, label: "Call Us", value: companyInfo.tollFree, href: `tel:${companyInfo.tollFree.replace(/\s/g, "")}` },
            { icon: Mail, label: "Email Us", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
            { icon: MapPin, label: "Visit Our Plant", value: "Vamaj Road, Mahesana, Gujarat", href: companyInfo.mapUrl },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 bg-white rounded-2xl p-6 shadow-card hover:shadow-lg transition-shadow"
            >
              <span className="w-14 h-14 rounded-full bg-primary-700 text-white flex items-center justify-center shrink-0 group-hover:bg-accent-600 transition-colors">
                <c.icon size={22} />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-secondary-500">{c.label}</span>
                <span className="block font-semibold text-primary-800 break-all">{c.value}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
