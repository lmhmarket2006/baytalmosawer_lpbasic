"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Shield } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function FinalCTA() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Dramatic background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, rgba(89, 1, 89, 0.15) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 30% 40%, rgba(190, 22, 34, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse 50% 40% at 70% 60%, rgba(19, 25, 180, 0.1) 0%, transparent 50%),
            linear-gradient(180deg, #010a2d 0%, rgba(2, 14, 56, 0.98) 50%, #010a2d 100%)
          `,
        }}
      />

      {/* Glow accents */}
      <div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-10"
        style={{ background: "#81fffe" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-10"
        style={{ background: "#fb42fd" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            <span className="text-white">جاهز تبدأ رحلتك في</span>
            <br />
            <span className="gradient-text">التصوير الاحترافي؟</span>
          </h2>

          <p className="text-base md:text-lg text-white/60 mb-4 max-w-lg mx-auto leading-relaxed">
            لا تضيع فرصة التعلم من أفضل المدربين بأقل سعر — المقاعد محدودة
          </p>

          {/* Price reminder - CRO: reinforce value */}
          <div className="mb-10 inline-flex items-center gap-3">
            <span className="text-white/30 line-through text-lg">1200 ريال</span>
            <span className="text-3xl md:text-4xl font-bold text-brand-neon-cyan price-glow">799 ريال</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-gradient pulse-glow inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl text-white font-bold text-lg transition-all"
              aria-label="احجز مكانك الآن"
            >
              احجز مكانك الآن
              <ArrowLeft className="size-5" />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl font-medium text-lg transition-all border border-white/10 text-white/80 hover:bg-white/5 hover:text-white"
              aria-label="تواصل واتساب"
            >
              <MessageCircle className="size-5 text-green-400" />
              تواصل واتساب
            </a>
          </div>

          {/* Trust reinforcement */}
          <div className="flex items-center justify-center gap-2 text-white/30 text-sm">
            <Shield className="size-4" />
            <span>ضمان استرداد كامل للمبلغ قبل بداية الورشة</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
