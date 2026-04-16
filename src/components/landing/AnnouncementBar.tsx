"use client";

import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full py-3 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(90deg, #be1622, #590159, #1319b4)",
      }}
    >
      <div className="relative z-10 max-w-6xl mx-auto flex items-center justify-center gap-2 text-white text-sm md:text-base font-medium text-center">
        <Megaphone className="size-4 md:size-5 shrink-0" />
        <span>
          عرض خاص — خصم 401 ريال على ورشة أساسيات التصوير — المقاعد محدودة!
        </span>
      </div>
      {/* Shimmer effect */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
          animation: "shimmer 3s infinite",
        }}
      />
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </motion.div>
  );
}
