"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowDown, Cpu, Monitor, Server, Smartphone, Cable, Printer, CircuitBoard, Radio, ShieldCheck, Truck, Eye, PackageCheck, Wrench, RotateCcw, Scale, Search, Magnet, Zap, FlaskConical, Container, Flame, TrendingUp, Boxes, SlidersHorizontal, Globe, AlertTriangle, Lightbulb, Building2, Lock, MapPin, Phone, Clock, CheckCircle2,
} from "lucide-react";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import WhyAdvaitGreen from "@/components/sections/WhyAdvaitGreen";
import HorizontalShowcase from "@/components/sections/HorizontalShowcase";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink from "@/components/ui/PillLink";

const heroSlides = [
  {
    image: "/images/E-West-Managment-1.webp",
    title: "Recover the Metal.",
    highlight: "Spare the Mountain.",
    desc: "Every discarded laptop, server and handset holds recoverable gold, copper and rare earths. We extract them responsibly - so the earth doesn't have to be dug up again.",
  },
  {
    image: "/images/E-West-Managment-2.webp",
    title: "From Circuit Boards",
    highlight: "to Clean Commodities.",
    desc: "Our mechanised lines shred, separate and recover copper, aluminium, steel and precious metals from printed circuit boards - returning clean secondary raw material to industry.",
  },
  {
    image: "/images/E-West-Managment-3.webp",
    title: "Authorised. Auditable.",
    highlight: "Liability Transferred.",
    desc: "CPCB and GPCB authorised processing means your e-waste liability actually transfers - backed by Certificates of Recycling and full chain-of-custody documentation.",
  },
  {
    image: "/images/E-West-Managment-4.webp",
    title: "Manual Precision Meets",
    highlight: "Mechanical Scale.",
    desc: "Skilled de-manufacturing teams disassemble each device by hand before mechanical shredding and separation extract every recoverable fraction - ferrous, non-ferrous, plastics, glass and hazardous components.",
  },
  {
    image: "/images/E-West-Managment-5.webp",
    title: "Zero Waste.",
    highlight: "Maximum Recovery.",
    desc: "Our target is complete diversion from landfill. Every processed consignment yields clean metal, reusable plastic, and documented evidence for your EPR and ESG reporting.",
  },
];

const wasteItems = [
  {
    icon: Monitor,
    label: "Computers & Workstations",
    desc: "Desktops, laptops, workstations and thin clients - including all internal components such as motherboards, RAM, processors, hard drives and power supplies. We handle individual units as well as bulk IT refresh disposals.",
    image: "/images/computer-workstation.webp",
  },
  {
    icon: Server,
    label: "Servers & Networking",
    desc: "Rack-mount servers, blade servers, routers, switches, modems, PBX systems and telecom exchange equipment. From data centre decommissions to branch-office cleanouts, every piece is inventoried and processed.",
    image: "/images/server-networking.webp",
  },
  {
    icon: Cpu,
    label: "UPS & Power Systems",
    desc: "Uninterruptible power supplies, voltage regulators, power distribution units and battery backup systems. Batteries are safely separated and channelled to authorised recyclers; electronics enter our shredding line.",
    image: "/images/ups-power-station.webp",
  },
  {
    icon: Printer,
    label: "Monitors & Peripherals",
    desc: "CRT and flat-panel monitors, printers, scanners, copiers, projectors, keyboards, mice and other peripherals. CRT monitors receive special treatment due to leaded glass and phosphor coatings.",
    image: "/images/Monitors-Peripherals.webp",
  },
  {
    icon: Cable,
    label: "Cables & Connectors",
    desc: "Power cables, data cables, wiring harness, connectors and cable assemblies. Copper and aluminium are recovered through mechanical stripping and granulation for return to the secondary metal market.",
    image: "/images/Cables-Connectors.webp",
  },
  {
    icon: CircuitBoard,
    label: "Circuit Boards (PCBs)",
    desc: "Populated and bare printed circuit boards from any source - computers, telecom, industrial controls, consumer electronics. PCBs contain the highest concentration of precious metals and are processed for gold, silver, palladium and copper recovery.",
    image: "/images/Circuit-Boards-PCBs.webp",
  },
  {
    icon: Smartphone,
    label: "Consumer Electronics",
    desc: "Televisions, audio systems, home appliances, smartphones, tablets and gaming consoles. Items are dismantled, hazardous components (batteries, capacitors, mercury lamps) are separated, and recyclable fractions enter the recovery stream.",
    image: "/images/Consumer-Electronics.webp",
  },
  {
    icon: Radio,
    label: "Industrial Equipment",
    desc: "PLC controllers, SCADA systems, sensors, relays, instrumentation panels and factory automation components. Industrial e-waste often contains specialised alloys and rare earth elements that we channel to authorised downstream processors.",
    image: "/images/Industrial-Equipment.webp",
  },
];

