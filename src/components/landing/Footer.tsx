"use client";

import { MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function Footer() {
  return (
    <footer className="relative py-10 md:py-14 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="text-center md:text-start">
            <h3 className="text-xl font-bold gradient-text mb-1">
              بيت المصور
            </h3>
            <p className="text-sm text-white/40 font-heading tracking-wider">
              BAYT ALMOSWER ACADEMY
            </p>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <MapPin className="size-4 shrink-0 text-brand-neon-cyan/50" />
            <span>حضوري بمقر الأكاديمية في جدة</span>
          </div>

          {/* WhatsApp */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/50 hover:text-green-400 transition-colors text-sm"
            aria-label="تواصل معنا عبر واتساب"
          >
            <MessageCircle className="size-4" />
            <span>واتساب</span>
          </a>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} بيت المصور — جميع الحقوق محفوظة
          </p>
        </div>

        {/* Hidden SEO keywords */}
        <div className="sr-only" aria-hidden="true">
          دورة تصوير، أساسيات التصوير، تعلم التصوير، تصوير احترافي، بيت المصور
        </div>
      </div>
    </footer>
  );
}
