import type { Metadata } from "next";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${company.legalName}.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        Legal
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Terms &amp; Conditions
      </h1>
      {/* Review and adapt with legal counsel before production launch. */}
      <p className="mt-4 text-sm text-ink-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-relaxed text-ink-muted sm:text-base">
        <section>
          <h2 className="text-lg font-semibold text-ink">
            1. Scope of Website Content
          </h2>
          <p className="mt-2">
            Information presented on {company.name}&apos;s website is provided for
            general informational purposes regarding our software engineering
            and web development services. Project engagements are governed by
            separate written statements of work.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">
            2. Intellectual Property
          </h2>
          <p className="mt-2">
            Unless otherwise stated, site design, source code, and original
            copy remain the property of {company.legalName}. Client project
            intellectual property ownership is defined in individual client
            contracts.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-ink">3. Contact</h2>
          <p className="mt-2">
            Questions regarding these terms may be sent to{" "}
            {company.contact.email}.
          </p>
        </section>
      </div>
    </article>
  );
}
