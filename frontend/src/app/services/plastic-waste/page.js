"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight, Recycle, Package, Factory, Droplets, Truck, ShieldCheck, FileCheck, Leaf, FlaskConical, Scale, Eye, TrendingUp, SlidersHorizontal, Award, ClipboardCheck, Sparkles, Layers, Container, Thermometer, Globe, BarChart3, CheckCircle2,
} from "lucide-react";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import WhyAdvaitGreen from "@/components/sections/WhyAdvaitGreen";
import HorizontalShowcase from "@/components/sections/HorizontalShowcase";
import BenefitsMarquee from "@/components/sections/BenefitsMarquee";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink from "@/components/ui/PillLink";

/* ── DATA ── */

const wasteItems = [
  {
    icon: Package,
    label: "Post-Consumer Packaging",
    desc: "Bottles, containers, pouches, carry bags and food packaging collected from households, commercial establishments and municipal channels. Sorted by polymer type before processing.",
    image: "/images/Post-Consumer-Packaging.webp",
  },
  {
    icon: Factory,
    label: "Post-Industrial Waste",
    desc: "Manufacturing offcuts, rejects, runners, sprues and edge trims from injection moulding, blow moulding and extrusion plants. Clean, single-polymer streams ideal for direct granulation.",
    image: "/images/Post-Industrial-Waste.webp",
  },
  {
    icon: Layers,
    label: "Multi-Layered Packaging",
    desc: "Chip packets, tetra-style cartons and laminated pouches that combine plastic with aluminium or paper. Channelled to authorised co-processing partners for energy or material recovery.",
    image: "/images/Multi-Layered-Packaging.webp",
  },
  {
    icon: Container,
    label: "Rigid Plastics",
    desc: "HDPE drums, PP crates, PET bottles, LDPE containers and PVC pipes. Cleaned, shredded and granulated into production-grade pellets with batch-wise quality testing.",
    image: "/images/Rigid-Plastics.webp",
  },
  {
    icon: Recycle,
    label: "Flexible Films & Wraps",
    desc: "Stretch wrap, shrink film, agricultural mulch film and packaging liners. Washed, dried and agglomerated into dense granules suitable for re-extrusion into new film or moulded products.",
    image: "/images/Flexible-Films-Wraps.webp",
  },
  {
    icon: Leaf,
    label: "Agricultural Plastic",
    desc: "Mulch films, drip irrigation pipes, greenhouse covers and fertiliser bags. Often contaminated with soil and chemicals - our wash line removes contaminants before recycling.",
    image: "/images/Agricultural-Plastic.webp",
  },
];

const processSteps = [
  { icon: Truck, num: "01", title: "Collection", desc: "Pre-consumer and post-consumer plastic waste collected from industries, institutions and local bodies per MOEF & CPCB guidelines." },
  { icon: Eye, num: "02", title: "Sorting", desc: "Manual and semi-automated sorting by polymer type (HDPE, PP, PET, LDPE, PVC) - contaminated and non-recyclable fractions are separated." },
  { icon: SlidersHorizontal, num: "03", title: "Size Reduction", desc: "Shredding reduces the volume-to-weight ratio for efficient washing and processing. Output: uniform plastic flakes ready for the wash line." },
  { icon: Droplets, num: "04", title: "Washing & Drying", desc: "Hot and cold wash cycles remove labels, adhesives, dirt and food residue. Centrifugal dryers bring moisture content below processing thresholds." },
  { icon: Thermometer, num: "05", title: "Granulation", desc: "Clean flakes are melted, filtered and extruded into uniform pellets. Each batch is tested for MFI, density and contamination levels before dispatch." },
  { icon: Sparkles, num: "06", title: "Quality Output", desc: "Production-grade recycled granules supplied to manufacturers - closing the loop from waste stream back to production line." },
];

const granuleTypes = [
  { name: "LDPE Granules", color: "var(--color-accent-600)" },
  { name: "LLDPE Granules", color: "var(--color-primary-700)" },
  { name: "PP Granules", color: "var(--color-accent-500)" },
  { name: "HDPE Granules", color: "var(--color-primary-600)" },
  { name: "PET Flakes", color: "var(--color-accent-700)" },
];

const outputStats = [
  { stat: "95%", label: "Recycled plastic finds new life", icon: Recycle },
  { stat: "500 MT", label: "Monthly processing capacity", icon: Factory },
  { stat: "Batch-wise", label: "Quality testing of every output", icon: FlaskConical },
  { stat: "Zero", label: "Effluent discharge - ETP treated", icon: Droplets },
];

