"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useMemo, useRef, useState } from "react";
import { GenPixelLogo } from "@/components/brand/GenPixelLogo";
import { GOOGLE_SCRIPT_URL, isGoogleScriptConfigured } from "@/config/leads";
import { services } from "@/data/services";
import { inquirySchema } from "@/lib/contact-schema";
import {
  trackFormStart,
  trackFormSubmit,
  trackGenerateLead,
} from "@/lib/analytics";
import { FormattedMessage } from "./FormattedMessage";

const STARTER_PROMPTS = [
  "What services does GenPixel offer?",
  "Show me your e-commerce case studies",
  "How long does building an MVP take?",
  "How do you estimate project pricing?",
];

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";

function extractMessageText(message: UIMessage): string {
  if (Array.isArray(message.parts)) {
    return message.parts
      .filter(
        (p): p is { type: "text"; text: string } =>
          p.type === "text" && typeof p.text === "string",
      )
      .map((p) => p.text)
      .join("");
  }
  return "";
}

function formatChatError(rawMessage: string | undefined): string {
  if (!rawMessage) return "Unable to reach the assistant right now.";
  try {
    const parsed = JSON.parse(rawMessage) as { error?: string };
    if (typeof parsed.error === "string" && parsed.error.trim()) {
      return parsed.error;
    }
  } catch {
    // Not JSON, return raw string
  }
  return rawMessage;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | undefined>(undefined);
  const [showLeadForm, setShowLeadForm] = useState(false);

  // Lead mini-form state
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadBrief, setLeadBrief] = useState("");
  const [leadService, setLeadService] = useState(services[0]?.title ?? "Website Development");
  const [leadStatus, setLeadStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [leadError, setLeadError] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const hasStartedLeadFormRef = useRef(false);

  const handleLeadFormStart = () => {
    if (hasStartedLeadFormRef.current) return;
    hasStartedLeadFormRef.current = true;
    trackFormStart({
      formType: "chatbot_lead_form",
      serviceSelected: leadService,
    });
  };

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
      }),
    [],
  );

  const { messages, sendMessage, status, error, setMessages, clearError } = useChat({
    transport,
  });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status, showLeadForm]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Render Cloudflare Turnstile widget when drawer opens and site key is configured
  useEffect(() => {
    if (!isOpen || !TURNSTILE_SITE_KEY || !turnstileRef.current) return;
    const win = window as unknown as {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: { sitekey: string; callback: (token: string) => void; theme?: string },
        ) => string;
        remove: (id: string) => void;
      };
    };
    if (!win.turnstile) return;

    const widgetId = win.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "light",
      callback: (token: string) => setTurnstileToken(token),
    });

    return () => {
      win.turnstile?.remove(widgetId);
    };
  }, [isOpen]);

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    clearError();
    setInput("");
    await sendMessage({ text: trimmed }, { body: { turnstileToken } });
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError("");

    const parsed = inquirySchema.safeParse({
      fullName: leadName,
      workEmail: leadEmail,
      companyName: "",
      serviceRequired: leadService,
      projectDescription: leadBrief,
      websiteTrap: "",
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Please check your details.";
      setLeadStatus("error");
      setLeadError(firstIssue);
      return;
    }

    if (!isGoogleScriptConfigured()) {
      setLeadStatus("error");
      setLeadError("Lead form is not configured yet. Please use the Contact page.");
      return;
    }

    if (leadStatus === "submitting") return;

    setLeadStatus("submitting");
    trackFormSubmit({
      formType: "chatbot_lead_form",
      serviceSelected: parsed.data.serviceRequired,
    });
    try {
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ...parsed.data,
          companyName: parsed.data.companyName || "Via AI Chatbot",
          pageUrl: `${window.location.href} (AI Chatbot)`,
          submissionId: crypto.randomUUID(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !data?.ok) {
        throw new Error(data?.message ?? "Submission failed");
      }
      setLeadStatus("success");
      trackGenerateLead({
        formType: "chatbot_lead_form",
        leadSource: "ai_chatbot",
        serviceSelected: parsed.data.serviceRequired,
      });
      hasStartedLeadFormRef.current = false;
      setLeadName("");
      setLeadEmail("");
      setLeadBrief("");
    } catch (err) {
      setLeadStatus("error");
      setLeadError(
        err instanceof Error && err.message
          ? err.message
          : "Could not send inquiry right now. Please try the Contact page.",
      );
    }
  };

  return (
    <>
      {TURNSTILE_SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="lazyOnload"
        />
      ) : null}

      {/* Floating Launcher */}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {isOpen && (
          <section
            role="dialog"
            aria-label="GenPixel AI Assistant"
            className="flex h-[min(540px,calc(100dvh-6.5rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-sm border border-border bg-surface-elevated shadow-xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-border-dark bg-surface-dark px-4 py-3 text-ink-on-dark">
              <div className="flex items-center gap-2.5">
                <GenPixelLogo variant="dark" showWordmark={false} size="sm" />
                <div>
                  <h2 className="text-sm font-semibold leading-tight">GenPixel Assistant</h2>
                  <p className="font-mono text-[11px] text-ink-on-dark-muted">
                    Services, case studies &amp; scoping
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      clearError();
                      setShowLeadForm(false);
                    }}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    className="rounded-sm p-1.5 text-ink-on-dark-muted transition-colors hover:bg-surface-dark-elevated hover:text-ink-on-dark"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="rounded-sm p-1.5 text-ink-on-dark-muted transition-colors hover:bg-surface-dark-elevated hover:text-ink-on-dark"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm">
              {messages.length === 0 ? (
                <div className="space-y-3 pt-1">
                  <div className="rounded-md border border-border bg-surface p-3 text-ink">
                    <p className="font-medium">Hi! I&apos;m GenPixel&apos;s engineering assistant.</p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Ask me about our web apps, e-commerce platforms, delivered case studies, or
                      how we scope new projects.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Suggested questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => handleSend(prompt)}
                          className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-left text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const text = extractMessageText(msg);
                  if (!text) return null;
                  const isUser = msg.role === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-lg px-3 py-2 text-[13px] leading-relaxed ${
                          isUser
                            ? "whitespace-pre-wrap bg-accent text-white"
                            : "border border-border bg-surface text-ink"
                        }`}
                      >
                        {isUser ? text : <FormattedMessage text={text} />}
                      </div>
                    </div>
                  );
                })
              )}

              {status === "submitted" && (
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
               <span>Thinking and preparing your answer…</span>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 rounded-md border border-error/30 bg-error-surface p-2.5 text-xs text-error">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <p>{formatChatError(error.message)}</p>
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="mt-1 inline-block font-medium underline"
                    >
                      Go to Contact page →
                    </Link>
                  </div>
                </div>
              )}

              {/* Inline Discovery Call Lead Capture */}
              {showLeadForm && (
                <form
                  onSubmit={handleLeadSubmit}
                  onFocusCapture={handleLeadFormStart}
                  className="space-y-2.5 rounded-md border border-border bg-surface p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-ink">
                      Request a Discovery Call
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowLeadForm(false)}
                      className="text-xs text-ink-muted hover:text-ink"
                    >
                      Cancel
                    </button>
                  </div>

                  {leadStatus === "success" ? (
                    <div className="flex items-center gap-2 text-xs text-accent">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Received! Our engineers will reply within 24 hours.</span>
                    </div>
                  ) : (
                    <>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="w-full rounded border border-border bg-surface-elevated px-2.5 py-1.5 text-base text-ink focus:border-accent focus:outline-none sm:text-xs"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Work email"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        className="w-full rounded border border-border bg-surface-elevated px-2.5 py-1.5 text-base text-ink focus:border-accent focus:outline-none sm:text-xs"
                      />
                      <select
                        value={leadService}
                        onChange={(e) => setLeadService(e.target.value)}
                        className="w-full rounded border border-border bg-surface-elevated px-2.5 py-1.5 text-base text-ink focus:border-accent focus:outline-none sm:text-xs"
                      >
                        {services.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <textarea
                        rows={2}
                        required
                        placeholder="Brief project requirements (min 15 chars)..."
                        value={leadBrief}
                        onChange={(e) => setLeadBrief(e.target.value)}
                        className="w-full rounded border border-border bg-surface-elevated px-2.5 py-1.5 text-base text-ink focus:border-accent focus:outline-none sm:text-xs"
                      />
                      {leadError && <p className="text-[11px] text-error">{leadError}</p>}
                      <button
                        type="submit"
                        disabled={leadStatus === "submitting"}
                        className="flex w-full items-center justify-center gap-1.5 rounded bg-accent px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
                      >
                        {leadStatus === "submitting" ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          "Send Inquiry"
                        )}
                      </button>
                    </>
                  )}
                </form>
              )}

              <div ref={messagesEndRef} />
            </div>

            {TURNSTILE_SITE_KEY && (
              <div ref={turnstileRef} className="px-4 pb-1" />
            )}

            {/* Quick CTA bar + Input */}
            <div className="border-t border-border bg-surface-elevated p-3">
              <div className="mb-2 flex items-center justify-between text-[11px] text-ink-muted">
                <button
                  type="button"
                  onClick={() => setShowLeadForm((v) => !v)}
                  className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                >
                  <Calendar className="h-3 w-3" />
                  <span>{showLeadForm ? "Hide inquiry form" : "Book a Discovery Call"}</span>
                </button>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-ink hover:underline"
                >
                  Full Contact Form
                </Link>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  maxLength={500}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about our services or projects..."
                  disabled={isBusy}
                  className="flex-1 rounded-md border border-border bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none disabled:opacity-60 sm:text-xs"
                />
                <button
                  type="submit"
                  disabled={isBusy || !input.trim()}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
                >
                  {isBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                </button>
              </form>
            </div>
          </section>
        )}

        <div className="group relative flex items-center gap-2.5">
          {!isOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none translate-x-1 whitespace-nowrap rounded-sm border border-border-dark bg-surface-dark px-3 py-1.5 text-xs font-medium text-ink-on-dark opacity-0 shadow-md transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
            >
              Ask GenPixel
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close GenPixel Assistant" : "Open GenPixel Assistant"}
            className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-border-dark bg-surface-dark p-0 leading-none text-ink-on-dark shadow-[0_6px_20px_rgba(16,21,18,0.28)] transition-all duration-150 hover:scale-105 hover:border-accent-on-dark hover:bg-surface-dark-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isOpen ? (
              <X className="h-5 w-5 text-ink-on-dark-muted transition-colors group-hover:text-ink-on-dark" />
            ) : (
              <span className="inline-flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                <GenPixelLogo variant="dark" showWordmark={false} size="sm" />
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
