import { company } from "@/data/company";

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-border bg-surface py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Why {company.name}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Senior engineering focus without agency bloat.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Businesses choose us when they need dependable technical execution,
            clear communication, and software that remains easy to maintain long
            after launch day.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border lg:col-span-7">
          {company.whyChooseUs.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono text-xs text-accent sm:col-span-2">
                {item.number}
              </span>
              <div className="sm:col-span-10">
                <h3 className="text-lg font-medium tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
