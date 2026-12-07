"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GOOGLE_SCRIPT_URL, isGoogleScriptConfigured } from "@/config/leads";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { type FormErrors, inquirySchema } from "@/lib/contact-schema";

interface ContactSectionProps {
  headingAs?: "h1" | "h2";
}

function ContactSectionInner({ headingAs = "h2" }: ContactSectionProps) {
  const Heading = headingAs;
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const matchedService = services.find((s) => s.slug === serviceParam)?.title;

  const [formState, setFormState] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    serviceRequired: matchedService ?? services[0]?.title ?? "",
    budgetRange: "",
    timeline: "",
    projectDescription: "",
    websiteTrap: "",
  });

  const [prevMatchedService, setPrevMatchedService] = useState(matchedService);
  if (matchedService && matchedService !== prevMatchedService) {
    setPrevMatchedService(matchedService);
    setFormState((s) => ({ ...s, serviceRequired: matchedService }));
  }

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "unconfigured" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const isSubmittingRef = useRef(false);
  const formLoadedAtRef = useRef<number>(0);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate submissions from rapid repeated clicks
    if (isSubmittingRef.current) {
      return;
    }

    setErrors({});
    setStatusMessage("");

    // Client-side Zod validation (mirrors original API validation rules)
    const parsed = inquirySchema.safeParse(formState);
    if (!parsed.success) {
      setStatus("error");
      setErrors(parsed.error.flatten().fieldErrors);
      setStatusMessage("Please check the highlighted fields.");
      return;
    }

    // Honeypot & minimum interaction time spam check
    if (
      parsed.data.websiteTrap ||
      (formLoadedAtRef.current > 0 && Date.now() - formLoadedAtRef.current < 1500)
    ) {
      setStatus("error");
      setStatusMessage("Invalid submission. Please try again.");
      return;
    }

    if (!isGoogleScriptConfigured()) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "ContactSection: NEXT_PUBLIC_GOOGLE_SCRIPT_URL is not configured (see GOOGLE_SHEETS_SETUP.md)."
        );
      }
      setStatus("unconfigured");
      setStatusMessage(
        `The inquiry form is temporarily unavailable. Please email us directly at ${company.contact.email}.`
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus("submitting");

    const submissionId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    try {
      // Use text/plain to avoid a CORS preflight OPTIONS request, which Google Apps Script does not support.
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ...parsed.data,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
          submissionId,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok || !data?.ok) {
        setStatus("error");
        if (data?.errors) {
          setErrors(data.errors);
        }
        setStatusMessage(
          data?.message ?? "Unable to submit your inquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        data.message ?? "Inquiry received. We will respond within one business day."
      );
      setFormState({
        fullName: "",
        workEmail: "",
        companyName: "",
        serviceRequired: services[0]?.title ?? "",
        budgetRange: "",
        timeline: "",
        projectDescription: "",
        websiteTrap: "",
      });
      formLoadedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network error while submitting your inquiry. Please check your connection and try again."
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="bg-surface-muted/35 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Start a Project
          </p>
          <Heading className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Have a project in mind? Let&apos;s build it.
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Tell us about your business, your requirements, and what you&apos;re
            looking to build. Let&apos;s explore how we can turn your idea into
            a working digital solution.
          </p>

          <div className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Business Email {company.contact.isPlaceholder ? "(Placeholder)" : ""}
                </p>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="mt-1 inline-block font-medium text-ink transition-colors hover:text-accent"
                >
                  {company.contact.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Contact Number {company.contact.isPlaceholder ? "(Placeholder)" : ""}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2 font-medium text-ink">
                  {company.contact.phones.map((num, idx) => (
                    <span key={num} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:${num.replace(/\s+/g, "")}`}
                        className="transition-colors hover:text-accent"
                      >
                        {num}
                      </a>
                      {idx < company.contact.phones.length - 1 && (
                        <span aria-hidden="true" className="text-ink-muted">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Response Time
                </p>
                <p className="mt-1 font-medium text-ink">
                  Within 1 business day
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              What Happens Next
            </p>
            <ol className="mt-3 space-y-2.5 text-sm text-ink-muted">
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-accent">01</span>
                <span>We review your scope within 24 hours.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-accent">02</span>
                <span>30-minute direct technical discovery call.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs text-accent">03</span>
                <span>Written milestone plan &amp; transparent estimate.</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Right Inquiry Form */}
        <div className="border border-border bg-surface-elevated p-6 sm:p-10 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="websiteTrap">Website</label>
              <input
                id="websiteTrap"
                name="websiteTrap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formState.websiteTrap}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, websiteTrap: e.target.value }))
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, fullName: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName?.[0] ? "fullName-error" : undefined}
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                  placeholder="Alex Morgan"
                />
                {errors.fullName?.[0] && (
                  <p id="fullName-error" className="mt-1 text-xs text-error">
                    {errors.fullName[0]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="workEmail"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Work Email *
                </label>
                <input
                  id="workEmail"
                  name="workEmail"
                  type="email"
                  required
                  value={formState.workEmail}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, workEmail: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.workEmail)}
                  aria-describedby={errors.workEmail?.[0] ? "workEmail-error" : undefined}
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                  placeholder="alex@company.com"
                />
                {errors.workEmail?.[0] && (
                  <p id="workEmail-error" className="mt-1 text-xs text-error">
                    {errors.workEmail[0]}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="companyName"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Company / Business Name <span className="text-ink-muted">(Optional)</span>
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={formState.companyName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, companyName: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.companyName)}
                  aria-describedby={errors.companyName?.[0] ? "companyName-error" : undefined}
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                  placeholder="Acme Operations Ltd."
                />
                {errors.companyName?.[0] && (
                  <p id="companyName-error" className="mt-1 text-xs text-error">
                    {errors.companyName[0]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="serviceRequired"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Service Required *
                </label>
                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  value={formState.serviceRequired}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      serviceRequired: e.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                >
                  {services.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="budgetRange"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Estimated Budget <span className="text-ink-muted">(Optional)</span>
                </label>
                <select
                  id="budgetRange"
                  name="budgetRange"
                  value={formState.budgetRange}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, budgetRange: e.target.value }))
                  }
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                >
                  <option value="">Not sure yet</option>
                  <option value="Under $2,500">Under $2,500</option>
                  <option value="$2,500 – $7,500">$2,500 – $7,500</option>
                  <option value="$7,500 – $15,000">$7,500 – $15,000</option>
                  <option value="$15,000+">$15,000+</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="timeline"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Target Timeline <span className="text-ink-muted">(Optional)</span>
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formState.timeline}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, timeline: e.target.value }))
                  }
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
                >
                  <option value="">Flexible</option>
                  <option value="ASAP (2–4 weeks)">ASAP (2–4 weeks)</option>
                  <option value="1–2 months">1–2 months</option>
                  <option value="3+ months">3+ months</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="projectDescription"
                className="block font-mono text-xs uppercase tracking-wider text-ink"
              >
                Project Description *
              </label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                rows={4}
                required
                value={formState.projectDescription}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    projectDescription: e.target.value,
                  }))
                }
                aria-invalid={Boolean(errors.projectDescription)}
                aria-describedby={
                  errors.projectDescription?.[0] ? "projectDescription-error" : undefined
                }
                className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                placeholder="Briefly describe your goals, key users, and core features..."
              />
              {errors.projectDescription?.[0] && (
                <p id="projectDescription-error" className="mt-1 text-xs text-error">
                  {errors.projectDescription[0]}
                </p>
              )}
            </div>

            {statusMessage && (
              <div
                role="status"
                className={`flex items-start gap-2.5 border p-4 text-sm ${
                  status === "success"
                    ? "border-emerald-700/30 bg-emerald-50 text-emerald-950"
                    : status === "unconfigured"
                      ? "border-amber-700/30 bg-amber-50 text-amber-950"
                      : "border-error/40 bg-error-surface text-error"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                ) : status === "unconfigured" ? (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-error" />
                )}
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60 sm:w-auto"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending inquiry...
                </>
              ) : (
                <>
                  Send Project Inquiry
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function ContactSection(props: ContactSectionProps) {
  return (
    <Suspense fallback={null}>
      <ContactSectionInner {...props} />
    </Suspense>
  );
}