const plasticBenefits = [
  { icon: Leaf, title: "Less Greenhouse Gases", desc: "Recycling plastic produces significantly fewer emissions than manufacturing virgin plastic from petroleum - reducing your carbon footprint measurably." },
  { icon: Globe, title: "Conservation of Resources", desc: "Every tonne of recycled plastic saves approximately 2,600 litres of oil, 5,774 KwH of energy and 23 cubic metres of landfill space." },
  { icon: BarChart3, title: "Better Waste Management", desc: "Structured recycling diverts plastic from informal channels, open burning and waterways - preventing soil and water contamination." },
  { icon: TrendingUp, title: "70% More Employment", desc: "Plastic recycling generates 70% more jobs compared to landfilling or incineration - supporting livelihoods across the collection and processing chain." },
  { icon: Award, title: "EPR Compliance", desc: "Our facility generates EPR certificates for brand owners and producers - meeting quarterly targets under Plastic Waste Management Rules." },
  { icon: Recycle, title: "Circular Economy", desc: "Clean, graded granules go back to manufacturers as production-ready material - closing the loop from waste stream to production line." },
];

const statCards = [
  { stat: "500 MT", label: "Monthly Recycling Capacity", dark: true },
  { stat: "95%", label: "Recycled Plastic Finds New Life", dark: false },
  { stat: "70%", label: "More Jobs Than Landfilling", dark: true },
  { stat: "5,774", label: "KwH Energy Saved Per Tonne", dark: false },
  { stat: "2,600L+", label: "Oil Saved Per Tonne", dark: true },
  { stat: "23m³", label: "Landfill Space Saved Per Tonne", dark: false },
  { stat: "100%", label: "Regulatory Compliance", dark: true },
  { stat: "Pan-India", label: "Collection Network", dark: false },
];

const eprItems = [
  { icon: ClipboardCheck, title: "CPCB Portal Registration", desc: "We assist with onboarding and annual target computation on the CPCB EPR portal." },
  { icon: Scale, title: "Target Fulfilment Planning", desc: "Collection network setup and processing aligned to your quarterly EPR targets." },
  { icon: FileCheck, title: "EPR Certificate Generation", desc: "Certificates issued against verified recycling volumes from our authorised facility." },
  { icon: ShieldCheck, title: "Audit-Ready Documentation", desc: "Quarterly filings, annual returns and manifest documentation for regulatory audits." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.2, 0, 0, 1] },
  }),
};

