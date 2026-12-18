"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

const filterOptions = [
  { id: "all", label: "All Projects" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "saas", label: "SaaS & Web Apps" },
  { id: "websites", label: "Websites" },
] as const;

type FilterId = (typeof filterOptions)[number]["id"];

interface FeaturedWorkSectionProps {
  featuredSlugs?: string[];
  showFilters?: boolean;
}

export function FeaturedWorkSection({
  featuredSlugs,
  showFilters = false,
}: FeaturedWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const baseProjects = featuredSlugs
    ? projects.filter((p) => featuredSlugs.includes(p.slug))
    : projects;

  const visibleProjects =
    !showFilters || activeFilter === "all"
      ? baseProjects
      : baseProjects.filter((p) => {
          if (activeFilter === "ecommerce") return p.category.includes("E-Commerce");
          if (activeFilter === "saas")
            return p.category.includes("SaaS") || p.category.includes("Web Application");
          return p.category.includes("Website");
        });
  return (
    <section
      id="work"
      className="border-b border-border bg-surface-muted/45 py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Case studies structured around real engineering problems.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
          >
            Browse all projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {showFilters && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const active = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-sm border px-4 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-surface-elevated text-ink-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-16">
          {visibleProjects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 items-center gap-8 border border-border bg-surface-elevated p-4 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Device Mockup Frame */}
                <div
                  className={`relative ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  } lg:col-span-7`}
                >
                  <div className="group relative overflow-hidden border border-border bg-surface p-3 sm:p-8">
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                        <span className="h-2.5 w-2.5 rounded-full bg-border" />
                        <span className="h-2.5 w-2.5 rounded-full bg-border" />
                      </div>
                      <span className="truncate font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        {project.category}
                      </span>
                    </div>

                    {/* Desktop & Mobile Preview Composition */}
                    <div className="mt-5 grid grid-cols-12 items-end gap-2.5 sm:gap-4">
                      <div className="col-span-8 border border-border bg-surface-elevated p-1.5 transition-transform duration-300 group-hover:-translate-y-1 sm:col-span-9 sm:p-2.5">
                        {project.screenshots.desktop ? (
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <Image
                              src={project.screenshots.desktop}
                              alt={`${project.name} desktop preview`}
                              fill
                              className="object-cover object-top"
                              sizes="(max-width: 1024px) 100vw, 45vw"
                            />
                          </div>
                        ) : (
                          <div className="flex aspect-[16/10] flex-col justify-between bg-surface-dark p-4 text-ink-on-dark">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                                Desktop Interface Slot
                              </span>
                              <span className="font-mono text-[10px] text-ink-on-dark-muted">
                                16:10
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium">{project.name}</p>
                              <p className="mt-1 text-xs text-ink-on-dark-muted">
                                Add screenshot in public/projects/
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="col-span-4 border border-border-dark bg-surface-dark p-1 text-ink-on-dark transition-transform duration-300 group-hover:translate-y-0.5 sm:col-span-3 sm:p-1.5">
                        {project.screenshots.mobile ? (
                          <div className="relative aspect-[9/16] w-full overflow-hidden">
                            <Image
                              src={project.screenshots.mobile}
                              alt={`${project.name} mobile preview`}
                              fill
                              className="object-cover object-top"
                              sizes="(max-width: 1024px) 30vw, 15vw"
                            />
                          </div>
                        ) : (
                          <div className="flex aspect-[9/16] flex-col justify-between bg-surface-dark-elevated p-2">
                            <span className="h-1 w-6 bg-accent" />
                            <span className="font-mono text-[9px] text-ink-on-dark-muted">
                              Mobile UI
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Case Study Summary Column */}
                <div
                  className={`${
                    isEven ? "lg:order-2" : "lg:order-1"
                  } lg:col-span-5`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
                      {String(index + 1).padStart(2, "0")} / {project.industry}
                    </span>
                    {project.isPlaceholder && (
                      <span className="border border-border bg-surface-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Template Slot
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {project.shortDescription}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Our Contribution
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink">
                        {project.contribution}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        Stack
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent hover:text-white"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
