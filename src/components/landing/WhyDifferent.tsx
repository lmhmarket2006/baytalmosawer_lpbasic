"use client";

import { motion } from "framer-motion";
import { Wrench, UserCheck, Brain } from "lucide-react";

const differences = [
  {
    icon: Wrench,
    text: "تطبيق عملي 100% داخل الورشة — مش مجرد نظرية",
  },
  {
    icon: UserCheck,
    text: "توجيه مباشر لكل متدرب من المدرب نفسه",
  },
  {
    icon: Brain,
    text: "فهم حقيقي مش حفظ إعدادات — تتعلم تفكر كمصور",
  },
];

export default function WhyDifferent() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 60% 50%, rgba(251, 66, 253, 0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">إيه اللي بيميز</span>
            <span className="text-white"> هالورشة؟</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {differences.map((diff, index) => (
            <motion.div
              key={diff.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card rounded-2xl p-6 md:p-8 flex items-start gap-5 hover:border-brand-neon-pink/20 transition-all duration-300 group"
            >
              <div
                className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(251, 66, 253, 0.12), rgba(129, 255, 254, 0.08))",
                }}
              >
                <diff.icon className="size-7 text-brand-neon-pink/80 group-hover:text-brand-neon-pink transition-colors" />
              </div>
              <p className="text-lg md:text-xl text-white/80 group-hover:text-white transition-colors leading-relaxed pt-2">
                {diff.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
