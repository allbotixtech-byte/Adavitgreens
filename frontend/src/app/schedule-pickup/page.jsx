"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Truck, CalendarDays, MapPin, Package, Phone, Mail, CheckCircle2,
  ClipboardCheck, ShieldCheck, ArrowRight, ChevronRight, Loader2,
  AlertCircle, Clock, Building2, Cpu, Recycle, Zap, Boxes, FileCheck,
  Headset, Scale,
} from "lucide-react";
import { companyInfo } from "@/data/navigation";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink, { pillClasses } from "@/components/ui/PillLink";

/* ── DATA ── */

const materialTypes = [
  "E-Waste (IT & electronics)",
  "Plastic Waste",
  "Battery / Solar Modules",
  "Bio Medical Waste",
  "Solid / Mixed Waste",
  "Mixed consignment",
  "Not sure — please advise",
];

const timeSlots = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 4 PM)",
  "Evening (4 PM – 7 PM)",
  "Any time on the day",
];

const steps = [
  { icon: ClipboardCheck, title: "You Submit", desc: "Tell us what you have, roughly how much, and where it is sitting." },
  { icon: Headset, title: "We Confirm", desc: "Our team calls back within one working day with a slot and an indicative valuation." },
  { icon: Truck, title: "We Collect", desc: "Sealed, GPS-tracked transport arrives on the agreed date. You sign the handover manifest." },
  { icon: FileCheck, title: "You Get Documents", desc: "Certificate of Recycling and, where applicable, Certificate of Data Destruction." },
];

const accepted = [
  { icon: Cpu, label: "IT & Electronics" },
  { icon: Recycle, label: "Plastic Waste" },
  { icon: Zap, label: "Batteries & Solar" },
  { icon: Boxes, label: "Industrial Scrap" },
];

const assurances = [
  { icon: ShieldCheck, text: "CPCB & GPCB authorised processing" },
  { icon: FileCheck, text: "Certificate issued for every consignment" },
  { icon: Scale, text: "Transparent, recovery-based valuation" },
  { icon: Truck, text: "No minimum quantity for pickup" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.2, 0, 0, 1] },
  }),
};

/* Inline styles: globals.css sets unlayered input rules that outrank Tailwind
   utilities, so field styling has to be applied inline to take effect. */
const fieldStyle = {
  width: "100%",
  fontSize: "0.875rem",
  padding: "0.75rem 1rem",
  borderRadius: "12px",
  backgroundColor: "var(--color-secondary-50)",
  border: "1px solid #E4EBE6",
  color: "var(--color-secondary-900)",
  outline: "none",
  transition: "border-color 140ms ease, box-shadow 140ms ease",
};

