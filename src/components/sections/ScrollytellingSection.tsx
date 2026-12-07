"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scrollytellingStages } from "@/data/process";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { ScrollytellingStageVisual } from "@/components/sections/ScrollytellingStageVisual";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollytellingSection() {
  const containerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const { ready, reducedMotion, tier } = useDeviceCapability();

  const usePinnedExperience = ready && !reducedMotion && tier === "desktop";

  useGSAP(
    () => {
      if (!usePinnedExperience || !containerRef.current || !stickyRef.current) {
        triggerRef.current = null;
        return;
      }

      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=180%",
        pin: stickyRef.current,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const stageIdx = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
          setActiveStage((prev) => (prev !== stageIdx ? stageIdx : prev));
          if (progressTextRef.current) {
            progressTextRef.current.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
          }
        },
      });

      triggerRef.current = st;
      ScrollTrigger.refresh();
    },
    { scope: containerRef, dependencies: [usePinnedExperience] }
  );

  const handleStageSelect = (idx: number) => {
    setActiveStage(idx);
    const targetProgress = idx * 0.25 + 0.06;
    if (progressTextRef.current) {
      progressTextRef.current.textContent = `${String(Math.round(targetProgress * 100)).padStart(2, "0")}%`;
    }

    const st = triggerRef.current;
    if (st) {
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const currentStage = scrollytellingStages[activeStage] ?? scrollytellingStages[0];

  if (!usePinnedExperience && ready) {
    return (
      <section
        aria-label="How Genpixel Builds Digital Products"
        className="border-b border-border-dark bg-surface-dark bg-architectural-grid-dark py-20 text-ink-on-dark"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Engineering Narrative
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              From problem discovery to scalable production systems.
            </h2>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-b border-border-dark pb-4">
            {scrollytellingStages.map((stage, idx) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`min-h-[44px] rounded-sm px-4 py-2.5 font-mono text-xs transition-colors ${
                  idx === activeStage
                    ? "bg-accent text-white"
                    : "bg-surface-dark-elevated text-ink-on-dark-muted hover:text-ink-on-dark"
                }`}
              >
                {stage.number} · {stage.label.split("—")[1]?.trim()}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                {currentStage.label}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink-on-dark">
                {currentStage.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-on-dark-muted">
                {currentStage.description}
              </p>
              <p className="mt-5 font-mono text-xs text-ink-on-dark/80">
                {currentStage.highlights.join("  ·  ")}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ScrollytellingStageVisual activeStage={activeStage} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Interactive Scrollytelling: How Genpixel Builds"
      className="relative border-b border-border-dark bg-surface-dark bg-architectural-grid-dark text-ink-on-dark"
    >
      <div
        ref={stickyRef}
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-border-dark pb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                {currentStage.label}
              </span>
              <span
                ref={progressTextRef}
                className="font-mono text-xs text-ink-on-dark-muted"
              >
                00%
              </span>
            </div>

            <div className="mt-6 min-h-[180px] lg:mt-8">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink-on-dark sm:text-4xl">
                {currentStage.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-on-dark-muted">
                {currentStage.description}
              </p>

              <p className="mt-6 font-mono text-xs tracking-wide text-ink-on-dark/80">
                {currentStage.highlights.join("  ·  ")}
              </p>
            </div>

            {/* Interactive Stage Switcher */}
            <div className="mt-10 grid grid-cols-4 gap-2.5 border-t border-border-dark pt-5">
              {scrollytellingStages.map((stage, idx) => {
                const isCurrent = idx === activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleStageSelect(idx)}
                    className={`cursor-pointer text-left transition-opacity ${
                      isCurrent ? "opacity-100" : "opacity-45 hover:opacity-85"
                    }`}
                  >
                    <div
                      className={`h-0.5 w-full transition-colors ${
                        isCurrent ? "bg-accent" : "bg-border-dark"
                      }`}
                    />
                    <span className="mt-2 block font-mono text-[11px] uppercase tracking-wider text-ink-on-dark">
                      {stage.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Real-DOM 3D-Perspective Device Stage */}
          <div className="relative flex min-h-[380px] w-full items-center justify-center lg:col-span-7 lg:min-h-[440px]">
            <ScrollytellingStageVisual activeStage={activeStage} />
          </div>
        </div>
      </div>
    </section>
  );
}
