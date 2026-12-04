import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="border-b border-border bg-surface-muted/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Industries We Support
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Adaptable engineering across business domains.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            We focus on clean data modeling, usability, and operational clarity
            that translate across sectors.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 divide-y divide-border md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <div key={industry.name} className="py-5">
              <h3 className="text-base font-medium tracking-tight text-ink">
                {industry.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {industry.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
