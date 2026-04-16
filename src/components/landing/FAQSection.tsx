"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "هل الدورة مناسبة للمبتدئين؟",
    answer: "نعم، تبدأ معك من الصفر تمامًا",
  },
  {
    question: "هل لازم يكون عندي كاميرا؟",
    answer: "يفضل، لكن يمكن الحضور بالموبايل",
  },
  {
    question: "هل في تطبيق عملي؟",
    answer: "نعم، الورشة عملية بنسبة كبيرة",
  },
  {
    question: "هل أحصل على شهادة؟",
    answer: "نعم شهادة حضور من بيت المصور",
  },
  {
    question: "هل في متابعة بعد الورشة؟",
    answer: "نعم يوجد جروب دعم للإجابة على الأسئلة",
  },
];

export default function FAQSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(65, 69, 147, 0.06) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">أسئلة شائعة</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card rounded-xl px-5 border-0 data-[state=open]:border-brand-neon-cyan/15 transition-all duration-300"
              >
                <AccordionTrigger className="text-right text-base md:text-lg font-medium text-white/90 hover:text-white hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-white/60 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
