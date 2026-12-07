"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { GenPixelLogo } from "@/components/brand/GenPixelLogo";

export function Footer() {
  const pathname = usePathname();
  const currentYear = 2026;
  const showCtaBanner = pathname !== "/contact";

  return (
    <footer className="border-t border-border-dark bg-surface-dark text-ink-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Final CTA Banner (hidden on /contact to avoid redundancy) */}
        {showCtaBanner && (
          <div className="flex flex-col justify-between gap-8 border-b border-border-dark pb-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-on-dark">
                Ready to Build
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Have a software or web project in mind? Let&apos;s discuss your scope.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${company.name} Home`}>
              <GenPixelLogo variant="dark" size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-on-dark-muted">
              {company.aboutSummary}
            </p>
            <p className="mt-4 font-mono text-xs text-ink-on-dark-muted">
              {company.location}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-on-dark-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {company.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-ink-on-dark/80 transition-colors hover:text-ink-on-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-on-dark-muted">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block py-1 text-ink-on-dark/80 transition-colors hover:text-ink-on-dark"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-on-dark-muted">
              Contact
            </h3>
            <div className="mt-4 text-sm">
              <p className="font-mono text-xs text-ink-on-dark-muted">
                Direct Inquiries
              </p>
              <a
                href={`mailto:${company.contact.email}`}
                className="mt-1.5 block text-ink-on-dark transition-colors hover:text-accent"
              >
                {company.contact.email}
              </a>
              <div className="mt-1 flex flex-wrap gap-x-2 text-ink-on-dark-muted">
                {company.contact.phones.map((num, idx) => (
                  <span key={num} className="inline-flex items-center gap-2">
                    <a
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="transition-colors hover:text-ink-on-dark"
                    >
                      {num}
                    </a>
                    {idx < company.contact.phones.length - 1 && (
                      <span aria-hidden="true">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-8 text-xs text-ink-on-dark-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {company.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy"
              className="inline-flex min-h-[44px] items-center py-2 transition-colors hover:text-ink-on-dark"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[44px] items-center py-2 transition-colors hover:text-ink-on-dark"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
