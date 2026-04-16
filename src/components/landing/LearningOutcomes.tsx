"use client";

import { motion } from "framer-motion";
import {
  Settings2,
  Aperture,
  LayoutGrid,
  Lightbulb,
  Move,
  Pencil,
  AlertTriangle,
  Wrench,
} from "lucide-react";

const outcomes = [
  {
    icon: Settings2,
    text: "فهم كامل لإعدادات الكاميرا (Manual Mode)",
  },
  {
    icon: Aperture,
    text: "التحكم في الإضاءة باستخدام Exposure Triangle",
  },
  {
    icon: LayoutGrid,
    text: "أساسيات تكوين صورة احترافية (Composition)",
  },
  {
    icon: Lightbulb,
    text: "التعامل مع الإضاءة الطبيعية والصناعية",
  },
  {
    icon: Move,
    text: "اختيار الزوايا الصح للتصوير",
  },
  {
    icon: Pencil,
    text: "أساسيات تعديل الصور بشكل احترافي",
  },
  {
    icon: AlertTriangle,
    text: "أخطاء المبتدئين وكيف تتجنبها",
  },
  {
    icon: Wrench,
    text: "تطبيق عملي حقيقي خلال الورشة",
  },
];

export default function LearningOutcomes() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 30% at 50% 30%, rgba(89, 1, 89, 0.06) 0%, transparent 60%)",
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
            <span className="gradient-text">إيش حتتعلم</span>
            <span className="text-white"> في الورشة؟</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {outcomes.map((outcome, index) => (
            <motion.div
              key={outcome.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="glass-card rounded-xl p-4 md:p-5 flex items-center gap-3 hover:border-brand-neon-cyan/15 transition-all duration-300 group"
            >
              <div
                className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(129, 255, 254, 0.08), rgba(251, 66, 253, 0.08))",
                }}
              >
                <outcome.icon className="size-5 text-brand-neon-cyan/70 group-hover:text-brand-neon-cyan transition-colors" />
              </div>
              <p className="text-base text-white/75 group-hover:text-white/95 transition-colors leading-relaxed">
                {outcome.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
