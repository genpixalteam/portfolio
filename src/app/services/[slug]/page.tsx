import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { projects } from "@/data/projects";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { absoluteUrl, SITE_URL } from "@/config/site";
import { company } from "@/data/company";

const serviceProjectMap: Record<string, string[]> = {
  "website-development": ["krishiva-innovatives", "kpj-travels", "osla-agency"],
  "web-application-development": ["fixsy", "raaga-music-therapy"],
  "custom-software-development": ["fixsy", "industry-mart"],
  "ui-ux-design": ["fixsy", "raaga-music-therapy", "osla-agency"],
  "ecommerce-development": ["industry-mart", "findmy-jaguar", "findmy-landrover"],
  "maintenance-technical-support": ["industry-mart", "findmy-jaguar", "krishiva-innovatives"],
  "seo-services": ["industry-mart", "krishiva-innovatives", "kpj-travels"],
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.summary,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${company.name}`,
      description: service.summary,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedSlugs = serviceProjectMap[service.slug] ?? [];
  const relatedProjects = projects.filter((p) => relatedSlugs.includes(p.slug));

  return (
    <>
      <PageViewTracker
        type="service"
        serviceName={service.title}
        serviceSlug={service.slug}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
            {
              "@type": "ListItem",
              position: 3,
              name: service.title,
              item: absoluteUrl(`/services/${service.slug}`),
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
          provider: {
            "@type": "ProfessionalService",
            name: company.legalName,
            url: SITE_URL,
          },
          areaServed: "Worldwide",
        }}
      />
      <section className="border-b border-border bg-surface bg-architectural-grid py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Services
          </Link>

          <div className="mt-6 flex items-center gap-2.5">
            <ServiceIcon type={service.visualType} className="h-4 w-4 text-accent" />
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Service {service.code} &mdash; {service.idealFor}
            </p>
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {service.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/contact?service=${service.slug}`}
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Request Scope &amp; Estimate
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="border border-border bg-surface-elevated p-5 sm:p-8 lg:col-span-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
              Included Capabilities
            </h2>
            <ul className="mt-6 space-y-3.5 text-base text-ink">
              {service.offerings.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between border border-border bg-surface-elevated p-5 sm:p-8 lg:col-span-6">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
                Business Outcome &amp; Deliverables
              </h2>
              <p className="mt-5 text-base font-medium leading-relaxed text-ink">
                {service.businessBenefit}
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-ink-muted">
                {service.deliverables.map((item) => (
                  <li key={item}>&bull; {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="border-b border-border bg-surface-muted/40 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Related Work
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Delivered projects using {service.shortTitle.toLowerCase()}.
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border underline-offset-4 hover:decoration-accent"
              >
                All case studies
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group flex flex-col justify-between border border-border bg-surface-elevated p-6 transition-colors hover:border-accent"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
                      {project.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                      {project.shortDescription}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-ink">
                    Read Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
    </>
  );
}
