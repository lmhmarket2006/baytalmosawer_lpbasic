"use client";

import { motion } from "framer-motion";
import { Settings2, Sun, Sparkles } from "lucide-react";

const solutions = [
  {
    icon: Settings2,
    text: "فهم حقيقي لإعدادات الكاميرا",
  },
  {
    icon: Sun,
    text: "قدرة تتحكم في الإضاءة والنتائج",
  },
  {
    icon: Sparkles,
    text: "ثقة تصوير احترافي من أول يوم",
  },
];

export default function SolutionSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background gradient shift */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 70% 50%, rgba(19, 25, 180, 0.08) 0%, transparent 60%), linear-gradient(180deg, #010a2d 0%, rgba(1, 10, 45, 0.95) 100%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">بعد الورشة، </span>
            <span className="gradient-text">حيكون عندك:</span>
          </h2>
        </motion.div>

        <div className="mt-12 space-y-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.text}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card rounded-2xl p-5 md:p-6 flex items-center gap-4 hover:border-brand-neon-cyan/20 transition-all duration-300 group"
              style={{
                background:
                  "rgba(129, 255, 254, 0.03)",
              }}
            >
              <div
                className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(129, 255, 254, 0.1)",
                }}
              >
                <solution.icon className="size-6 text-brand-neon-cyan/80 group-hover:text-brand-neon-cyan transition-colors" />
              </div>
              <p className="text-lg md:text-xl text-white/80 group-hover:text-white transition-colors">
                {solution.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
