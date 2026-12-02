"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { companyInfo } from "@/data/navigation";

/** Fixed bottom-right helpers: WhatsApp chat and scroll-to-top. */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-40 flex flex-col items-end gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`w-11 h-11 rounded-full bg-primary-700 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-primary-800 ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp size={18} />
      </button>

      <a
        href={companyInfo.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg pl-3 pr-3 sm:pr-4 h-12 hover:bg-[#1ebe5b] transition-colors"
      >
        <SocialIcon name="whatsapp" size={24} />
        <span className="hidden sm:inline text-sm font-semibold">Chat with us</span>
      </a>
    </div>
  );
}
