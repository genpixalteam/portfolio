import Link from "next/link";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="border-b border-border bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Client Trust
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Verified client feedback &amp; partnerships.
          </h2>
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border border-border bg-surface-elevated p-6 sm:p-8"
              >
                <p className="text-base leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-border pt-4 text-sm">
                  <p className="font-medium text-ink">{item.clientName}</p>
                  <p className="text-ink-muted">
                    {item.designation}, {item.companyName}
                  </p>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {item.relatedProject}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 border border-border bg-surface-elevated p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Verified Reviews Slot
              </span>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-ink">
                Client testimonials are published only with verified attribution.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We do not display fabricated quotes or unverified logos. Once you
                add verified reviews to{" "}
                <code className="font-mono text-xs text-ink">
                  src/data/testimonials.ts
                </code>
                , they will automatically appear here with client name, role,
                company, and related project links.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm border border-ink/25 bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                Request References Directly
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
