"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { TypewriterText } from "@/components/ui/TypewriterText";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

function HeroFallback() {
  return (
    <div
      aria-label="Layered web and mobile software interface preview"
      className="relative flex h-full w-full items-center justify-center p-4"
    >
      <div className="relative w-full max-w-md">
        <div className="rounded-sm border border-border bg-surface-elevated p-4 shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-border pb-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="ml-2 font-mono text-[10px] text-ink-muted">
              genpixel.studio / architecture
            </span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="h-5 w-3/4 bg-ink" />
            <div className="h-3 w-full bg-surface-muted" />
            <div className="h-3 w-5/6 bg-surface-muted" />
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="h-16 border border-border bg-surface" />
              <div className="h-16 border border-border bg-surface" />
              <div className="h-16 border border-accent/40 bg-accent/5" />
            </div>
          </div>
        </div>
        <div className="absolute -bottom-5 -right-2 w-32 rounded-sm border border-border-dark bg-surface-dark p-3 text-ink-on-dark shadow-lg">
          <div className="h-1 w-8 bg-accent" />
          <div className="mt-3 h-10 rounded-xs bg-surface-dark-elevated" />
          <div className="mt-2 h-2 w-3/4 bg-ink-on-dark/20" />
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const { ready, webglSupported, reducedMotion, tier } = useDeviceCapability();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border bg-surface bg-architectural-grid"
    >
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-center gap-6 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Editorial Copy Column */}
        <div className="relative z-10 lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {company.name} &mdash; Software &amp; Web Engineering
          </p>

          <h1
            aria-label={company.tagline}
            className="mt-7 text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            <TypewriterText
              phrases={[company.tagline, company.altTagline]}
              reducedMotion={reducedMotion}
            />
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {company.heroDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-sm border border-ink/25 bg-surface-elevated px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Explore Our Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-6 text-xs text-ink-muted">
            <div>
              <p className="font-mono uppercase tracking-wider text-ink">Web &amp; SaaS</p>
              <p className="mt-1">Custom platforms &amp; portals</p>
            </div>
            <div>
              <p className="font-mono uppercase tracking-wider text-ink">UI/UX Systems</p>
              <p className="mt-1">Clarity-first interfaces</p>
            </div>
            <div>
              <p className="font-mono uppercase tracking-wider text-ink">SEO &amp; Growth</p>
              <p className="mt-1">Search-ready &amp; supported</p>
            </div>
          </div>
        </div>

        {/* Interactive 3D Composition Column */}
        <div className="relative h-[300px] w-full sm:h-[420px] lg:col-span-6 lg:h-[560px]">
          {!ready ? (
            <HeroFallback />
          ) : (
            <SceneCanvas
              webglSupported={webglSupported}
              tier={tier}
              cameraPosition={[0, 0.15, 6.5]}
              fov={35}
              fallback={<HeroFallback />}
              ariaLabel="Interactive 3D composition showing a desktop web browser, dashboard interface, and mobile application"
            >
              <HeroScene
                scrollProgressRef={scrollProgressRef}
                reducedMotion={reducedMotion}
                tier={tier}
              />
            </SceneCanvas>
          )}
        </div>
      </div>
    </section>
  );
}
