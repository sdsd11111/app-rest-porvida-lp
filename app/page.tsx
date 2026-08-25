import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import FeaturesSection from "@/components/FeaturesSection";
import ThreeClicksDemo from "@/components/ThreeClicksDemo";
import WhyChooseUs from "@/components/WhyChooseUs";
import DifferentiatorSection from "@/components/DifferentiatorSection";
import DeliveryTimeline from "@/components/DeliveryTimeline";
import PricingSection from "@/components/PricingSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background overflow-x-hidden">
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <ThreeClicksDemo />
        <WhyChooseUs />
        <DifferentiatorSection />
        <DeliveryTimeline />
        <PricingSection />
        <CtaSection />
        <FaqSection />
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}
