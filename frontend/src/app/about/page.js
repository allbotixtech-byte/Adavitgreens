"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ShieldCheck, Eye, Search, Lock, BarChart3, Target, Recycle, Users, TreePine, GraduationCap, Wrench, Cpu, Zap, Factory, Truck, CheckCircle2, ChevronDown, FileCheck, Headset, MapPin, Building2, Scale, Quote,
} from "lucide-react";
import { services } from "@/data/services";
import HorizontalShowcase from "@/components/sections/HorizontalShowcase";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink from "@/components/ui/PillLink";

const values = [
  { icon: ShieldCheck, title: "Legitimacy First", desc: "We only do what our authorisations permit us to do. No exceptions, whatever the tonnage." },
  { icon: Eye, title: "Traceability", desc: "Every kilogram that enters our gate can be accounted for on its way out." },
  { icon: Lock, title: "Safety", desc: "PPE, training and handling protocols are not overheads; they are the licence to operate." },
  { icon: Search, title: "Transparency", desc: "Our clients see the recovery logic behind our pricing." },
  { icon: BarChart3, title: "Continuous Recovery", desc: "Every process line is reviewed against one question: what are we still losing?" },
];

const infrastructure = [
  {
    icon: Cpu,
    title: "E-Waste Line",
    desc: "Skilled hands take each device apart before anything is shredded, so hazardous components and high-value boards are removed while they are still intact.",
    items: ["Manual de-manufacturing bays", "Primary shredder", "Magnetic & eddy-current separation", "Density-based sorting", "PCB segregation & storage"],
  },
  {
    icon: Recycle,
    title: "Plastic Line",
    desc: "Sorting, washing and granulation in one continuous run, with every batch tested before it leaves the gate as production-grade material.",
    items: ["Sorting conveyor", "Washing & drying unit", "Granulator & agglomerator", "Batch-wise quality testing"],
  },
  {
    icon: Zap,
    title: "Battery & Solar",
    desc: "Kept physically apart from every other stream. Cells are discharged and dismantled in a dedicated area before channelling to authorised downstream processors.",
    items: ["Dedicated segregated storage", "Discharge & dismantling area", "Authorised downstream channelling"],
  },
  {
    icon: Factory,
    title: "Support Infrastructure",
    desc: "The equipment that makes the paperwork true — weighed at the gate, filmed in transit, and recorded from arrival to certificate.",
    items: ["Electronic weighbridge", "CCTV-covered material movement", "Hazardous storage zones", "Data destruction room", "GPS-tracked collection vehicles"],
  },
];

const csr = [
  { icon: GraduationCap, title: "Awareness Drives", desc: "At schools, colleges and residential societies on household e-waste segregation." },
  { icon: Users, title: "Collection Camps", desc: "With corporate partners, RWAs and municipal bodies." },
  { icon: Wrench, title: "Skill Training", desc: "For informal sector workers transitioning into formal recycling roles." },
  { icon: TreePine, title: "Facility Greening", desc: "Tree plantation and environmental restoration at our facility." },
];

const visionPoints = [
  "A resource economy where reaching end-of-life is a stage in a material's journey — never the end of it.",
  "Formal, authorised recycling at a scale that makes informal handling the exception in India, not the norm.",
  "Compliance that proves itself — every tonne traceable from the weighbridge to the certificate.",
];

const missionPoints = [
  "Give every waste generator a formal, fully documented and commercially fair channel for what they retire.",
  "Recover the maximum from each consignment and send the minimum to landfill — measured, never estimated.",
  "Make compliance straightforward for producers and importers, and create safe, skilled work in the process.",
];

/** Service catalogue mapped onto the horizontal showcase's item shape. */
const serviceShowcase = services.map((svc) => ({
  icon: svc.icon,
  label: svc.title,
  desc: svc.summary,
  image: svc.image,
  href: svc.href,
}));

/** Quick facts shown beneath the "Who We Are" narrative. */
const whoWeAreFacts = [
  { icon: MapPin, label: "Vamaj, Mahesana", sub: "Gujarat, India" },
  { icon: ShieldCheck, label: "GPCB Authorised", sub: "E-waste & plastic waste" },
  { icon: Building2, label: "Private Limited", sub: "Incorporated 2019" },
];

