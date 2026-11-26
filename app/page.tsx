import FacilitiesSection from "@/components/FacilitiesSection";
import FaqSection from "@/components/FaqSection";
import HeroSection from "@/components/HeroSection";
import PartnersMarqueeSection from "@/components/PartnersMarqueeSection";
import PrincipalWelcomeSection from "@/components/PrincipalWelcomeSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <HeroSection />
      <PrincipalWelcomeSection />
      <FacilitiesSection />
      <PartnersMarqueeSection />
      <TestimonialsSection />
      <FaqSection />
    </main>
  );
}
