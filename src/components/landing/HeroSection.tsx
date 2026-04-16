"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, ArrowLeft, MessageCircle, CheckCircle2, Shield, Users, MapPin, Sparkles } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/966548599988";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden noise-overlay">
      {/* Background gradients */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(89, 1, 89, 0.25) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 20% 60%, rgba(19, 25, 180, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 40% 40% at 50% 20%, rgba(190, 22, 34, 0.12) 0%, transparent 50%),
            linear-gradient(180deg, #010a2d 0%, #020e38 100%)
          `,
        }}
      />

      {/* Lens flare accent */}
      <div
        className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #81fffe, transparent)" }}
      />
      <div
        className="absolute bottom-32 right-10 w-48 h-48 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #fb42fd, transparent)" }}
      />

      {/* Decorative diagonal lines - camera viewfinder feel */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(255,255,255,0.5) 50px, rgba(255,255,255,0.5) 51px)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24 w-full">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-center md:text-start"
          >
            {/* Workshop Label */}
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full" style={{ background: 'rgba(251, 66, 253, 0.1)', border: '1px solid rgba(251, 66, 253, 0.2)' }}>
              <Sparkles className="size-3.5 text-brand-neon-pink" />
              <span className="text-brand-neon-pink text-xs font-semibold tracking-wide">
                Shoot Like a Pro – Level 1
              </span>
            </div>

            {/* Slogan */}
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass-card">
              <Camera className="size-4 text-brand-neon-cyan" />
              <span className="text-brand-neon-cyan text-sm font-medium">
                حوّل صورك من عادية لاحترافية في أول خطوة
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="gradient-text">اتحكم في الكاميرا</span>
              <br />
              <span className="text-white">وابدأ تصوير احترافي</span>
              <br />
              <span className="text-white">من أول يوم</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base md:text-lg text-white/60 leading-relaxed mb-4 max-w-lg mx-auto md:mx-0">
              ورشة عملية تبدأ معك من الصفر وتوصلك لفهم حقيقي للتصوير والإضاءة
            </p>

            {/* Location - CRO critical */}
            <div className="flex items-center gap-2 justify-center md:justify-start mb-8 text-white/40 text-sm">
              <MapPin className="size-4 text-brand-neon-cyan/60" />
              <span>حضوري بمقر الأكاديمية في جدة</span>
            </div>

            {/* Pricing Block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-card rounded-2xl p-5 mb-8 inline-block mx-auto md:mx-0"
            >
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <span className="text-white/40 line-through text-lg">
                  1200 ريال
                </span>
                <span className="text-4xl md:text-5xl font-bold text-brand-neon-cyan price-glow">
                  799 ريال
                </span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium"
                style={{ background: "rgba(190, 22, 34, 0.2)", color: "#fb42fd" }}
              >
                <CheckCircle2 className="size-3.5" />
                وفر 401 ريال
              </div>
            </motion.div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-8">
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

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {[
                { icon: Shield, text: "تطبيق عملي 100%" },
                { icon: CheckCircle2, text: "شهادة حضور" },
                { icon: Users, text: "جروب دعم" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-1.5 text-sm text-white/50"
                >
                  <badge.icon className="size-4 text-brand-neon-cyan/70" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Element — Cinematic camera image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden md:block relative"
          >
            <div className="relative rounded-2xl overflow-hidden" style={{ boxShadow: "0 0 60px rgba(129, 255, 254, 0.08), 0 0 120px rgba(89, 1, 89, 0.1)" }}>
              <Image
                src="/hero-camera.jpg"
                alt="كاميرا احترافية مع إضاءة سينمائية"
                width={672}
                height={384}
                className="w-full h-auto rounded-2xl"
                style={{ filter: "brightness(0.85) contrast(1.1)" }}
                priority
              />
              {/* Gradient overlay for blending */}
              <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(1, 10, 45, 0.3), rgba(89, 1, 89, 0.15))" }} />
              {/* Neon border glow */}
              <div className="absolute inset-0 rounded-2xl border border-white/5" />
            </div>
            {/* Ambient glow */}
            <div
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-15"
              style={{ background: "#fb42fd" }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full blur-3xl opacity-15"
              style={{ background: "#81fffe" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
