"use client";

import { motion } from "framer-motion";
import { Award, Handshake, GraduationCap, Users } from "lucide-react";

const proofs = [
  {
    icon: Award,
    text: "أول أكاديمية متخصصة في تعليم التصوير في المملكة",
    highlight: "الأولى",
  },
  {
    icon: Handshake,
    text: "تطبيق عملي 100% داخل الورشة",
    highlight: "عملي",
  },
  {
    icon: GraduationCap,
    text: "شهادة حضور من بيت المصور",
    highlight: "معتمد",
  },
  {
    icon: Users,
    text: "جروب دعم بعد الورشة",
    highlight: "متابعة",
  },
];

export default function SocialProofStrip() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* Subtle background shift */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #010a2d 0%, rgba(19, 25, 180, 0.06) 50%, #010a2d 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {proofs.map((proof, index) => (
            <motion.div
              key={proof.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-xl p-4 md:p-6 text-center group hover:border-brand-neon-cyan/20 transition-all duration-300"
            >
              <proof.icon className="size-8 md:size-10 mx-auto mb-3 text-brand-neon-cyan/70 group-hover:text-brand-neon-cyan transition-colors" />
              <div
                className="inline-block mb-2 px-2 py-0.5 rounded text-xs font-bold"
                style={{ background: "rgba(129, 255, 254, 0.1)", color: "#81fffe" }}
              >
                {proof.highlight}
              </div>
              <p className="text-sm md:text-base text-white/70 group-hover:text-white/90 transition-colors leading-relaxed">
                {proof.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
