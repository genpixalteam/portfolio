"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { trackViewService } from "@/lib/analytics";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] ?? services[0];

  return (
    <section
      id="services"
      className="border-b border-border bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              End-to-end digital engineering, structured around business outcomes.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
          >
            View all service details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile & Tablet Inline Accordion (< lg) */}
        <div className="mt-10 divide-y divide-border border-y border-border lg:hidden">
          {services.map((service, idx) => {
            const isOpen = idx === activeIndex;
            return (
              <div key={service.slug}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-service-panel-${service.slug}`}
                  onClick={() => {
                    const nextOpen = !isOpen;
                    setActiveIndex(nextOpen ? idx : -1);
                    if (nextOpen) {
                      trackViewService({
                        serviceName: service.title,
                        serviceSlug: service.slug,
                        viewSource: "home_tab",
                      });
                    }
                  }}
                  className="flex w-full items-center justify-between gap-4 px-2 py-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent">
                      {service.code}
                    </span>
                    <ServiceIcon type={service.visualType} className="h-4 w-4 text-ink-muted" />
                    <span className="text-base font-medium text-ink">
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`mobile-service-panel-${service.slug}`}
                    className="space-y-4 border-t border-border bg-surface-elevated p-5"
                  >
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {service.summary}
                    </p>
                    <p className="border-l-2 border-accent pl-3 text-sm font-medium text-ink">
                      {service.businessBenefit}
                    </p>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {service.offerings.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-ink">
                          <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-accent hover:text-white"
                      >
                        Explore {service.shortTitle}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop Asymmetric Split Index + Active Detail Panel (lg+) */}
        <div className="mt-12 hidden grid-cols-12 gap-12 lg:grid">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex flex-col divide-y divide-border border-y border-border lg:col-span-5"
          >
            {services.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.slug}
                  id={`service-tab-${service.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="service-detail-panel"
                  onClick={() => {
                    setActiveIndex(idx);
                    trackViewService({
                      serviceName: service.title,
                      serviceSlug: service.slug,
                      viewSource: "home_tab",
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                      e.preventDefault();
                      setActiveIndex((idx + 1) % services.length);
                    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      setActiveIndex((idx - 1 + services.length) % services.length);
                    } else if (e.key === "Home") {
                      e.preventDefault();
                      setActiveIndex(0);
                    } else if (e.key === "End") {
                      e.preventDefault();
                      setActiveIndex(services.length - 1);
                    }
                  }}
                  className={`group flex items-center justify-between px-3 py-5 text-left transition-colors ${
                    isSelected
                      ? "bg-surface-elevated"
                      : "hover:bg-surface-muted/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-accent" : "text-ink-muted"
                      }`}
                    >
                      {service.code}
                    </span>
                    <ServiceIcon
                      type={service.visualType}
                      className={`h-4 w-4 ${isSelected ? "text-accent" : "text-ink-muted"}`}
                    />
                    <span className="text-lg font-medium tracking-tight text-ink">
                      {service.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`font-mono text-xs transition-colors ${
                      isSelected ? "text-accent" : "text-transparent group-hover:text-ink-muted"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="service-detail-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeService.slug}`}
            className="flex flex-col justify-between border border-border bg-surface-elevated p-10 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  Service {activeService.code}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  {activeService.idealFor}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {activeService.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {activeService.summary}
              </p>

              <div className="mt-6 border-l-2 border-accent bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Business Value
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {activeService.businessBenefit}
                </p>
              </div>

              <div className="mt-8">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  What We Build
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeService.offerings.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-ink"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent hover:text-white"
              >
                Explore {activeService.shortTitle}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/contact?service=${activeService.slug}`}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Discuss a project &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