const whyUs = [
  {
    icon: ShieldCheck,
    title: "Authorised, Not Just Available",
    desc: "Every stream we accept is covered by a valid CPCB or GPCB authorisation. If we are not permitted to handle something, we say so and point you to someone who is.",
  },
  {
    icon: Factory,
    title: "We Process It Ourselves",
    desc: "Material is recycled at our own facility, not brokered onward. That is why the certificates we issue can be traced back to a weighbridge slip and a processing batch.",
  },
  {
    icon: FileCheck,
    title: "Documentation as Standard",
    desc: "Manifests, certificates of recycling and data destruction, and quarterly filings are part of the service - not an extra you have to chase after the truck leaves.",
  },
  {
    icon: Scale,
    title: "Recovery-Based Pricing",
    desc: "Valuations are built from what we actually recover, and we show you the logic. No flat scrap rate that quietly keeps the upside on our side of the table.",
  },
  {
    icon: Headset,
    title: "One Point of Contact",
    desc: "A named account manager across every stream you hand us - e-waste, plastics, biomedical or solid waste - instead of four vendors and four escalation paths.",
  },
  {
    icon: Truck,
    title: "Pan-India Collection",
    desc: "GPS-tracked reverse logistics reaching single sites and distributed branch networks alike, with sealed transport and signed handover at every pickup.",
  },
];

