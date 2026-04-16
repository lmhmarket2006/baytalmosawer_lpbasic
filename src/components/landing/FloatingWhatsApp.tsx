"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 md:bottom-6 end-6 z-50 float-bounce"
      aria-label="تواصل معنا عبر واتساب"
    >
      <div
        className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.35)",
        }}
      >
        <MessageCircle className="size-7 md:size-8 text-white" fill="white" />
      </div>
    </a>
  );
}
