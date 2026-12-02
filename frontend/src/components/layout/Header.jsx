"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Phone, Mail, MapPin, ChevronDown, Menu, X, Truck } from "lucide-react";
import { navLinks, companyInfo } from "@/data/navigation";
import { hasFullHero } from "@/lib/layout";
import { SocialLinks } from "@/components/ui/SocialIcons";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const dropdownTimeout = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  }

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleDropdownEnter = (label) => {
    clearTimeout(dropdownTimeout.current);
    setActiveDropdown(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  // Inner pages with full-bleed heroes keep a transparent header until scroll.
  const isTransparent = hasFullHero(pathname) && !scrolled && !mobileOpen;

  const linkColor = (href) =>
    isActive(href)
      ? isTransparent
        ? "text-accent-300"
        : "text-accent-700"
      : isTransparent
        ? "text-white/90 hover:text-white"
        : "text-primary-800 hover:text-accent-700";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent ? "bg-transparent" : "bg-white shadow-[0_2px_18px_rgba(1,51,77,0.10)]"
      }`}
    >
      {/* ── Top bar ── */}
      <div
        className={`hidden lg:block text-[13px] transition-colors duration-300 ${
          isTransparent ? "bg-primary-950/40 border-b border-white/10" : "bg-primary-800"
        } text-white/85`}
      >
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-[40px]">
          <div className="flex items-center gap-6">
            <a href={`tel:${companyInfo.tollFree.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <Phone size={13} className="text-accent-400" />
              {companyInfo.tollFree}
            </a>
            <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail size={13} className="text-accent-400" />
              {companyInfo.email}
            </a>
            <span className="hidden xl:flex items-center gap-2">
              <MapPin size={13} className="text-accent-400" />
              Mahesana, Gujarat
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/60">Follow us:</span>
            <SocialLinks links={companyInfo.social} variant="dark" size={26} />
          </div>
        </div>
      </div>

      {/* ── Main nav ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[70px] sm:h-[80px] lg:h-[88px]">
        <Link href="/" className="shrink-0 flex items-center">
          <span
            className={`flex items-center rounded-lg transition-all duration-300 ${
              isTransparent ? "bg-white/95 px-2 py-1" : ""
            }`}
          >
            <Image
              src="/images/ADVAIT_Logo.webp"
              alt="Advait Green Recycling"
              width={320}
              height={180}
              className="h-[48px] sm:h-[58px] lg:h-[66px] w-auto object-contain"
              priority
            />
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative h-[88px] flex items-center"
              onMouseEnter={() => link.children && handleDropdownEnter(link.label)}
              onMouseLeave={() => link.children && handleDropdownLeave()}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 px-3 py-2 text-[15px] font-semibold transition-colors duration-200 ${linkColor(link.href)}`}
              >
                {link.label}
                {link.children && (
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${activeDropdown === link.label ? "rotate-180" : ""}`}
                  />
                )}
              </Link>

              {isActive(link.href) && (
                <span className="absolute bottom-[22px] left-3 right-3 h-[3px] rounded-full bg-accent-500" />
              )}

              {link.children && activeDropdown === link.label && (
                <div className="absolute top-full left-0 -mt-2 z-50">
                  <div className="bg-white rounded-b-lg border-t-[3px] border-accent-500 shadow-xl py-2 min-w-[300px] animate-in">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block px-5 py-2.5 text-sm font-medium border-l-[3px] transition-all duration-150 ${
                          isActive(child.href)
                            ? "border-accent-500 bg-accent-50 text-primary-800"
                            : "border-transparent text-secondary-700 hover:border-accent-500 hover:bg-primary-50 hover:text-primary-800 hover:pl-6"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className={`inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-colors duration-200 ${
              isTransparent
                ? "border-white/60 text-white hover:bg-white hover:text-primary-800"
                : "border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white"
            }`}
          >
            Contact Us
          </Link>
          <Link
            href="/schedule-pickup"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold uppercase tracking-wide bg-accent-600 text-white hover:bg-accent-700 shadow-md transition-colors"
          >
            <Truck size={16} />
            Free Pickup
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`lg:hidden p-2 rounded-md ${isTransparent ? "text-white" : "text-primary-800"}`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile nav ── */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-secondary-100">
          <div className="px-4 py-3 space-y-1 max-h-[calc(100vh-70px)] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.children ? (
                  <>
                    <button
                      onClick={() => setMobileDropdown(mobileDropdown === link.label ? null : link.label)}
                      className={`flex items-center justify-between w-full px-3 py-3 rounded-md text-[15px] font-semibold ${
                        isActive(link.href) ? "text-accent-700" : "text-primary-800"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${mobileDropdown === link.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {mobileDropdown === link.label && (
                      <div className="ml-3 mb-1 pl-3 space-y-0.5 border-l-2 border-accent-500">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block px-3 py-2 text-sm rounded-md ${
                              isActive(child.href) ? "text-accent-700 font-semibold" : "text-secondary-600"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`block px-3 py-3 rounded-md text-[15px] font-semibold ${
                      isActive(link.href) ? "text-accent-700 bg-accent-50" : "text-primary-800"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}

            <div className="pt-4 mt-2 space-y-2 border-t border-secondary-100">
              <Link
                href="/schedule-pickup"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold w-full bg-accent-600 text-white"
              >
                <Truck size={16} /> Schedule a Free Pickup
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center px-5 py-3 rounded-full text-sm font-semibold w-full border-2 border-primary-700 text-primary-700"
              >
                Contact Us
              </Link>
              <a
                href={`tel:${companyInfo.tollFree.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-2 pt-2 text-sm text-secondary-600"
              >
                <Phone size={14} className="text-accent-600" /> {companyInfo.tollFree}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