const reveal = { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-60px" }, variants: fadeUp };

/* ── MAIN PAGE ── */

export default function PlasticWastePage() {
  return (
    <>
      {/* ── BANNER ── */}
      <PageBanner
        eyebrow="Our Services"
        title="Plastic Waste Management"
        subtitle="From post-consumer waste to production-ready recycled granules."
        image="/images/plastic-west.webp"
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Plastic Waste Management" }]}
      >
        <PillLink href="/contact" variant="green">
          Contact Us <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── OVERVIEW ── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal}>
            <SectionHeading eyebrow="The Challenge" title="India's Plastic Crisis Needs a Circular Solution" align="left" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-secondary-600">
              <p className="text-base font-semibold text-primary-700">
                <span className="text-accent-700">Closing the loop on plastic.</span> From post-consumer waste to production-ready granules - we turn plastic scrap into valuable secondary raw material, keeping it out of landfills and oceans.
              </p>
              <p>
                India generates over 3.5 million tonnes of plastic waste annually. Much of it ends up in landfills, waterways and oceans - taking hundreds of years to degrade while leaching microplastics into the food chain.
              </p>
              <p>
                Under the Plastic Waste Management Rules, 2016 (amended 2021), producers, importers and brand owners carry Extended Producer Responsibility for the plastic packaging they introduce into the market. Advait Green Recycling helps businesses meet these obligations while ensuring plastic waste is genuinely recycled, not just diverted to informal channels.
              </p>
              <p>
                Our GPCB-authorised facility processes plastic waste through sorting, washing, shredding and granulation - producing clean, graded pellets that go back to manufacturers, completing the circular loop.
              </p>
            </div>
          </motion.div>

          <motion.div {...reveal} custom={1} className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/India'sPlasticCrisisNeedsaCircularSolution.webp"
                alt="Plastic waste recycling facility"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 sm:-right-4 lg:-right-6 bg-primary-800 text-white rounded-2xl p-5 shadow-xl flex items-center gap-4 max-w-[290px]">
              <span className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center shrink-0">
                <ShieldCheck size={24} />
              </span>
              <div>
                <p className="font-heading font-bold leading-tight">GPCB Authorised</p>
                <p className="text-sm text-white/75">500 MT/month processing capacity</p>
              </div>
            </div>
            <div className="hidden sm:block absolute -top-5 -left-5 w-28 h-28 rounded-2xl bg-accent-100 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* ── WHAT WE HANDLE ── */}
      <HorizontalShowcase eyebrow="Accepted Categories" title="What We Handle" items={wasteItems} />

      {/* ── RECYCLING PROCESS ── */}
      <ProcessTimeline subtitle="How It Works" title="Plastic Waste Recycling Process" steps={processSteps} />

      {/* ── OUTPUT PRODUCTS ── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow="Our Output"
              title={
                <>
                  Recycled Granules & <span className="text-accent-600">Products</span>
                </>
              }
              align="left"
            />
            <p className="mt-5 mb-6 text-[15px] leading-relaxed text-secondary-600">
              95% of our recycled plastic finds new life in a wide array of new products and packaging - reducing raw material consumption and diverting waste from landfills. Every batch is quality-tested for melt flow index, density and contamination.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {granuleTypes.map((g, i) => (
                <motion.div
                  key={g.name}
                  {...reveal}
                  custom={i}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-secondary-50 border border-secondary-100 hover:border-accent-400 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full shrink-0 ring-4 ring-white shadow-sm" style={{ backgroundColor: g.color }} />
                  <span className="text-sm font-semibold text-primary-800">{g.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {outputStats.map((item, i) => (
              <motion.div
                key={item.label}
                {...reveal}
                custom={i}
                className="group bg-white rounded-2xl p-5 sm:p-6 text-center shadow-card hover:shadow-xl border-t-4 border-accent-500 transition-shadow"
              >
                <span className="mx-auto mb-4 w-14 h-14 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  <item.icon size={26} />
                </span>
                <p className="font-heading text-2xl font-bold text-primary-800 mb-1">{item.stat}</p>
                <p className="text-xs sm:text-sm leading-snug text-secondary-600">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <BenefitsMarquee eyebrow="Why It Matters" title="Benefits of Plastic Waste Recycling" items={plasticBenefits} />

      {/* ── WHY ADVAIT GREEN ── */}
      <WhyAdvaitGreen
        title="Why Advait Green for"
        highlight="Plastic Waste Recycling"
        desc="GPCB authorised plastic waste recycler with 500 MT/month capacity — trusted by brands, municipalities and manufacturers across India."
        stats={statCards}
      />

      {/* ── EPR COMPLIANCE ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow="Regulatory"
              title={
                <>
                  EPR Compliance for <span className="text-accent-600">Brand Owners</span>
                </>
              }
              align="left"
            />
            <p className="mt-5 mb-4 text-[15px] leading-relaxed text-secondary-600">
              Under the Plastic Waste Management Rules, producers, importers and brand owners must fulfil Extended Producer Responsibility targets for the plastic packaging they place on the market. Non-compliance attracts penalties and can disrupt business operations.
            </p>
            <p className="mb-7 text-[15px] leading-relaxed text-secondary-600">
              Advait Green generates EPR certificates against verified recycling volumes from our own facility - ensuring your quarterly targets are met with auditable documentation, not paper credits.
            </p>
            <PillLink href="/services/epr" variant="navy">
              Learn More About EPR Services <ArrowRight size={16} />
            </PillLink>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {eprItems.map((item, i) => (
              <motion.div
                key={item.title}
                {...reveal}
                custom={i}
                className="group bg-white rounded-2xl p-6 shadow-card hover:shadow-xl transition-shadow"
              >
                <span className="mb-4 w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  <item.icon size={22} />
                </span>
                <h3 className="font-heading text-base font-bold text-primary-800 mb-1.5">{item.title}</h3>
                <p className="text-sm leading-relaxed text-secondary-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="relative py-16 lg:py-20 overflow-hidden bg-primary-900">
        <Image src="/images/home_bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/90 via-primary-900/85 to-primary-700/80" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
          <SectionHeading
            eyebrow="Get Started"
            title="Have Waste Sitting in Storage? Let's Move It Responsibly."
            intro="Tell us what you have and where it is. We'll come back within one working day with a collection plan and an indicative valuation."
            tone="dark"
          />
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
            {["Free doorstep pickup", "Certified recycling", "EPR documentation"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-accent-400" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PillLink href="/schedule-pickup" variant="green">
              Schedule a Free Pickup <ArrowRight size={16} />
            </PillLink>
            <PillLink href="/contact" variant="ghost">
              Contact Us
            </PillLink>
          </div>
        </div>
      </section>
    </>
  );
}
