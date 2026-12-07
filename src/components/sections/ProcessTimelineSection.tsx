"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { processStages } from "@/data/process";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProcessTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion } = useDeviceCapability();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !railFillRef.current) return;

      gsap.fromTo(
        railFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-list",
            start: "top 65%",
            end: "bottom 65%",
            scrub: true,
            onUpdate: (self) => {
              const idx = Math.min(
                processStages.length - 1,
                Math.floor(self.progress * processStages.length)
              );
              setActiveIndex((prev) => (prev !== idx ? idx : prev));
            },
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="border-b border-border-dark bg-surface-dark py-20 text-ink-on-dark lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Left Overview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Development Process
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Seven structured stages from discovery to long-term support.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-on-dark-muted">
              Every project follows a clear engineering workflow with defined
              deliverables, staging reviews, and quality checks before launch.
            </p>

            <div className="mt-8 border border-border-dark bg-surface-dark-elevated p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-on-dark-muted">
                Current Stage
              </p>
              <p className="mt-2 font-mono text-xs text-accent">
                Stage {processStages[activeIndex]?.number}
              </p>
              <p className="mt-1 text-lg font-medium text-ink-on-dark">
                {processStages[activeIndex]?.title}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {processStages[activeIndex]?.outputs.map((out) => (
                  <span
                    key={out}
                    className="border border-border-dark bg-surface-dark px-2.5 py-1 font-mono text-[11px] text-ink-on-dark/80"
                  >
                    {out}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/about#process"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink-on-dark underline decoration-border-dark underline-offset-4 transition-colors hover:decoration-accent"
            >
              Read full process &amp; tech stack
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Scroll-Driven Timeline */}
          <div className="process-list relative pl-8 lg:col-span-7">
            {/* Background Rail & Animated Fill */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-px bg-border-dark"
            />
            <div
              ref={railFillRef}
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-px origin-top bg-accent will-change-transform"
              style={{ transform: reducedMotion ? "scaleY(1)" : "scaleY(0)" }}
            />

            <div className="space-y-6">
              {processStages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={stage.number}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`relative border p-6 transition-colors ${
                      isActive
                        ? "border-accent/60 bg-surface-dark-elevated"
                        : "border-border-dark bg-surface-dark-elevated/40 hover:border-border-dark/80"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 transition-colors ${
                        isActive
                          ? "border-accent bg-accent"
                          : "border-border-dark bg-surface-dark"
                      }`}
                    />
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-medium tracking-tight text-ink-on-dark">
                        {stage.title}
                      </h3>
                      <span className="font-mono text-xs text-accent">
                        {stage.number}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-on-dark-muted">
                      {stage.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-border-dark pt-4">
                      {stage.outputs.map((output) => (
                        <span
                          key={output}
                          className="font-mono text-[11px] text-ink-on-dark/75"
                        >
                          &bull; {output}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
