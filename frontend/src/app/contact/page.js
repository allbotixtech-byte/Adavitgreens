"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Loader2,
  Truck,
  Building2,
  Factory,
} from "lucide-react";
import { companyInfo } from "@/data/navigation";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import PillLink, { pillClasses } from "@/components/ui/PillLink";
import { SocialIcon } from "@/components/ui/SocialIcons";

const enquiryOptions = [
  "E-Waste Recycling",
  "Plastic Waste Management",
  "EPR Compliance",
  "Data Destruction",
  "Battery / Solar Recycling",
  "Reverse Logistics",
  "Facility Visit",
  "Careers",
  "Other",
];

const quantityOptions = [
  "Under 100 kg",
  "100 kg – 1 MT",
  "1 – 10 MT",
  "Above 10 MT",
  "Not sure",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.2, 0, 0, 1] },
  }),
};

const reveal = { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-40px" }, variants: fadeUp };

const tel = (n) => `tel:${n.replace(/\s/g, "")}`;
const mapsUrl = (addr) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`;

const inputCls =
  "w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors bg-secondary-50 border border-secondary-200 text-secondary-900 focus:bg-white";
/* globals.css sets unlayered input rules that outrank Tailwind utilities, so the
   look that differs from the global default (radius, fill) is applied inline. */
const fieldStyle = { borderRadius: "12px", backgroundColor: "var(--color-secondary-50)", fontSize: "0.875rem" };
const labelCls = "block text-xs font-semibold uppercase tracking-wider mb-1.5 text-primary-800";

/** Round navy icon chip that turns green when its parent `.group` is hovered. */
function IconChip({ children, size = "w-14 h-14" }) {
  return (
    <span
      className={`${size} rounded-full bg-primary-700 text-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-accent-600`}
    >
      {children}
    </span>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    city: "",
    service: "",
    quantity: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: Phone,
      title: "Call Us",
      lines: [
        { label: "Toll Free", value: companyInfo.tollFree, href: tel(companyInfo.tollFree) },
        { label: "E-Waste", value: companyInfo.phoneEWaste, href: tel(companyInfo.phoneEWaste) },
        { label: "Plastic", value: companyInfo.phonePlastic, href: tel(companyInfo.phonePlastic) },
      ],
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: [
        { label: "General", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
        { label: "Sales & Quotes", value: "sales@advaitgreen.com", href: "mailto:sales@advaitgreen.com" },
        { label: "EPR", value: "epr@advaitgreen.com", href: "mailto:epr@advaitgreen.com" },
      ],
    },
    {
      icon: "whatsapp",
      title: "WhatsApp",
      lines: [{ label: "Chat", value: companyInfo.phoneEWaste, href: companyInfo.whatsapp, external: true }],
      note: "Send a photo of your waste for a quick indicative quote.",
    },
    {
      icon: Clock,
      title: "Working Hours",
      lines: [
        { label: "Mon – Sat", value: "9:00 AM – 6:30 PM" },
        { label: "Sunday", value: "Closed" },
      ],
      note: "Bulk collection scheduling available outside these hours on request.",
    },
  ];

  const offices = [
    {
      icon: Building2,
      title: "Corporate Office",
      address: companyInfo.address.corporate,
    },
    {
      icon: Factory,
      title: "Recycling Facility",
      address: companyInfo.address.facility,
      note: "Facility visits by prior appointment only.",
    },
  ];

  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Let's Talk About Your Waste"
        subtitle="Tell us what you have and we'll come back within one working day."
        image="/images/contact-us.webp"
        breadcrumbs={[{ label: "Contact Us" }]}
      >
        <PillLink href="#enquiry-form" variant="green">
          Send an Enquiry <ArrowRight size={16} />
        </PillLink>
        <PillLink href="/schedule-pickup" variant="ghost">
          <Truck size={16} /> Schedule a Free Pickup
        </PillLink>
      </PageBanner>

      {/* ── CONTACT INFO CARDS ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Reach Us"
            title="We're Here to Help"
            intro="Call, email or message us. Our team responds to every enquiry within one working day."
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactCards.map((card, i) => (
              <motion.div
                key={card.title}
                {...reveal}
                custom={i}
                className="group bg-white rounded-2xl p-6 lg:p-7 shadow-card border border-secondary-100 border-t-4 border-t-accent-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <IconChip>
                  {card.icon === "whatsapp" ? <SocialIcon name="whatsapp" size={24} /> : <card.icon size={22} />}
                </IconChip>
                <h3 className="font-heading text-lg font-bold text-primary-800 mt-5 mb-3">{card.title}</h3>
                <ul className="space-y-2.5 text-sm">
                  {card.lines.map((l) => (
                    <li key={l.label}>
                      <span className="block text-xs text-secondary-500">{l.label}</span>
                      {l.href ? (
                        <a
                          href={l.href}
                          target={l.external ? "_blank" : undefined}
                          rel={l.external ? "noopener noreferrer" : undefined}
                          className="font-semibold text-primary-800 hover:text-accent-700 transition-colors break-all"
                        >
                          {l.value}
                        </a>
                      ) : (
                        <span className="font-semibold text-primary-800">{l.value}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {card.note && <p className="text-xs mt-4 leading-relaxed text-secondary-500">{card.note}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENQUIRY FORM + OFFICES ── */}
      <section id="enquiry-form" className="py-16 lg:py-24 scroll-mt-[140px] bg-secondary-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 lg:gap-10">
            {/* Form */}
            <motion.div {...reveal} className="bg-white rounded-2xl shadow-card p-6 sm:p-8 lg:p-10 border-t-4 border-accent-500">
              <SectionHeading
                eyebrow="Enquiry Form"
                title="Send Us an Enquiry"
                intro="We respond to every enquiry within one working day."
                align="left"
                className="mb-8"
              />

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 bg-accent-50">
                    <CheckCircle size={32} className="text-accent-600" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-2 text-primary-800">Thank You!</h3>
                  <p className="text-sm text-secondary-600">Your enquiry has been submitted. We&apos;ll get back to you within one working day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelCls}>Full Name *</label>
                      <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" className={inputCls} style={fieldStyle} />
                    </div>
                    <div>
                      <label className={labelCls}>Email Address *</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputCls} style={fieldStyle} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelCls}>Mobile Number *</label>
                      <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" className={inputCls} style={fieldStyle} />
                    </div>
                    <div>
                      <label className={labelCls}>Organisation Name</label>
                      <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Company name" className={inputCls} style={fieldStyle} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className={labelCls}>City / Location *</label>
                      <input type="text" name="city" required value={form.city} onChange={handleChange} placeholder="Your city" className={inputCls} style={fieldStyle} />
                    </div>
                    <div>
                      <label className={labelCls}>Enquiring About *</label>
                      <select
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputCls} appearance-none cursor-pointer`}
                        style={{ ...fieldStyle, color: form.service ? undefined : "var(--color-secondary-400)" }}
                      >
                        <option value="" disabled>Select a service</option>
                        {enquiryOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Approximate Quantity</label>
                    <select
                      name="quantity"
                      value={form.quantity}
                      onChange={handleChange}
                      className={`${inputCls} appearance-none cursor-pointer`}
                      style={{ ...fieldStyle, color: form.quantity ? undefined : "var(--color-secondary-400)" }}
                    >
                      <option value="" disabled>Select quantity range</option>
                      {quantityOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelCls}>Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your waste stream, volume, or any specific requirements..."
                      className={`${inputCls} resize-none`}
                      style={fieldStyle}
                    />
                  </div>

                  {error && <p className="text-sm font-medium text-red-600">{error}</p>}

                  <button type="submit" disabled={submitting} className={pillClasses("green", "w-full sm:w-auto px-8 py-3.5 cursor-pointer")}>
                    {submitting ? (
                      <><Loader2 size={16} className="animate-spin" /> Submitting...</>
                    ) : (
                      <><Send size={15} /> Submit Enquiry</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Sidebar - Offices */}
            <div className="space-y-5 lg:sticky lg:top-[150px] lg:self-start">
              {offices.map((o, i) => (
                <motion.div key={o.title} {...reveal} custom={i} className="group bg-white rounded-2xl shadow-card p-6 sm:p-7">
                  <div className="flex items-center gap-4 mb-4">
                    <IconChip size="w-12 h-12">
                      <o.icon size={20} />
                    </IconChip>
                    <h3 className="font-heading text-lg font-bold text-primary-800">{o.title}</h3>
                  </div>
                  <p className="flex items-start gap-2 text-sm leading-relaxed text-secondary-600">
                    <MapPin size={16} className="text-accent-600 shrink-0 mt-0.5" />
                    {o.address}
                  </p>
                  {o.note && <p className="text-xs mt-2 text-secondary-500">{o.note}</p>}
                  <a
                    href={mapsUrl(o.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-accent-700 hover:text-accent-800"
                  >
                    Get Directions <ArrowRight size={14} />
                  </a>
                </motion.div>
              ))}

              {/* Quick CTA */}
              <div className="relative overflow-hidden rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-primary-800 to-primary-600 text-white shadow-card">
                <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full border-[24px] border-accent-500/20" />
                <Truck size={28} className="text-accent-400 mb-3" />
                <h4 className="font-heading text-lg font-bold mb-1">Need a Free Waste Assessment?</h4>
                <p className="text-sm mb-5 leading-relaxed text-white/75">No charge for assessment or collection scheduling.</p>
                <PillLink href="/schedule-pickup" variant="green" className="relative">
                  Schedule Pickup <ArrowRight size={14} />
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <SectionHeading eyebrow="Find Us" title="Our Location" align="left" />
            <PillLink href={companyInfo.mapUrl} external variant="outline" className="self-start md:self-auto">
              <MapPin size={16} /> Locate Us
            </PillLink>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card border border-secondary-100">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(companyInfo.address.corporate)}&output=embed`}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Advait Green Recycling Location"
              className="w-full h-[300px] sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
