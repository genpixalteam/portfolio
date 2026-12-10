import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { absoluteUrl, SITE_URL } from "@/config/site";
import { company } from "@/data/company";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: project.name,
    description: project.shortDescription,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${company.name}`,
      description: project.shortDescription,
      url: `/work/${project.slug}`,
      ...(project.screenshots.desktop
        ? {
            images: [
              {
                url: project.screenshots.desktop,
                alt: `${project.name} preview`,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  if (!project) {
    notFound();
  }

  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <PageViewTracker
        type="portfolio"
        projectName={project.name}
        projectSlug={project.slug}
        projectCategory={project.category}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
            {
              "@type": "ListItem",
              position: 3,
              name: project.name,
              item: absoluteUrl(`/work/${project.slug}`),
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.shortDescription,
          url: absoluteUrl(`/work/${project.slug}`),
          ...(project.screenshots.desktop
            ? { image: absoluteUrl(project.screenshots.desktop) }
            : {}),
          creator: {
            "@type": "Organization",
            name: company.legalName,
            url: SITE_URL,
          },
          genre: project.category,
          keywords: project.technologies.join(", "),
        }}
      />
      <article className="border-b border-border bg-surface">
        <header className="border-b border-border bg-architectural-grid py-16 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Work
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                {project.category} &mdash; {project.industry}
              </span>
              {project.isPlaceholder && (
                <span className="inline-flex items-center gap-1.5 border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  <Info className="h-3 w-3 text-accent" aria-hidden="true" />
                  Template Case Study (Replace in src/data/projects.ts)
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              {project.caseStudy.introduction}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Our Contribution
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {project.contribution}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Technology Stack
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {project.technologies.join(", ")}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Live Project
                </p>
                {project.liveUrl ? (
                  <div className="mt-1 flex flex-wrap items-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                    >
                      Visit Live Website
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.secondaryUrl && (
                      <a
                        href={project.secondaryUrl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent hover:underline"
                      >
                        {project.secondaryUrl.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="mt-1 text-sm text-ink-muted">
                    Private / Pending Link
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-5xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          {/* Desktop & Mobile Live Screenshots */}
          {(project.screenshots.desktop || project.screenshots.mobile || project.screenshots.dashboard) && (
            <section className="space-y-6 border-b border-border pb-12">
              <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-12">
                {project.screenshots.desktop && (
                  <div className="overflow-hidden rounded-sm border border-border bg-surface-elevated p-2 sm:col-span-9">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.screenshots.desktop}
                        alt={`${project.name} desktop screenshot`}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 70vw"
                      />
                    </div>
                  </div>
                )}
                {project.screenshots.mobile && (
                  <div className="mx-auto w-48 overflow-hidden rounded-sm border border-border-dark bg-surface-dark p-1.5 sm:col-span-3 sm:w-full">
                    <div className="relative aspect-[9/16] w-full overflow-hidden">
                      <Image
                        src={project.screenshots.mobile}
                        alt={`${project.name} mobile screenshot`}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 50vw, 20vw"
                      />
                    </div>
                  </div>
                )}
              </div>
              {project.screenshots.dashboard && (
                <div className="overflow-hidden rounded-sm border border-border bg-surface-elevated p-2">
                  <p className="px-1 pb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Professional / Operations Portal
                  </p>
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={project.screenshots.dashboard}
                      alt={`${project.name} portal screenshot`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 960px"
                    />
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 12-Part Case Study Sections */}
          <section className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent md:col-span-4">
              01 / Client Background
            </h2>
            <p className="text-base leading-relaxed text-ink md:col-span-8">
              {project.caseStudy.clientBackground}
            </p>
          </section>

          <section className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent md:col-span-4">
              02 / Requirements &amp; Challenges
            </h2>
            <div className="space-y-6 md:col-span-8">
              <div>
                <h3 className="text-sm font-semibold text-ink">
                  Project Requirements
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                  {project.caseStudy.requirements.map((req) => (
                    <li key={req}>&bull; {req}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink">
                  Key Challenges
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                  {project.caseStudy.challenges.map((ch) => (
                    <li key={ch}>&bull; {ch}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent md:col-span-4">
              03 / Strategy &amp; UI/UX Approach
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-ink md:col-span-8">
              <p>{project.caseStudy.strategyAndPlanning}</p>
              <p className="text-ink-muted">{project.caseStudy.uiUxApproach}</p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent md:col-span-4">
              04 / Engineering &amp; Functionalities
            </h2>
            <div className="space-y-5 md:col-span-8">
              <p className="text-base leading-relaxed text-ink">
                {project.caseStudy.developmentImplementation}
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.caseStudy.mainFunctionalities.map((fn) => (
                  <li
                    key={fn}
                    className="border border-border bg-surface-elevated p-3 text-sm text-ink"
                  >
                    {fn}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {project.measurableResults && project.measurableResults.length > 0 && (
            <section className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
              <h2 className="font-mono text-xs uppercase tracking-widest text-accent md:col-span-4">
                05 / Measurable Results
              </h2>
              <ul className="space-y-2 text-base font-medium text-ink md:col-span-8">
                {project.measurableResults.map((res) => (
                  <li key={res}>&bull; {res}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Previous / Next Case Study Navigation */}
          <nav
            aria-label="Case Study Navigation"
            className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2"
          >
            <Link
              href={`/work/${prevProject.slug}`}
              className="group border border-border bg-surface-elevated p-5 transition-colors hover:border-accent"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                &larr; Previous Case Study
              </span>
              <p className="mt-1.5 font-medium text-ink group-hover:text-accent">
                {prevProject.name}
              </p>
            </Link>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group border border-border bg-surface-elevated p-5 text-left transition-colors hover:border-accent sm:text-right"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Next Case Study &rarr;
              </span>
              <p className="mt-1.5 font-medium text-ink group-hover:text-accent">
                {nextProject.name}
              </p>
            </Link>
          </nav>
        </div>
      </article>

      <ContactSection />
    </>
  );
}
