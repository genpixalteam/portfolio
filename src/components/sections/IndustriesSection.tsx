import {
  Briefcase,
  Building2,
  Cloud,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Rocket,
  ShoppingCart,
} from "lucide-react";
import { industries } from "@/data/industries";

const industryIcons = {
  Startups: Rocket,
  "SaaS & Technology": Cloud,
  "E-Commerce": ShoppingCart,
  Healthcare: HeartPulse,
  Education: GraduationCap,
  "Real Estate": Building2,
  Finance: Landmark,
  "Professional Services": Briefcase,
  Manufacturing: Factory,
} as const;

export function IndustriesSection() {
  return (
    <section className="border-b border-border bg-surface-muted/40 py-14 sm:py-20 lg:py-28">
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

        <div className="mt-10 grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon =
              industryIcons[industry.name as keyof typeof industryIcons] ??
              Briefcase;
            return (
              <div key={industry.name} className="border-b border-border py-5">
                <div className="flex items-center gap-2.5">
                  <Icon
                    className="h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-medium tracking-tight text-ink">
                    {industry.name}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {industry.focus}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
