"use client";

import React, { Component, ReactNode, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import type { ViewportTier } from "@/hooks/useDeviceCapability";

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
  webglSupported: boolean;
  tier: ViewportTier;
  reducedMotion?: boolean;
  isLowEnd?: boolean;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  ariaLabel?: string;
}

export function SceneCanvas({
  children,
  fallback,
  webglSupported,
  tier,
  reducedMotion = false,
  isLowEnd = false,
  cameraPosition = [0, 0.3, 6.2],
  fov = 38,
  className = "h-full w-full",
  ariaLabel = "Interactive 3D software architecture scene",
}: SceneCanvasProps) {
  const [contextLost, setContextLost] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglSupported || contextLost || reducedMotion || isLowEnd) {
    return <>{fallback}</>;
  }

  const maxDpr = tier === "desktop" ? 1.75 : 1.25;

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div
        ref={containerRef}
        className={className}
        role="img"
        aria-label={ariaLabel}
      >
        <Canvas
          frameloop={isInView ? "always" : "demand"}
          dpr={[1, maxDpr]}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 50 }}
          gl={{
            antialias: tier !== "mobile",
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            dom.addEventListener(
              "webglcontextlost",
              (event) => {
                event.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          {children}
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
