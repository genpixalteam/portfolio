import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "About Us & Engineering Process",
  description:
    "Learn about GenPixel's engineering philosophy, 7-stage delivery workflow, direct collaboration model, and technical stack.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <WhyChooseUsSection />
      <ProcessTimelineSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
