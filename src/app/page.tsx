import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <FeaturedWorkSection
        featuredSlugs={[
          "fixsy",
          "industry-mart",
          "raaga-music-therapy",
          "findmy-jaguar",
        ]}
      />
      <WhyChooseUsSection />
      <ProcessTimelineSection />
      <TechStackSection />
      <IndustriesSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
