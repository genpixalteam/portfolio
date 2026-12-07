import type { Metadata } from "next";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore GenPixel's software engineering, web application, and website development case studies.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work & Case Studies | GenPixel",
    description:
      "Explore GenPixel's software engineering, web application, and website development case studies.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
          ],
        }}
      />
      <section className="border-b border-border bg-surface bg-architectural-grid py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Portfolio
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Selected software &amp; web case studies.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Each case study documents the client context, technical challenges,
            UI/UX architecture, and delivered system.
          </p>
        </div>
      </section>

      <FeaturedWorkSection showFilters />
      <ContactSection />
    </>
  );
}