const statCards = [
  { stat: "500+", label: "Corporates Served", dark: true },
  { stat: "24x7", label: "Toll-Free Support", dark: false },
  { stat: "100%", label: "Compliant Processing", dark: true },
  { stat: "10+", label: "Years of Recycling Excellence", dark: false },
  { stat: "15+", label: "Quality Checks Per Batch", dark: true },
  { stat: "50K+", label: "Tonnes Processed Annually", dark: false },
  { stat: "99%", label: "Material Recovery Rate", dark: true },
  { stat: "Pan-India", label: "Collection Network", dark: false },
];

const processSteps = [
  {
    icon: Cpu,
    title: "E-Waste",
    desc: "End-of-life electronics received from corporates, institutions and collection drives.",
  },
  {
    icon: Truck,
    title: "Collection",
    desc: "Sealed, GPS-tracked pickup in closed vehicles with manifest documentation.",
  },
  {
    icon: PackageCheck,
    title: "To Plant",
    desc: "Gate-entry weighment, inspection and logging at our Mahesana facility.",
  },
  {
    icon: Wrench,
    title: "Segregation",
    desc: "Manual dismantling into ferrous, non-ferrous, plastics, glass, PCBs and hazardous fractions.",
  },
  {
    icon: RotateCcw,
    title: "Recovery",
    desc: "Shredding, magnetic and eddy-current separation to extract clean secondary raw materials.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.2, 0, 0, 1] },
  }),
};

const journeySteps = [
  {
    icon: AlertTriangle,
    num: "01",
    title: "The Problem",
    desc: "India generates over 1.7 million tonnes of e-waste annually, yet less than a third reaches formal recycling - the rest poisons communities and ecosystems through soil and groundwater contamination.",
  },
  {
    icon: Globe,
    num: "02",
    title: "Global Reality",
    desc: "5–7 million tonnes of e-waste are generated globally each year. Developed nations often export electronic waste to countries like India, fuelling an informal recycling industry that endangers workers.",
  },
  {
    icon: MapPin,
    num: "03",
    title: "Indian Scenario",
    desc: "India's IT sector is growing at over 25% annually, driving rapid hardware obsolescence. Metro cities contribute 65% of total e-waste, yet formal recycling infrastructure remains limited.",
  },
  {
    icon: Lightbulb,
    num: "04",
    title: "The Opportunity",
    desc: "One tonne of circuit boards yields more gold than 17 tonnes of mined ore. Systematic recovery of metals, plastics and rare earths reduces mining pressure and returns value to industry.",
  },
  {
    icon: Building2,
    num: "05",
    title: "For Organisations",
    desc: "Establish a formal e-waste policy. Partner with authorised recyclers like Advait Green for compliant disposal. Conduct regular audits and employee awareness programmes.",
  },
  {
    icon: Smartphone,
    num: "06",
    title: "For Individuals",
    desc: "Follow Reduce, Reuse, Recycle. Buy electronics based on need. Never hand devices to informal scrap dealers - use authorised recycling channels for safe, legal disposal.",
  },
];

