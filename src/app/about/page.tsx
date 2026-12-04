import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GenPixel's engineering philosophy, direct collaboration model, and technical capabilities.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <WhyChooseUsSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
