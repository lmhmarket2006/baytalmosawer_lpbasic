"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Shield,
  CreditCard,
  ArrowLeft,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function PricingSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(190, 22, 34, 0.06) 0%, transparent 60%), radial-gradient(ellipse 40% 30% at 70% 60%, rgba(89, 1, 89, 0.06) 0%, transparent 50%)",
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
          {/* Limited offer badge */}
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full text-sm font-bold" style={{ background: 'rgba(190, 22, 34, 0.15)', border: '1px solid rgba(190, 22, 34, 0.3)', color: '#fb42fd' }}>
            عرض محدود — المقاعد تنفد بسرعة
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">استثمر</span>
            <span className="text-white"> في مستقبلك التصويري</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-xl mx-auto relative overflow-hidden"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            borderColor: "rgba(129, 255, 254, 0.15)",
            boxShadow: "0 0 60px rgba(129, 255, 254, 0.05)",
          }}
        >
          {/* Corner accent */}
          <div
            className="absolute top-0 left-0 w-32 h-32 opacity-10 blur-2xl"
            style={{ background: "#81fffe" }}
          />
          <div
            className="absolute bottom-0 right-0 w-24 h-24 opacity-10 blur-2xl"
            style={{ background: "#fb42fd" }}
          />

          <div className="relative z-10">
            {/* Old price */}
            <div className="mb-2">
              <span className="text-white/40 line-through text-xl md:text-2xl">
                1200 ريال
              </span>
            </div>

            {/* New price */}
            <div className="mb-4">
              <span className="text-5xl md:text-7xl font-bold text-brand-neon-cyan price-glow">
                799
              </span>
              <span className="text-2xl md:text-3xl text-brand-neon-cyan/80 mr-2">
                ريال
              </span>
            </div>

            {/* Savings badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-base font-bold mb-8"
              style={{
                background: "linear-gradient(135deg, rgba(190, 22, 34, 0.2), rgba(251, 66, 253, 0.15))",
                color: "#fb42fd",
              }}
            >
              <CheckCircle2 className="size-5" />
              وفر 401 ريال
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 justify-center">
                <CreditCard className="size-5 text-brand-muted-blue/70 shrink-0" />
                <span className="text-white/70">التقسيط متاح على دفعتين</span>
              </div>
              <div className="flex items-center gap-3 justify-center">
                <Shield className="size-5 text-brand-neon-cyan/60 shrink-0" />
                <span className="text-white/70">
                  ضمان استرداد كامل للمبلغ قبل بداية الورشة
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-gradient pulse-glow inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-lg transition-all"
                aria-label="احجز مكانك الآن"
              >
                احجز مكانك الآن
                <ArrowLeft className="size-5" />
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium text-lg transition-all border border-white/10 text-white/80 hover:bg-white/5 hover:text-white"
                aria-label="تواصل واتساب"
              >
                <MessageCircle className="size-5 text-green-400" />
                تواصل واتساب
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
