"use client";

import { ArrowLeft } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div
        className="px-4 py-3"
        style={{
          background: "linear-gradient(180deg, transparent, rgba(1, 10, 45, 0.95) 30%, #010a2d)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      >
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-gradient flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-white font-bold text-base transition-all"
          aria-label="احجز مكانك الآن - 799 ريال"
        >
          احجز مكانك الآن
          <span className="text-white/70 text-sm font-medium">— 799 ريال</span>
          <ArrowLeft className="size-5" />
        </a>
      </div>
    </div>
  );
}
