import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, custom web applications, software engineering, UI/UX design, e-commerce, SEO services, and ongoing technical support.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | GenPixel",
    description:
      "Website development, custom web applications, software engineering, UI/UX design, e-commerce, SEO services, and ongoing technical support.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
          ],
        }}
      />
      <section className="border-b border-border bg-surface bg-architectural-grid py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Services
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Complete software &amp; web development capabilities.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Every engagement is structured around your business goals, user
              workflows, and long-term maintainability.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Discuss Your Scope
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-surface-elevated px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                View Delivered Work
              </Link>
            </div>
          </div>

          <aside
            aria-label="Service Directory"
            className="border border-border bg-surface-elevated p-5 sm:p-6 lg:col-span-5"
          >
            <p className="border-b border-border pb-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
              Jump to Capability
            </p>
            <ul className="mt-3 divide-y divide-border">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="group flex min-h-[44px] items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-accent"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">
                        {service.code}
                      </span>
                      <span className="font-medium text-ink group-hover:text-accent">
                        {service.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="grid scroll-mt-24 grid-cols-1 gap-8 border border-border bg-surface-elevated p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <ServiceIcon type={service.visualType} className="h-4 w-4 text-accent" />
                  <span className="font-mono text-xs text-accent">
                    {service.code} / {service.idealFor}
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {service.summary}
                </p>
                <p className="mt-4 border-l-2 border-accent pl-3 text-sm font-medium text-ink">
                  {service.businessBenefit}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent hover:text-white"
                >
                  View Service Details
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Scope &amp; Offerings
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink">
                    {service.offerings.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Typical Deliverables
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                    {service.deliverables.map((item) => (
                      <li key={item}>&bull; {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  );
}
