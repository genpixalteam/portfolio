import type { Metadata } from "next";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${company.legalName}.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        Legal
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      {/* Review and adapt with legal counsel before production launch. */}
      <p className="mt-4 text-sm text-ink-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-ink-muted sm:text-base">
        <section>
          <h2 className="text-lg font-semibold text-ink">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a project inquiry through {company.name}, we collect
            only the contact and project details you voluntarily provide (such as
            your name, work email, company name, and project description).
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">
            2. How We Use Information
          </h2>
          <p className="mt-2">
            Submitted information is used strictly to evaluate project
            requirements, respond to inquiries, and communicate regarding
            potential or active engineering engagements. We do not sell or rent
            contact information.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">
            3. Contact &amp; Data Requests
          </h2>
          <p className="mt-2">
            To request access to, correction of, or deletion of your inquiry
            details, contact us at {company.contact.email}.
          </p>
        </section>
      </div>
    </article>
  );
}
