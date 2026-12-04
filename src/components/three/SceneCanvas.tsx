"use client";

import React, { Component, ReactNode, useState } from "react";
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
  cameraPosition = [0, 0.3, 6.2],
  fov = 38,
  className = "h-full w-full",
  ariaLabel = "Interactive 3D software architecture scene",
}: SceneCanvasProps) {
  const [contextLost, setContextLost] = useState(false);

  if (!webglSupported || contextLost) {
    return <>{fallback}</>;
  }

  const maxDpr = tier === "desktop" ? 1.5 : 1.2;

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className={className} role="img" aria-label={ariaLabel}>
        <Canvas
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
