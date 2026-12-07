import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us & Engineering Process",
  description:
    "Learn about GenPixel's engineering philosophy, 7-stage delivery workflow, direct collaboration model, and technical stack.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us & Engineering Process | GenPixel",
    description:
      "Learn about GenPixel's engineering philosophy, 7-stage delivery workflow, direct collaboration model, and technical stack.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "About", item: absoluteUrl("/about") },
          ],
        }}
      />
      <AboutSection headingAs="h1" />
      <WhyChooseUsSection />
      <ProcessTimelineSection />
      <TechStackSection />
      <ContactSection />
    </>
  );
}
