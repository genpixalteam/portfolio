import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a web development, custom software, or UI/UX design project with GenPixel.",
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <FaqSection />
    </>
  );
}
