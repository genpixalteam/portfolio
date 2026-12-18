import { company } from "@/data/company";

interface AboutSectionProps {
  headingAs?: "h1" | "h2";
}

export function AboutSection({ headingAs = "h2" }: AboutSectionProps = {}) {
  const Heading = headingAs;
  return (
    <section
      id="about"
      className="border-b border-border bg-surface-muted/45 py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            About {company.name}
          </p>
          <Heading className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {company.aboutHeadline}
          </Heading>
          <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
            {company.aboutSummary}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6">
            {company.studioMetrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {metric.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-ink-muted">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col justify-between border border-border bg-surface-elevated p-6 sm:p-10 lg:col-span-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Engineering Philosophy
            </p>
            <div className="mt-6 space-y-5">
              {company.aboutPhilosophy.map((paragraph, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="font-mono text-xs text-accent">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-ink sm:text-base">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 border-t border-border pt-6 text-xs sm:grid-cols-2 sm:gap-4">
            <div>
              <p className="font-mono uppercase tracking-wider text-ink-muted">
                Collaboration
              </p>
              <p className="mt-1 font-medium text-ink">
                Direct engineer-to-client communication
              </p>
            </div>
            <div>
              <p className="font-mono uppercase tracking-wider text-ink-muted">
                Commitment
              </p>
              <p className="mt-1 font-medium text-ink">
                Long-term maintainability &amp; support
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
