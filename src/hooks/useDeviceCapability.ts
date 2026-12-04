"use client";

import { useState, useEffect } from "react";

export type ViewportTier = "desktop" | "tablet" | "mobile";

export interface DeviceCapability {
  ready: boolean;
  webglSupported: boolean;
  reducedMotion: boolean;
  tier: ViewportTier;
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    ready: false,
    webglSupported: true,
    reducedMotion: false,
    tier: "desktop",
  });

  useEffect(() => {
    const checkWebGL = (): boolean => {
      try {
        const canvas = document.createElement("canvas");
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext("webgl2") || canvas.getContext("webgl"))
        );
      } catch {
        return false;
      }
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const width = window.innerWidth;
      const tier: ViewportTier =
        width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop";

      setCapability({
        ready: true,
        webglSupported: checkWebGL(),
        reducedMotion: motionQuery.matches,
        tier,
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return capability;
}
