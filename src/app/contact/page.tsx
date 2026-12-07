import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a web development, custom software, or UI/UX design project with GenPixel.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | GenPixel",
    description:
      "Start a web development, custom software, or UI/UX design project with GenPixel.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Contact", item: absoluteUrl("/contact") },
          ],
        }}
      />
      <ContactSection headingAs="h1" />
      <FaqSection />
    </>
  );
}
