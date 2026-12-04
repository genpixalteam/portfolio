"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";

interface FormErrors {
  fullName?: string[];
  workEmail?: string[];
  companyName?: string[];
  serviceRequired?: string[];
  timeline?: string[];
  projectDescription?: string[];
}

export function ContactSection() {
  const [formState, setFormState] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    serviceRequired: services[0]?.title ?? "",
    budget: "",
    timeline: "1–3 Months",
    projectDescription: "",
    websiteTrap: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "unconfigured" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (response.status === 501 && data.backendConfigured === false) {
        setStatus("unconfigured");
        setStatusMessage(data.message);
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setErrors(data.errors ?? {});
        setStatusMessage(data.message ?? "Please review the form fields.");
        return;
      }

      setStatus("success");
      setStatusMessage(data.message);
      setFormState({
        fullName: "",
        workEmail: "",
        companyName: "",
        serviceRequired: services[0]?.title ?? "",
        budget: "",
        timeline: "1–3 Months",
        projectDescription: "",
        websiteTrap: "",
      });
    } catch {
      setStatus("error");
      setStatusMessage("Network error while validating your inquiry.");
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
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Have a Project in Mind? Let&apos;s Build It.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Tell us about your business, your requirements, and what you&apos;re
            looking to build. Let&apos;s explore how we can turn your idea into
            a working digital solution.
          </p>

          <div className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Business Email {company.contact.isPlaceholder ? "(Placeholder)" : ""}
              </p>
              <p className="mt-1 font-medium text-ink">{company.contact.email}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Contact Number {company.contact.isPlaceholder ? "(Placeholder)" : ""}
              </p>
              <p className="mt-1 font-medium text-ink">{company.contact.phone}</p>
            </div>
            <div className="border border-border bg-surface-elevated p-4 text-xs leading-relaxed text-ink-muted">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p>
                  <strong className="font-medium text-ink">
                    Integration Notice:
                  </strong>{" "}
                  This inquiry form includes full field validation and API
                  scaffolding, but no email/CRM backend is connected yet.
                </p>
              </div>
            </div>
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
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  placeholder="Alex Morgan"
                />
                {errors.fullName?.[0] && (
                  <p className="mt-1 text-xs text-accent">{errors.fullName[0]}</p>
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
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  placeholder="alex@company.com"
                />
                {errors.workEmail?.[0] && (
                  <p className="mt-1 text-xs text-accent">{errors.workEmail[0]}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="companyName"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Company / Business Name *
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  required
                  value={formState.companyName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, companyName: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.companyName)}
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  placeholder="Acme Operations Ltd."
                />
                {errors.companyName?.[0] && (
                  <p className="mt-1 text-xs text-accent">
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
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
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
                  htmlFor="budget"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Project Budget (Optional)
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formState.budget}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, budget: e.target.value }))
                  }
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="">Prefer to discuss</option>
                  <option value="$5k - $15k">$5,000 – $15,000</option>
                  <option value="$15k - $35k">$15,000 – $35,000</option>
                  <option value="$35k+">$35,000+</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="timeline"
                  className="block font-mono text-xs uppercase tracking-wider text-ink"
                >
                  Expected Timeline *
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formState.timeline}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, timeline: e.target.value }))
                  }
                  className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="Immediate (< 1 Month)">Immediate (&lt; 1 Month)</option>
                  <option value="1–3 Months">1–3 Months</option>
                  <option value="3–6 Months">3–6 Months</option>
                  <option value="Flexible">Flexible</option>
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
                className="mt-2 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                placeholder="Briefly describe your goals, key users, and core features..."
              />
              {errors.projectDescription?.[0] && (
                <p className="mt-1 text-xs text-accent">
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
                      : "border-accent/40 bg-accent/10 text-ink"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                ) : status === "unconfigured" ? (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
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
                  Validating...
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
