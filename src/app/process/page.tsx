import type { Metadata } from "next";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How GenPixel takes digital projects from discovery and architecture through UI/UX, development, QA, launch, and ongoing support.",
};

export default function ProcessPage() {
  return (
    <>
      <section className="border-b border-border bg-surface bg-architectural-grid py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Workflow
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Predictable engineering from first call to production.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Every stage has concrete deliverables and review checkpoints so
            requirements, design, and code stay aligned.
          </p>
        </div>
      </section>

      <ProcessTimelineSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
