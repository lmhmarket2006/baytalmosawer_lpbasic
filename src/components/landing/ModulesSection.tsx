"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Settings2,
  Sun,
  LayoutGrid,
  Wrench,
  Pencil,
} from "lucide-react";

const modules = [
  {
    number: "01",
    title: "مدخل إلى عالم التصوير",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "إعدادات الكاميرا",
    icon: Settings2,
  },
  {
    number: "03",
    title: "فهم الإضاءة",
    icon: Sun,
  },
  {
    number: "04",
    title: "تكوين الصورة",
    icon: LayoutGrid,
  },
  {
    number: "05",
    title: "التطبيق العملي",
    icon: Wrench,
  },
  {
    number: "06",
    title: "أساسيات التعديل",
    icon: Pencil,
  },
];

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function ModulesSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background shift */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 40% 60%, rgba(19, 25, 180, 0.06) 0%, transparent 60%), linear-gradient(180deg, rgba(1, 10, 45, 0.98) 0%, #010a2d 100%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">محتوى الورشة</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {modules.map((module, index) => (
            <motion.div
              key={module.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card rounded-2xl p-5 md:p-6 text-center hover:border-brand-purple/30 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Module number background */}
              <div
                className="absolute top-2 left-2 text-6xl font-bold opacity-5 select-none"
                style={{ color: "#81fffe" }}
              >
                {module.number}
              </div>

              <div
                className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(89, 1, 89, 0.15), rgba(19, 25, 180, 0.15))",
                }}
              >
                <module.icon className="size-7 text-brand-neon-pink/70 group-hover:text-brand-neon-pink transition-colors" />
              </div>

              <div
                className="text-xs font-bold mb-2 tracking-wider"
                style={{ color: "#81fffe" }}
              >
                الوحدة {module.number}
              </div>

              <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors">
                {module.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* CTA after modules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 md:mt-16 text-center"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-gradient inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all"
            aria-label="احجز مكانك الآن"
          >
            احجز مكانك الآن
          </a>
        </motion.div>
      </div>
    </section>
  );
}
