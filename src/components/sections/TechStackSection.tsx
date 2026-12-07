"use client";

import { useState } from "react";
import { techStack } from "@/data/techStack";

const architectureNodes = [
  { id: "frontend", label: "Frontend UI", role: "React.js, Next.js, Vue / Nuxt.js" },
  { id: "backend", label: "Backend & APIs", role: "PHP, Laravel, Node.js, REST" },
  { id: "databases", label: "Data Layer", role: "MySQL, PostgreSQL, Redis" },
  { id: "cloud", label: "Cloud & Edge", role: "Cloudflare Workers, Vercel, AWS" },
];

export function TechStackSection() {
  const [selectedLayer, setSelectedLayer] = useState<string>("frontend");

  return (
    <section
      id="tech-stack"
      className="border-b border-border bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Technology Stack
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Proven technologies selected for reliability and maintainability.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            We choose tools that fit the problem—prioritizing type safety,
            predictable performance, and long-term support over short-lived hype.
          </p>
        </div>

        {/* Interactive System Architecture Strip */}
        <div className="mt-12 border border-border bg-surface-elevated p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              System Architecture Flow
            </span>
            <span className="font-mono text-xs text-accent">
              Select a layer
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {architectureNodes.map((node, idx) => {
              const active = selectedLayer === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedLayer(node.id)}
                  className={`relative border p-4 text-left transition-colors ${
                    active
                      ? "border-accent bg-surface"
                      : "border-border bg-surface-elevated hover:bg-surface-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-accent">
                      0{idx + 1}
                    </span>
                    {idx < architectureNodes.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden font-mono text-xs text-ink-muted lg:inline"
                      >
                        &rarr;
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-base font-medium text-ink">
                    {node.label}
                  </p>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {node.role}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Technology Matrix */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {techStack.map((group, idx) => {
            const isHighlighted = group.id === selectedLayer;
            const isLastOddDesktop =
              idx === techStack.length - 1 && techStack.length % 3 === 1;
            const isLastOddTablet =
              idx === techStack.length - 1 && techStack.length % 2 === 1;

            return (
              <div
                key={group.id}
                onClick={() => setSelectedLayer(group.id)}
                className={`cursor-pointer border p-6 transition-colors ${
                  isHighlighted
                    ? "border-accent bg-surface ring-1 ring-inset ring-accent/35"
                    : "border-border bg-surface-elevated"
                } ${isLastOddTablet ? "md:col-span-2" : ""} ${
                  isLastOddDesktop ? "lg:col-span-3" : "lg:col-span-1"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`text-base font-semibold tracking-tight ${
                      isHighlighted ? "text-accent" : "text-ink"
                    }`}
                  >
                    {group.label}
                  </h3>
                  {isHighlighted && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Selected
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`border px-2.5 py-1 font-mono text-xs text-ink ${
                        isHighlighted
                          ? "border-accent/30 bg-surface-elevated"
                          : "border-border bg-surface"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
