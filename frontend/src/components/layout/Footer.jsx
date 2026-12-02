"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ChevronRight, Truck } from "lucide-react";
import { companyInfo, footerLinks } from "@/data/navigation";
import { SocialLinks } from "@/components/ui/SocialIcons";

function FooterHeading({ children }) {
  return (
    <h4 className="font-heading text-lg font-bold text-white mb-5 pb-3 relative">
      {children}
      <span className="absolute left-0 bottom-0 h-[3px] w-10 rounded-full bg-accent-500" />
    </h4>
  );
}

function FooterLinkList({ links }) {
  return (
    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-accent-300 transition-colors"
          >
            <ChevronRight size={14} className="text-accent-500 transition-transform group-hover:translate-x-0.5" />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const tel = companyInfo.tollFree.replace(/\s/g, "");

  return (
    <footer className="bg-primary-950 text-white">
      {/* Pickup strip */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-accent-700">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-heading text-xl sm:text-2xl font-bold">Have e-waste or plastic waste to dispose?</p>
            <p className="text-white/80 text-sm mt-1">Free doorstep pickup with certified, documented recycling.</p>
          </div>
          <Link
            href="/schedule-pickup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-primary-800 text-sm font-bold uppercase tracking-wide hover:bg-accent-50 transition-colors shadow-md"
          >
            <Truck size={16} className="text-accent-600" /> Schedule a Free Pickup
          </Link>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.2fr_1.3fr] gap-10 lg:gap-12 py-14 lg:py-16">
          {/* About */}
          <div>
            <Link href="/" className="inline-block bg-white rounded-lg px-3 py-2 mb-5">
              <Image
                src="/images/ADVAIT_Logo.webp"
                alt="Advait Green Recycling"
                width={320}
                height={180}
                className="h-[64px] w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-[320px]">
              An authorised recycler committed to responsible resource recovery from electronic, plastic, biomedical
              and solid waste, with full compliance documentation.
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-accent-400">
              Collect <span className="text-white/40">|</span> Segregate <span className="text-white/40">|</span> Recover{" "}
              <span className="text-white/40">|</span> Recycle
            </p>
            <div className="mt-6">
              <SocialLinks links={companyInfo.social} variant="dark" size={36} />
            </div>
          </div>

          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <FooterLinkList links={footerLinks.quickLinks} />
          </div>

          <div>
            <FooterHeading>Our Services</FooterHeading>
            <FooterLinkList links={footerLinks.services} />
          </div>

          <div>
            <FooterHeading>Reach Us</FooterHeading>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="w-9 h-9 shrink-0 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin size={16} className="text-accent-400" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-0.5">Registered Office & Plant</p>
                  <p className="text-white/75 leading-relaxed">{companyInfo.address.corporate}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-9 h-9 shrink-0 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone size={16} className="text-accent-400" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-0.5">Call Us</p>
                  <a href={`tel:${tel}`} className="text-white/85 hover:text-accent-300">{companyInfo.tollFree}</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-9 h-9 shrink-0 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail size={16} className="text-accent-400" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-0.5">Email Us</p>
                  <a href={`mailto:${companyInfo.email}`} className="text-white/85 hover:text-accent-300">{companyInfo.email}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-black/25 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} {companyInfo.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-accent-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent-300 transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-accent-300 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