const reveal = { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-60px" }, variants: fadeUp };

const collectionFeatures = [
  { icon: Truck, label: "GPS-Tracked Fleet", sub: "Sealed transport with manifest" },
  { icon: MapPin, label: "Pan-India Reach", sub: "Direct + partner logistics" },
  { icon: Clock, label: "Scheduled Pickups", sub: "At your convenience" },
  { icon: Phone, label: "Dedicated Support", sub: "Toll-free helpline" },
];

const hazardous = [
  { name: "Lead", symbol: "Pb", risk: "Nervous system disorders", source: "Solder, CRT monitors, batteries" },
  { name: "Mercury", symbol: "Hg", risk: "Neuro & groundwater contamination", source: "Flat-screen displays, switches" },
  { name: "Cadmium", symbol: "Cd", risk: "Carcinogenic on exposure", source: "Batteries, circuit boards, coatings" },
  { name: "PVC", symbol: "PVC", risk: "Releases chlorinated dioxins", source: "Wire & cable insulation" },
  { name: "BFR", symbol: "BFR", risk: "Endocrine disruptors", source: "Plastic casings, circuit boards" },
];

const destructionMethods = [
  { icon: Boxes, title: "Physical Shredding", desc: "Devices reduced to irrecoverable fragments through industrial-grade shredders" },
  { icon: Magnet, title: "Degaussing", desc: "Magnetic media rendered permanently unreadable via high-intensity electromagnetic field" },
  { icon: SlidersHorizontal, title: "NIST 800-88 Wiping", desc: "Multi-pass overwrite with verification - compliant with global data destruction standards" },
  { icon: Eye, title: "Witnessed Destruction", desc: "On-site or CCTV-monitored destruction room with restricted access for high-security needs" },
];

export default function EWastePage() {
  const lead = heroSlides[0];
  const capabilities = heroSlides;

  return (
    <>
      {/* ── BANNER ── */}
      <PageBanner
        eyebrow="Our Services"
        title="E-Waste Management"
        subtitle="Authorised recovery of metals and materials from end-of-life electronics."
        image={lead.image}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "E-Waste Management" }]}
      >
        <PillLink href="/contact" variant="green">
          Talk to Our Team <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── OVERVIEW ── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal}>
            <SectionHeading eyebrow="The Challenge" title="India's E-Waste Problem Needs a Formal Solution" align="left" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-secondary-600">
              <p>
                India generates over 1.7 million tonnes of electronic waste annually, yet less than a third reaches a formal recycling channel. The rest ends up in landfills, informal dismantling yards, or acid-leaching operations that poison groundwater and soil.
              </p>
              <p>
                Advait Green Recycling bridges that gap. As a GPCB-authorised recycler, we process end-of-life electronics through our mechanised facility at Mahesana, Gujarat - recovering valuable metals and materials while ensuring hazardous fractions never reach the environment.
              </p>
              <p>
                Our processing line includes manual de-manufacturing bays, a primary shredder, magnetic and eddy-current separators, and density-based sorting systems. Recoverable metals - copper, aluminium, steel, gold, silver and palladium - are extracted and returned to the secondary raw material market.
              </p>
            </div>
          </motion.div>

          <motion.div {...reveal} custom={1} className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <Image src="/images/E-West-Managment-2.webp" alt="E-waste recycling facility" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 sm:-right-4 lg:-right-6 bg-primary-800 text-white rounded-2xl p-5 shadow-xl flex items-center gap-4 max-w-[290px]">
              <span className="w-12 h-12 rounded-full bg-accent-500 flex items-center justify-center shrink-0">
                <ShieldCheck size={24} />
              </span>
              <div>
                <p className="font-heading font-bold leading-tight">GPCB Authorised Facility</p>
                <p className="text-sm text-white/75">Vamaj, Mahesana - Gujarat</p>
              </div>
            </div>
            <div className="hidden sm:block absolute -top-5 -left-5 w-28 h-28 rounded-2xl bg-accent-100 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* ── CAPABILITIES (former hero slides) ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Capabilities"
            title="How We Recover Value From E-Waste"
            className="mb-12"
          />
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((c, i) => (
              <motion.div
                key={c.image}
                {...reveal}
                custom={i % 2}
                className={`${
                  i === capabilities.length - 1 && capabilities.length % 2 === 1 ? "md:col-span-2 md:w-[calc(50%-12px)] md:mx-auto " : ""
                }group flex flex-col sm:flex-row bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="relative sm:w-[40%] shrink-0 aspect-[16/10] sm:aspect-auto sm:min-h-[220px] overflow-hidden">
                  <Image src={c.image} alt="" fill sizes="(min-width:768px) 20vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6 lg:p-7 border-t-4 sm:border-t-0 sm:border-l-4 border-accent-500">
                  <h3 className="font-heading text-xl font-bold text-primary-800 leading-snug mb-3">
                    {c.title} <span className="text-accent-600">{c.highlight}</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary-600">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UNDERSTANDING E-WASTE (E-Know) - Horizontal Journey ── */}
      <ProcessTimeline subtitle="E-Know" title="Understanding E-Waste" steps={journeySteps} />

      {/* ── WHAT WE HANDLE ── */}
      <HorizontalShowcase eyebrow="Accepted Categories" title="What We Handle" items={wasteItems} />

      {/* ── E-WASTE RECYCLING PROCESS ── */}
      <ProcessTimeline
        subtitle="How It Works"
        title="E-Waste Recycling Process"
        steps={processSteps}
        variant="light"
        footer={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mr-1 text-accent-700">Recovered Output</p>
            {["Aluminium", "Copper", "Plastic", "Iron", "Gold & Silver"].map((mat) => (
              <span
                key={mat}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-white border-2 border-accent-200 text-primary-800 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-accent-500" />
                {mat}
              </span>
            ))}
          </div>
        }
      />

      {/* ── PROCESS FLOW DIAGRAM ── */}
      <section className="py-16 lg:py-24 relative overflow-hidden bg-secondary-50">
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: "radial-gradient(circle, var(--color-secondary-200) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Detailed Flow" title="Process Flow Diagram" className="mb-14" />

          {/* ── DESKTOP FLOW ── */}
          <div className="hidden lg:block">
            {/* Row 1: Main processing line */}
            <div className="flex items-center justify-center gap-0 mb-3">
              {[
                { icon: Cpu, label: "E-Waste", sub: "Reception & Logging", delay: 0, type: "process" },
                { icon: Scale, label: "Weighing", sub: "& Inspection", delay: 0.1, type: "process" },
                { icon: Wrench, label: "Manual", sub: "Dismantling", delay: 0.2, type: "process" },
                { icon: SlidersHorizontal, label: "Primary", sub: "Shredder", delay: 0.3, type: "separation" },
                { icon: Magnet, label: "Magnetic", sub: "Separation", delay: 0.4, type: "separation" },
              ].map((node, i, arr) => (
                <div key={node.label} className="flex items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: node.delay, ease: [0.2, 0, 0, 1] }}
                    className="flow-node group relative flex flex-col items-center text-center"
                    style={{ width: "150px" }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2.5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg relative"
                      style={{
                        background: node.type === "separation"
                          ? "linear-gradient(135deg, var(--color-accent-700), var(--color-accent-500))"
                          : "linear-gradient(135deg, var(--color-primary-700), var(--color-primary-500))",
                        boxShadow: node.type === "separation"
                          ? "0 4px 20px rgba(57,217,0,0.2)"
                          : "0 4px 20px rgba(8,127,165,0.2)",
                      }}
                    >
                      <node.icon size={28} strokeWidth={1.6} className="text-white" />
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: "radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%)",
                        }}
                      />
                    </div>
                    <p className="text-[13px] font-semibold leading-tight" style={{ color: "var(--color-primary-950)" }}>{node.label}</p>
                    <p className="text-[11px] leading-tight" style={{ color: "var(--color-secondary-500)" }}>{node.sub}</p>
                  </motion.div>

                  {i < arr.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      whileInView={{ opacity: 1, scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: node.delay + 0.15 }}
                      className="flex items-center mx-1"
                      style={{ originX: 0 }}
                    >
                      <div className="w-8 h-0 flow-connector-light" />
                      <ArrowRight size={14} className="-ml-0.5 flow-arrow-pulse" style={{ color: "var(--color-accent-600)" }} />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {/* Turn connector - down from Magnetic Separation */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex justify-center mr-[-450px]"
            >
              <div className="flex flex-col items-center">
                <div className="w-0 h-6" style={{ borderLeft: "2px dashed var(--color-secondary-300)" }} />
                <ArrowDown size={14} className="-mt-0.5 flow-arrow-pulse" style={{ color: "var(--color-accent-600)" }} />
              </div>
            </motion.div>

            {/* Row 2: Second line (right to left) */}
            <div className="flex items-center justify-center gap-0 mt-1 mb-3">
              <div style={{ width: "150px" }} />
              <div className="mx-1" style={{ width: "46px" }} />
              {[
                { icon: Search, label: "Quality", sub: "Testing", delay: 0.8, type: "process" },
                { icon: FlaskConical, label: "Density", sub: "Sorting", delay: 0.7, type: "separation" },
                { icon: Zap, label: "Eddy Current", sub: "Separation", delay: 0.6, type: "separation" },
              ].map((node, i, arr) => (
                <div key={node.label} className="flex items-center">
                  {i > 0 && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      whileInView={{ opacity: 1, scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: node.delay + 0.1 }}
                      className="flex items-center mx-1 rotate-180"
                      style={{ originX: 1 }}
                    >
                      <div className="w-8 h-0 flow-connector-light" />
                      <ArrowRight size={14} className="-ml-0.5 flow-arrow-pulse" style={{ color: "var(--color-accent-600)" }} />
                    </motion.div>
                  )}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: node.delay, ease: [0.2, 0, 0, 1] }}
                    className="flow-node group relative flex flex-col items-center text-center"
                    style={{ width: "150px" }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2.5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg relative"
                      style={{
                        background: node.type === "separation"
                          ? "linear-gradient(135deg, var(--color-accent-700), var(--color-accent-500))"
                          : "linear-gradient(135deg, var(--color-primary-700), var(--color-primary-500))",
                        boxShadow: node.type === "separation"
                          ? "0 4px 20px rgba(57,217,0,0.2)"
                          : "0 4px 20px rgba(8,127,165,0.2)",
                      }}
                    >
                      <node.icon size={28} strokeWidth={1.6} className="text-white" />
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: "radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%)" }}
                      />
                    </div>
                    <p className="text-[13px] font-semibold leading-tight" style={{ color: "var(--color-primary-950)" }}>{node.label}</p>
                    <p className="text-[11px] leading-tight" style={{ color: "var(--color-secondary-500)" }}>{node.sub}</p>
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Output divider */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="flex justify-center mt-2 mb-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-0 h-8" style={{ borderLeft: "2px dashed var(--color-secondary-300)" }} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--color-secondary-400)" }}>Material Outputs</span>
                <div className="flex-1 h-0" style={{ borderTop: "1px solid var(--color-secondary-200)", minWidth: "200px" }} />
              </div>
            </motion.div>

            {/* Output material cards */}
            <div className="grid grid-cols-6 gap-4 mt-2">
              {[
                { icon: Magnet, label: "Fe Metals", sub: "Iron, Steel", color: "signal", delay: 1.0 },
                { icon: CircuitBoard, label: "Non-Fe Metals", sub: "Cu, Al, Ni, etc.", color: "signal", delay: 1.1 },
                { icon: FlaskConical, label: "Leachate", sub: "Collection & Treatment", color: "primary", delay: 1.2 },
                { icon: Container, label: "Storage Drums", sub: "Segregated Materials", color: "signal", delay: 1.3 },
                { icon: Flame, label: "TSDF Disposal", sub: "or Incineration", color: "red", delay: 1.4 },
                { icon: TrendingUp, label: "Secondary Raw Material", sub: "Back to Market", color: "accent", delay: 1.5 },
              ].map((out) => {
                const colors = {
                  signal: { bg: "var(--color-signal-50)", border: "var(--color-signal-300)", icon: "var(--color-signal-600)", text: "var(--color-signal-700)", sub: "var(--color-signal-600)" },
                  primary: { bg: "var(--color-primary-50)", border: "var(--color-primary-300)", icon: "var(--color-primary-600)", text: "var(--color-primary-700)", sub: "var(--color-primary-500)" },
                  red: { bg: "#FEF2F2", border: "#FCA5A5", icon: "#DC2626", text: "#B91C1C", sub: "#DC2626" },
                  accent: { bg: "var(--color-accent-50)", border: "var(--color-accent-400)", icon: "var(--color-accent-600)", text: "var(--color-accent-700)", sub: "var(--color-accent-600)" },
                };
                const c = colors[out.color];
                return (
                  <motion.div
                    key={out.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: out.delay }}
                    className="group bg-white rounded-xl p-4 text-center border transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    style={{ borderColor: c.border, borderStyle: out.color === "accent" ? "solid" : "dashed" }}
                  >
                    <div className="flex justify-center mb-2.5">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: c.bg }}
                      >
                        <out.icon size={20} strokeWidth={1.8} style={{ color: c.icon }} />
                      </div>
                    </div>
                    <p className="text-xs font-bold leading-tight" style={{ color: c.text }}>{out.label}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: c.sub, opacity: 0.7 }}>{out.sub}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-8 mt-10 pt-6" style={{ borderTop: "1px solid var(--color-secondary-200)" }}>
              {[
                { color: "linear-gradient(135deg, var(--color-primary-700), var(--color-primary-500))", label: "Processing Stage" },
                { color: "linear-gradient(135deg, var(--color-accent-700), var(--color-accent-500))", label: "Separation Stage" },
                { color: "var(--color-signal-300)", label: "Material Output", dashed: true },
                { color: "#FCA5A5", label: "Hazardous Disposal", dashed: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{
                      background: item.dashed ? "transparent" : item.color,
                      border: item.dashed ? `2px dashed ${item.color}` : "none",
                    }}
                  />
                  <span className="text-[11px]" style={{ color: "var(--color-secondary-500)" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── MOBILE/TABLET FLOW ── */}
          <div className="lg:hidden space-y-0">
            {[
              { icon: Cpu, label: "E-Waste Reception & Logging", type: "process" },
              { icon: Scale, label: "Weighing & Inspection", type: "process" },
              { icon: Wrench, label: "Manual Dismantling", type: "process" },
              { icon: SlidersHorizontal, label: "Primary Shredder", type: "separation" },
              { icon: Magnet, label: "Magnetic Separation", type: "separation" },
              { icon: Zap, label: "Eddy Current Separation", type: "separation" },
              { icon: FlaskConical, label: "Density Sorting", type: "separation" },
              { icon: Search, label: "Quality Testing", type: "process" },
            ].map((item, i, arr) => (
              <div key={item.label}>
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-3 py-3 px-4 rounded-xl bg-white border"
                  style={{
                    borderColor: item.type === "separation" ? "var(--color-accent-200)" : "var(--color-primary-200)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: item.type === "separation"
                        ? "linear-gradient(135deg, var(--color-accent-700), var(--color-accent-500))"
                        : "linear-gradient(135deg, var(--color-primary-700), var(--color-primary-500))",
                    }}
                  >
                    <item.icon size={20} strokeWidth={1.6} className="text-white" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold" style={{ color: "var(--color-accent-600)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: "var(--color-primary-950)" }}>{item.label}</span>
                  </div>
                </motion.div>
                {i < arr.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown size={14} style={{ color: "var(--color-accent-400)" }} className="opacity-50" />
                  </div>
                )}
              </div>
            ))}

            <div className="pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] mb-3 text-center" style={{ color: "var(--color-secondary-400)" }}>Material Outputs</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Magnet, label: "Fe Metals", sub: "Iron, Steel", color: "signal" },
                  { icon: CircuitBoard, label: "Non-Fe Metals", sub: "Cu, Al, Ni", color: "signal" },
                  { icon: FlaskConical, label: "Leachate", sub: "Collection", color: "primary" },
                  { icon: Container, label: "Storage Drums", sub: "Segregated", color: "signal" },
                  { icon: Flame, label: "TSDF Disposal", sub: "Incineration", color: "red" },
                  { icon: TrendingUp, label: "Raw Material", sub: "to Market", color: "accent" },
                ].map((out) => {
                  const c = {
                    signal: { bg: "var(--color-signal-50)", border: "var(--color-signal-300)", icon: "var(--color-signal-600)", text: "var(--color-signal-700)" },
                    primary: { bg: "var(--color-primary-50)", border: "var(--color-primary-300)", icon: "var(--color-primary-600)", text: "var(--color-primary-700)" },
                    red: { bg: "#FEF2F2", border: "#FCA5A5", icon: "#DC2626", text: "#B91C1C" },
                    accent: { bg: "var(--color-accent-50)", border: "var(--color-accent-400)", icon: "var(--color-accent-600)", text: "var(--color-accent-700)" },
                  }[out.color];
                  return (
                    <motion.div
                      key={out.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2.5 p-3 rounded-lg bg-white border"
                      style={{ borderColor: c.border, borderStyle: "dashed" }}
                    >
                      <out.icon size={16} style={{ color: c.icon }} className="shrink-0" />
                      <div>
                        <p className="text-xs font-bold leading-tight" style={{ color: c.text }}>{out.label}</p>
                        <p className="text-[10px]" style={{ color: c.icon, opacity: 0.7 }}>{out.sub}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes arrowPulse {
            0%, 100% { opacity: 0.5; transform: translateX(0); }
            50% { opacity: 1; transform: translateX(3px); }
          }
          .flow-arrow-pulse {
            animation: arrowPulse 1.8s ease-in-out infinite;
          }
          .flow-connector-light {
            height: 2px;
            background-image: repeating-linear-gradient(
              90deg,
              transparent,
              transparent 4px,
              var(--color-secondary-300) 4px,
              var(--color-secondary-300) 8px
            );
            animation: connectorFlowLight 1.5s linear infinite;
          }
          @keyframes connectorFlowLight {
            0% { background-position: 0 0; }
            100% { background-position: 16px 0; }
          }
          .flow-node:hover ~ .flow-arrow-pulse {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .flow-arrow-pulse { animation: none; opacity: 1; }
            .flow-connector-light { animation: none; }
          }
        `}</style>
      </section>


      {/* ── COLLECTION & LOGISTICS ── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...reveal}>
            <SectionHeading eyebrow="Pickup & Transport" title="E-Waste Collection & Logistics" align="left" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-secondary-600">
              <p>
                E-waste is collected from your premises in sealed, GPS-tracked vehicles under a valid transport manifest. Weighment is recorded at pickup and verified again at our facility gate - ensuring full accountability from the moment material leaves your hands.
              </p>
              <p>
                We operate our own fleet of collection vehicles and maintain partnerships with authorised logistics providers to cover locations across Gujarat and beyond. Whether you&apos;re a corporate office disposing of 500 laptops or a household clearing out old electronics, we handle the logistics end to end.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {collectionFeatures.map((item, i) => (
                <motion.div
                  key={item.label}
                  {...reveal}
                  custom={i}
                  className="group flex items-start gap-3 p-4 rounded-2xl bg-white shadow-card hover:shadow-lg transition-shadow"
                >
                  <span className="w-11 h-11 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center shrink-0 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-primary-800">{item.label}</p>
                    <p className="text-xs text-secondary-600 mt-0.5">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal} custom={1} className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <Image src="/images/E-Waste-Collection-Logistics.webp" alt="E-waste collection and transport" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 bg-white rounded-2xl px-6 py-4 shadow-xl flex items-center gap-3 max-w-[320px]">
              <Truck size={28} className="text-accent-600 shrink-0" />
              <div>
                <p className="font-heading font-bold text-primary-800 leading-tight">Secure Collection</p>
                <p className="text-xs text-secondary-500">Sealed, manifest-based transport across India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HAZARDOUS SUBSTANCES ── */}
      <section className="py-16 lg:py-24 bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Safety First"
            title="Treatment of Hazardous Substances"
            intro="Electronic waste contains substances that are toxic to humans and the environment. We carefully separate and dispose of every hazardous fraction per CPCB guidelines - never dumped in landfills."
            className="mb-12"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {hazardous.map((item, i) => (
              <motion.div
                key={item.name}
                {...reveal}
                custom={i}
                className="group relative rounded-2xl p-6 bg-white shadow-card hover:shadow-xl border-t-4 border-accent-500 overflow-hidden transition-shadow flex flex-col"
              >
                <span className="absolute -right-2 -top-3 font-heading font-bold text-[72px] leading-none select-none pointer-events-none text-secondary-100">
                  {item.symbol}
                </span>
                <div className="relative flex-1">
                  <span className="w-12 h-12 rounded-full flex items-center justify-center mb-4 font-heading text-sm font-bold bg-primary-50 text-primary-700 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                    {item.symbol}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-primary-800 mb-1.5">{item.name}</h3>
                  <p className="text-sm font-medium text-secondary-800 mb-2">{item.risk}</p>
                  <p className="text-xs leading-relaxed text-secondary-600">Found in: {item.source}</p>
                </div>
                <div className="relative mt-4 pt-3 flex items-center gap-1.5 text-xs font-semibold border-t border-secondary-100 text-accent-700">
                  <ShieldCheck size={14} />
                  Safely separated & disposed
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm mt-8 text-secondary-600">
            All hazardous fractions are channelled to CPCB-authorised downstream processors with full documentation
          </p>
        </div>
      </section>

      {/* ── DATA SECURITY & DESTRUCTION ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div {...reveal}>
            <SectionHeading
              eyebrow="Confidentiality"
              title={
                <>
                  Data Security & <span className="text-accent-600">Destruction</span>
                </>
              }
              align="left"
            />
            <p className="mt-5 mb-4 text-[15px] leading-relaxed text-secondary-600">
              When electronic equipment is retired, the data it carries doesn&apos;t disappear with a factory reset. Hard drives, SSDs, tapes and mobile devices retain recoverable information that can expose organisations to data breaches, regulatory penalties and reputational damage.
            </p>
            <p className="mb-8 text-[15px] leading-relaxed text-secondary-600">
              Advait Green takes complete responsibility for destroying all embedded data. Every device is logged by serial number, and you receive a Certificate of Data Destruction listing each unit processed.
            </p>
            <PillLink href="/contact" variant="navy">
              Talk to Us About Data Destruction <ArrowRight size={16} />
            </PillLink>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {destructionMethods.map((method, i) => (
              <motion.div
                key={method.title}
                {...reveal}
                custom={i}
                className="group rounded-2xl p-6 bg-white shadow-card hover:shadow-xl transition-shadow"
              >
                <span className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-primary-50 text-primary-600 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  <method.icon size={22} />
                </span>
                <h3 className="font-heading text-base font-bold text-primary-800 mb-1.5">{method.title}</h3>
                <p className="text-sm leading-relaxed text-secondary-600">{method.desc}</p>
              </motion.div>
            ))}

            <div className="sm:col-span-2 flex items-center gap-4 rounded-2xl px-6 py-5 bg-primary-800 text-white shadow-lg">
              <span className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-accent-500">
                <ShieldCheck size={22} />
              </span>
              <div>
                <p className="font-heading font-bold">Compliant with IT Act, RBI, SEBI & HIPAA</p>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                  Serial-level tracking · Certificate of Data Destruction · Chain-of-custody documentation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY ADVAIT GREEN ── */}
      <WhyAdvaitGreen
        title="Why Advait Green for"
        highlight="E-Waste Recycling"
        desc="CPCB and GPCB authorised processing at our own facility — with asset-level reporting and certificates issued for every consignment."
        stats={statCards}
      />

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
            {["Free doorstep pickup", "Certificate of Recycling", "Certified data destruction"].map((t) => (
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
