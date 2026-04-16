import AnnouncementBar from "@/components/landing/AnnouncementBar";
import HeroSection from "@/components/landing/HeroSection";
import SocialProofStrip from "@/components/landing/SocialProofStrip";
import PainPointsSection from "@/components/landing/PainPointsSection";
import SolutionSection from "@/components/landing/SolutionSection";
import LearningOutcomes from "@/components/landing/LearningOutcomes";
import ModulesSection from "@/components/landing/ModulesSection";
import WhyDifferent from "@/components/landing/WhyDifferent";
import InstructorSection from "@/components/landing/InstructorSection";
import PricingSection from "@/components/landing/PricingSection";
import FAQSection from "@/components/landing/FAQSection";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import StickyMobileCTA from "@/components/landing/StickyMobileCTA";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0" style={{ background: "#010a2d" }}>
      <AnnouncementBar />
      <main className="flex-1">
        <HeroSection />
        <SocialProofStrip />
        <PainPointsSection />
        <SolutionSection />
        <LearningOutcomes />
        <ModulesSection />
        <WhyDifferent />
        <InstructorSection />
        <PricingSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StickyMobileCTA />
    </div>
  );
}
