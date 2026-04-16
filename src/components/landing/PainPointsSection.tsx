"use client";

import { motion } from "framer-motion";
import { Camera, Settings, Sun } from "lucide-react";

const painPoints = [
  {
    icon: Camera,
    text: "صورك مش طالعة احترافية مهما حاولت",
  },
  {
    icon: Settings,
    text: "بتستخدم الكاميرا على Auto ومش فاهم الإعدادات",
  },
  {
    icon: Sun,
    text: "مش عارف تتحكم في الإضاءة أو تطلع ألوان مظبوطة",
  },
];

export default function PainPointsSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 30% 50%, rgba(134, 23, 85, 0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16">
            <span className="gradient-text">هل تواجه هذه المشاكل؟</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.text}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card rounded-2xl p-5 md:p-6 flex items-center gap-4 hover:border-brand-magenta/30 transition-all duration-300 group"
            >
              <div
                className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(134, 23, 85, 0.15)",
                }}
              >
                <point.icon className="size-6 text-brand-magenta/80 group-hover:text-brand-magenta transition-colors" />
              </div>
              <p className="text-lg md:text-xl text-white/80 group-hover:text-white transition-colors">
                {point.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
