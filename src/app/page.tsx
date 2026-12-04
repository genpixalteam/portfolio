import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollytellingSection } from "@/components/sections/ScrollytellingSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScrollytellingSection />
      <ServicesSection />
      <FeaturedWorkSection />
      <WhyChooseUsSection />
      <ProcessTimelineSection />
      <TechStackSection />
      <IndustriesSection />
      <TestimonialsSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
