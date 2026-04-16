"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Clock } from "lucide-react";

const credentials = [
  {
    icon: Award,
    text: "مصور محترف متخصص في تصوير البيوتي",
  },
  {
    icon: BadgeCheck,
    text: "مدرب معتمد من Sony",
  },
  {
    icon: Clock,
    text: "خبرة أكثر من 10 سنوات في التدريب والتصوير التجاري",
  },
];

export default function InstructorSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(65, 69, 147, 0.08) 0%, transparent 60%)",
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
            <span className="gradient-text">مدربك</span>
            <span className="text-white"> في الورشة</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-6 md:p-10 max-w-3xl mx-auto"
          style={{
            background:
              "rgba(255, 255, 255, 0.03)",
            borderColor: "rgba(129, 255, 254, 0.1)",
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            {/* Instructor photo */}
            <div className="shrink-0">
              <div
                className="w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden"
                style={{
                  border: "2px solid rgba(129, 255, 254, 0.2)",
                  boxShadow: "0 0 40px rgba(129, 255, 254, 0.08)",
                }}
              >
                <Image
                  src="/instructor.jpg"
                  alt="أحمد زغلول - مدرب التصوير"
                  width={176}
                  height={220}
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.9) contrast(1.05)" }}
                />
              </div>
            </div>

            <div className="text-center md:text-start flex-1">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                أحمد زغلول
              </h3>
              <p className="text-brand-neon-cyan/70 text-sm mb-6 font-medium">
                مصور محترف ومدرب معتمد
              </p>

              <div className="space-y-4">
                {credentials.map((cred, index) => (
                  <motion.div
                    key={cred.text}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <cred.icon className="size-5 shrink-0 text-brand-neon-cyan/70" />
                    <p className="text-base md:text-lg text-white/75">{cred.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