const glanceStats = [
  { value: "2019", label: "Incorporated in Gujarat", icon: Building2 },
  { value: "8", label: "Waste Streams Handled", icon: Recycle },
  { value: "XXX+", label: "Organisations Served", icon: Users },
  { value: "Pan-India", label: "Collection Coverage", icon: MapPin },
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

/**
 * Infrastructure accordion. Opens on hover on pointer devices and on tap/click
 * everywhere else, so it still works on touch where hover does not exist.
 */
function InfrastructureAccordion() {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {infrastructure.map((infra, i) => {
        const open = active === i;
        return (
          <div
            key={infra.title}
            onMouseEnter={() => setActive(i)}
            className={`rounded-2xl bg-white border transition-all duration-300 ${
              open ? "border-accent-400 shadow-lg" : "border-secondary-100 shadow-card"
            }`}
          >
            <button
              type="button"
              onClick={() => setActive(open ? -1 : i)}
              aria-expanded={open}
              className="w-full flex items-center gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
            >
              <span
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  open ? "bg-accent-600 text-white" : "bg-primary-50 text-primary-600"
                }`}
              >
                <infra.icon size={21} aria-hidden="true" />
              </span>
              <span className="font-heading text-lg sm:text-xl font-bold text-primary-800">{infra.title}</span>
              <ChevronDown
                size={20}
                className={`ml-auto shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-accent-600" : "text-secondary-400"}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.2, 0, 0, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-6 sm:pl-[84px]">
                    <p className="text-sm leading-relaxed text-secondary-600 mb-4">{infra.desc}</p>
                    <ul className="flex flex-wrap gap-2">
                      {infra.items.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 border border-accent-100 px-3 py-1.5 text-xs font-medium text-primary-800"
                        >
                          <CheckCircle2 size={13} className="text-accent-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/** Vision / Mission card. */
function PurposeCard({ icon: Icon, label, tagline, points, tone, index }) {
  const green = tone === "green";
  return (
    <motion.div
      {...reveal}
      custom={index}
      className={`group relative bg-white rounded-2xl p-7 sm:p-9 shadow-card hover:shadow-xl transition-shadow border-t-4 ${
        green ? "border-accent-500" : "border-primary-600"
      }`}
    >
      <div className="flex items-center gap-4 mb-6">
        <span
          className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
            green
              ? "bg-accent-50 text-accent-700 group-hover:bg-accent-600 group-hover:text-white"
              : "bg-primary-50 text-primary-600 group-hover:bg-primary-700 group-hover:text-white"
          }`}
        >
          <Icon size={30} />
        </span>
        <div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary-800 leading-tight">{label}</h3>
          <p className="font-heading text-sm sm:text-base font-semibold text-accent-700 mt-1">{tagline}</p>
        </div>
      </div>
      <ul className="space-y-4">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed text-secondary-600">
            <CheckCircle2 size={19} className="text-accent-600 shrink-0 mt-0.5" />
            {p}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="Built on a Simple Belief: Nothing Is Waste Until It Is Wasted."
        eyebrow="About Advait Green"
        subtitle="An authorised recycling company built for India's next decade of electronic, plastic and battery waste."
        image="/images/E-West-Managment-5.webp"
        breadcrumbs={[{ label: "About Us" }]}
      >
        <PillLink href="/contact" variant="green">
          Contact Us <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── WHO WE ARE (image left, text right) ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div {...reveal} className="relative">
              <div className="relative aspect-[4/3.6] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="/images/E-West-Managment-2.webp"
                  alt="Manual de-manufacturing at the Advait Green facility"
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -top-5 -left-5 w-28 h-28 rounded-2xl bg-accent-100 -z-10" />
              <div className="absolute -bottom-6 right-4 sm:-right-4 lg:-right-8 bg-white rounded-2xl p-4 pr-6 shadow-xl flex items-center gap-4">
                <span className="relative w-[88px] h-[50px] shrink-0">
                  <Image src="/images/ADVAIT_Logo.webp" alt="" fill sizes="88px" className="object-contain" />
                </span>
                <div className="border-l border-secondary-100 pl-4">
                  <p className="font-heading font-bold text-primary-800 leading-tight">Incorporated 2019</p>
                  <p className="text-xs text-secondary-500">Vamaj, Mahesana</p>
                </div>
              </div>
            </motion.div>

            <motion.div {...reveal} custom={1}>
              <SectionHeading eyebrow="Who We Are" title="A Recycling Company Built for India's Next Decade of Waste" align="left" />
              <p className="mt-4 font-heading text-base sm:text-lg font-bold text-accent-700">
                CPCB &amp; GPCB Authorised Recycler From Mahesana, Gujarat
              </p>
              <p className="mt-4 text-secondary-600 leading-relaxed">
                Advait Green Recycling Private Limited was established with a clear intent — to build formal, traceable recycling capacity in a sector still dominated by informal handling.
              </p>
              <p className="mt-4 text-secondary-600 leading-relaxed">
                Today we operate an integrated facility at Vamaj, Mahesana (Gujarat), authorised by the Gujarat Pollution Control Board to handle electronic waste and plastic waste. We serve organisations across India, from single-site SMEs to multi-location enterprises with quarterly decommissioning cycles.
              </p>

              <blockquote className="relative mt-6 rounded-2xl bg-primary-800 p-5 sm:p-6 overflow-hidden border-l-4 border-accent-500">
                <Quote size={64} strokeWidth={1} className="absolute -top-1 -right-1 text-white/10 pointer-events-none" aria-hidden="true" />
                <p className="relative font-heading text-lg sm:text-xl leading-snug font-bold text-white">
                  Anyone can make waste disappear. <span className="text-accent-400">The work is proving where it went.</span>
                </p>
              </blockquote>
            </motion.div>
          </div>

          {/* Quick facts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 lg:mt-20">
            {whoWeAreFacts.map((f, i) => (
              <motion.div
                key={f.label}
                {...reveal}
                custom={i}
                className="group flex items-center gap-4 rounded-2xl bg-secondary-50 border border-secondary-100 p-5 hover:bg-white hover:shadow-lg transition-all"
              >
                <span className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                  <f.icon size={21} />
                </span>
                <div>
                  <p className="font-heading font-bold text-primary-800 leading-tight">{f.label}</p>
                  <p className="text-sm text-secondary-500 mt-0.5">{f.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AT A GLANCE ── */}
      <section className="relative py-14 lg:py-16 overflow-hidden bg-primary-900">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-900 to-primary-700" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {glanceStats.map((stat, i) => (
              <motion.div key={stat.label} {...reveal} custom={i} className="text-center lg:border-r lg:last:border-r-0 border-white/10">
                <span className="mx-auto mb-4 w-14 h-14 rounded-full bg-accent-500 text-white flex items-center justify-center shadow-lg">
                  <stat.icon size={24} />
                </span>
                <p className="font-heading text-3xl lg:text-4xl font-bold tracking-tight text-white mb-1">{stat.value}</p>
                <p className="text-sm text-white/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION & MISSION ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Our Purpose" title="Vision & Mission" className="mb-12" />
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <PurposeCard icon={Eye} label="Our Vision" tagline="A Circular Economy, Made Practical" points={visionPoints} tone="navy" index={0} />
            <PurposeCard icon={Target} label="Our Mission" tagline="Documented Recovery, Every Consignment" points={missionPoints} tone="green" index={1} />
          </div>
        </div>
      </section>

      {/* ── WHY ADVAIT GREEN ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why Advait Green"
            title="What Actually Separates Us"
            intro="None of these are positioning statements. Each one shows up somewhere a client can check it — on a certificate, in a weighbridge record, or from the person whose name is on the manifest."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                {...reveal}
                custom={i % 3}
                className="group bg-white rounded-2xl p-7 shadow-card hover:shadow-xl border border-secondary-100 border-b-4 border-b-transparent hover:border-b-accent-500 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="w-14 h-14 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center mb-5 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                  <item.icon size={26} />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary-800 mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-secondary-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE (text + accordion left, image right) ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow="Capability"
              title="Infrastructure & Facility"
              intro="Engineered for recovery, not just disposal — different fractions need different treatment to retain their value."
              align="left"
              className="mb-8"
            />
            <InfrastructureAccordion />
          </motion.div>
          <motion.div {...reveal} custom={1} className="relative lg:sticky lg:top-36">
            <div className="relative aspect-[4/4.4] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/E-West-Managment-1.webp"
                alt="Circuit boards recovered at the facility"
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                Recovering What Others Discard
              </p>
            </div>
            <div className="absolute -top-6 right-6 bg-primary-800 text-white rounded-2xl p-4 shadow-xl flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-accent-500 flex items-center justify-center">
                <ShieldCheck size={22} />
              </span>
              <div>
                <p className="font-heading font-bold leading-tight">GPCB Authorised</p>
                <p className="text-xs text-white/70">E-waste & plastic waste</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-primary-900">
        <Image src="/images/home_bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/90 via-primary-900/85 to-primary-700/80" />

        <div className="relative">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-12">
            <SectionHeading eyebrow="What Guides Us" title="Our Core Values" tone="dark" />
          </div>

          {/* Card rail — duplicated once and translated -50%, so it loops seamlessly */}
          <div className="relative">
            <div className="overflow-hidden marquee-rail">
              <div className="flex gap-5 w-max marquee-x px-5 pb-2">
                {[...values, ...values].map((val, i) => (
                  <article
                    key={`${val.title}-${i}`}
                    aria-hidden={i >= values.length}
                    className="group relative shrink-0 rounded-2xl p-7 sm:p-8 flex flex-col w-[270px] sm:w-[310px] min-h-[300px] bg-white/[0.07] border border-white/15 backdrop-blur-sm hover:bg-white/[0.12] transition-colors"
                  >
                    <span className="w-14 h-14 rounded-full bg-accent-500 text-white flex items-center justify-center shadow-lg">
                      <val.icon size={26} />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-white mt-6 mb-3 leading-tight">{val.title}</h3>
                    <p className="text-sm leading-relaxed text-white/70">{val.desc}</p>
                    <span aria-hidden="true" className="mt-auto block h-[3px] w-10 rounded-full bg-accent-500 transition-all duration-300 group-hover:w-20" />
                  </article>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 pointer-events-none bg-gradient-to-r from-primary-950/90 to-transparent" />
            <div aria-hidden="true" className="hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 pointer-events-none bg-gradient-to-l from-primary-900/90 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <HorizontalShowcase eyebrow="What We Do" title="Seven Streams, One Authorisation Trail" items={serviceShowcase} />

      {/* ── CSR ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Giving Back" title="CSR & Community" className="mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {csr.map((item, i) => (
              <motion.div
                key={item.title}
                {...reveal}
                custom={i}
                className="group bg-white rounded-2xl p-7 text-center shadow-card hover:shadow-xl border-t-4 border-accent-500 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="mx-auto w-16 h-16 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-5 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                  <item.icon size={28} />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary-800 mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-secondary-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-14 lg:py-20 overflow-hidden bg-gradient-to-r from-primary-800 via-primary-700 to-accent-700">
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full border-[40px] border-white/5" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4 max-w-[640px] mx-auto">
            Ready to Recycle Responsibly?
          </h2>
          <p className="text-white/80 text-sm sm:text-base max-w-[540px] mx-auto mb-8 leading-relaxed">
            Tell us what you have and where it is. We&apos;ll come back within one working day with a collection plan and an indicative valuation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <PillLink href="/schedule-pickup" variant="white" className="justify-center">
              <Truck size={16} className="text-accent-600" /> Schedule a Free Pickup
            </PillLink>
            <PillLink href="/contact" variant="ghost" className="justify-center">
              Contact Us <ArrowRight size={16} />
            </PillLink>
          </div>
        </div>
      </section>
    </>
  );
}