function Field({ label, required, children, className = "" }) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-primary-800">
        {label} {required && <span style={{ color: "var(--color-accent-600)" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function SectionLabel({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-secondary-100">
      <span className="w-10 h-10 rounded-full bg-primary-700 text-white flex items-center justify-center shrink-0">
        <Icon size={18} strokeWidth={1.9} />
      </span>
      <h3 className="font-heading text-base sm:text-lg font-bold text-primary-800">{children}</h3>
    </div>
  );
}

/* ── PAGE ── */

export default function SchedulePickupPage() {
  const [form, setForm] = useState({
    name: "", organization: "", email: "", phone: "",
    address: "", city: "", pincode: "",
    preferredDate: "", preferredTime: "",
    materialType: "", quantity: "", remarks: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const focusOn = (e) => {
    e.target.style.borderColor = "var(--color-accent-500)";
    e.target.style.boxShadow = "0 0 0 3px rgba(57,217,0,0.13)";
  };
  const focusOff = (e) => {
    e.target.style.borderColor = "#E4EBE6";
    e.target.style.boxShadow = "none";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/schedule-pickup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Something went wrong. Please try again, or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  // Pickups can't be booked for a past date.
  const todayISO = new Date().toISOString().split("T")[0];

  return (
    <>
      <PageBanner
        eyebrow="Free Collection · Pan-India"
        title={<>Schedule a Free Pickup. <span className="text-accent-400">We&apos;ll Do the Rest.</span></>}
        subtitle="Tell us what you have and where it is; we confirm a slot within one working day."
        image="/images/E-West-Managment-4.webp"
        breadcrumbs={[{ label: "Schedule a Pickup" }]}
      >
        <PillLink href="#pickup-form" variant="green">
          Request a Pickup <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/contact" variant="ghost">
          <Phone size={16} /> Contact Us
        </PillLink>
      </PageBanner>

      {/* ── FORM + SIDEBAR ── */}
      <section id="pickup-form" className="py-14 sm:py-16 lg:py-20 bg-secondary-50 scroll-mt-[140px]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[1.55fr_1fr] gap-6 lg:gap-8 items-start">

            {/* ── FORM ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="rounded-2xl bg-white shadow-card border-t-4 border-accent-500 p-5 sm:p-8 lg:p-10"
            >
              {submitted ? (
                <div className="text-center py-10 sm:py-16">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ backgroundColor: "var(--color-accent-50)", border: "1px solid var(--color-accent-200)" }}
                  >
                    <CheckCircle2 size={30} strokeWidth={1.7} style={{ color: "var(--color-accent-600)" }} />
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold mb-3 text-primary-800">
                    Pickup Request Received
                  </h2>
                  <p className="text-sm leading-relaxed max-w-[46ch] mx-auto mb-7" style={{ color: "var(--color-secondary-600)" }}>
                    Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}. Our collection team will call you within one working day to confirm the slot and share an indicative valuation.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <PillLink href="/" variant="green">
                      Back to Home <ArrowRight size={15} />
                    </PillLink>
                    <PillLink href="/services" variant="outline">
                      Explore Services
                    </PillLink>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <SectionHeading eyebrow="Pickup Request" title="Tell Us What to Collect" align="left" />

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg px-4 py-3 text-sm"
                      style={{ backgroundColor: "#FEF2F2", border: "1px solid #FECACA", color: "#B91C1C" }}
                    >
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Your details */}
                  <div>
                    <SectionLabel icon={Building2}>Your Details</SectionLabel>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Full Name" required>
                        <input type="text" name="name" required value={form.name} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="Your name" style={fieldStyle} />
                      </Field>
                      <Field label="Organisation">
                        <input type="text" name="organization" value={form.organization} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="Company / institution" style={fieldStyle} />
                      </Field>
                      <Field label="Email Address" required>
                        <input type="email" name="email" required value={form.email} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="you@company.com" style={fieldStyle} />
                      </Field>
                      <Field label="Mobile Number" required>
                        <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="+91 XXXXX XXXXX" style={fieldStyle} />
                      </Field>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <SectionLabel icon={MapPin}>Pickup Location</SectionLabel>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Address" className="sm:col-span-2">
                        <input type="text" name="address" value={form.address} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="Building, street, area" style={fieldStyle} />
                      </Field>
                      <Field label="City">
                        <input type="text" name="city" value={form.city} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="City" style={fieldStyle} />
                      </Field>
                      <Field label="PIN Code">
                        <input type="text" name="pincode" inputMode="numeric" pattern="[0-9]{6}" maxLength={6}
                          value={form.pincode} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="6-digit PIN" style={fieldStyle} />
                      </Field>
                    </div>
                  </div>

                  {/* Schedule */}
                  <div>
                    <SectionLabel icon={CalendarDays}>Preferred Schedule</SectionLabel>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Preferred Date">
                        <input type="date" name="preferredDate" min={todayISO} value={form.preferredDate}
                          onChange={handleChange} onFocus={focusOn} onBlur={focusOff} style={fieldStyle} />
                      </Field>
                      <Field label="Preferred Time">
                        <select name="preferredTime" value={form.preferredTime} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} style={fieldStyle}>
                          <option value="">Select a slot</option>
                          {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </Field>
                    </div>
                  </div>

                  {/* Material */}
                  <div>
                    <SectionLabel icon={Package}>What Are We Collecting?</SectionLabel>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Material Type">
                        <select name="materialType" value={form.materialType} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} style={fieldStyle}>
                          <option value="">Select material</option>
                          {materialTypes.map((m) => <option key={m} value={m}>{m}</option>)}
                        </select>
                      </Field>
                      <Field label="Approximate Quantity">
                        <input type="text" name="quantity" value={form.quantity} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff} placeholder="e.g. 40 desktops, ~500 kg" style={fieldStyle} />
                      </Field>
                      <Field label="Anything Else We Should Know?" className="sm:col-span-2">
                        <textarea name="remarks" rows={4} value={form.remarks} onChange={handleChange}
                          onFocus={focusOn} onBlur={focusOff}
                          placeholder="Access restrictions, lift availability, data-bearing devices, preferred contact time…"
                          style={{ ...fieldStyle, resize: "vertical" }} />
                      </Field>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className={pillClasses("green", "px-8 py-3.5 cursor-pointer shadow-md")}
                    >
                      {submitting ? (<><Loader2 size={16} className="animate-spin" /> Submitting…</>)
                                  : (<>Request Pickup <ArrowRight size={16} /></>)}
                    </button>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--color-secondary-500)" }}>
                      No obligation. We confirm the slot before any vehicle is dispatched.
                    </p>
                  </div>
                </form>
              )}
            </motion.div>

            {/* ── SIDEBAR ── */}
            <motion.aside
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="space-y-5 lg:sticky lg:top-[150px]"
            >
              {/* What happens next */}
              <div className="relative overflow-hidden rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-primary-900 to-primary-700 text-white shadow-card">
                <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full border-[26px] border-accent-500/15" />
                <p className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-300 mb-2">
                  <span className="h-[2px] w-6 rounded-full bg-accent-500" /> How It Works
                </p>
                <h3 className="relative font-heading text-xl font-bold mb-6">What Happens Next</h3>
                <ol className="relative space-y-1">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <div className="flex flex-col items-center shrink-0">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-accent-500 text-white">
                          <s.icon size={18} />
                        </div>
                        {i < steps.length - 1 && <div className="w-[2px] flex-1 my-1 bg-white/15 min-h-[18px]" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-bold mb-0.5">
                          <span className="text-accent-300 mr-1.5">0{i + 1}</span>
                          {s.title}
                        </p>
                        <p className="text-xs leading-relaxed text-white/70">{s.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Accepted materials */}
              <div className="rounded-2xl bg-white shadow-card p-6">
                <h3 className="font-heading text-lg font-bold mb-4 text-primary-800">
                  What We Collect
                </h3>
                <div className="flex flex-wrap gap-2">
                  {accepted.map((a) => (
                    <span
                      key={a.label}
                      className="inline-flex items-center gap-2 rounded-full bg-accent-50 border border-accent-200 px-3 py-1.5 text-xs font-semibold text-primary-800"
                    >
                      <a.icon size={14} strokeWidth={1.9} className="text-accent-700" />
                      {a.label}
                    </span>
                  ))}
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold mt-4 text-accent-700 hover:text-accent-800 transition-colors"
                >
                  See all services <ChevronRight size={13} />
                </Link>
              </div>

              {/* Talk to a person */}
              <div className="group rounded-2xl bg-white shadow-card border-t-4 border-accent-500 p-6">
                <span className="w-12 h-12 rounded-full bg-primary-700 text-white flex items-center justify-center mb-4 transition-colors group-hover:bg-accent-600">
                  <Headset size={22} strokeWidth={1.8} />
                </span>
                <h3 className="font-heading text-lg font-bold text-primary-800 mb-1.5">Prefer to Talk?</h3>
                <p className="text-sm leading-relaxed mb-4 text-secondary-600">
                  Large consignment, plant closure or a decommission with a deadline? Call us and we will scope it.
                </p>
                <a
                  href={`tel:${companyInfo.tollFree.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 text-sm font-semibold text-primary-800 hover:text-accent-700 mb-2.5"
                >
                  <Phone size={15} className="text-accent-600" />
                  {companyInfo.tollFree}
                </a>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-2.5 text-sm break-all text-secondary-600 hover:text-accent-700"
                >
                  <Mail size={15} className="text-accent-600" />
                  {companyInfo.email}
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ── ASSURANCES ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading eyebrow="Why Book With Us" title="Every Pickup, Fully Accountable" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {assurances.map((a, i) => (
              <motion.div
                key={a.text}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group text-center rounded-2xl bg-white shadow-card border border-secondary-100 border-t-4 border-t-accent-500 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <span className="mx-auto w-14 h-14 rounded-full bg-accent-50 text-accent-700 flex items-center justify-center mb-4 transition-colors group-hover:bg-accent-600 group-hover:text-white">
                  <a.icon size={24} strokeWidth={1.8} />
                </span>
                <p className="font-heading text-[15px] font-bold leading-snug text-primary-800">{a.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-900 via-primary-800 to-primary-600 px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full border-[36px] border-accent-500/15" />
            <div className="relative max-w-[640px]">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                Not Sure Which Category Your Waste Falls Under?
              </h2>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                Describe it in the form above, or talk to our team. We will tell you what the law requires of you and how we would handle it.
              </p>
            </div>
            <PillLink href="/contact" variant="white" className="relative self-start lg:self-auto shrink-0">
              Contact Our Team <ArrowRight size={15} />
            </PillLink>
          </div>
        </div>
      </section>
    </>
  );
}
