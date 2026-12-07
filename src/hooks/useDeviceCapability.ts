"use client";

import { useState, useEffect } from "react";

export type ViewportTier = "desktop" | "tablet" | "mobile";

export interface DeviceCapability {
  ready: boolean;
  webglSupported: boolean;
  isLowEnd: boolean;
  reducedMotion: boolean;
  tier: ViewportTier;
}

interface StaticHardwareInfo {
  webglSupported: boolean;
  isLowEnd: boolean;
}

let cachedHardwareInfo: StaticHardwareInfo | null = null;

function detectHardwareInfo(): StaticHardwareInfo {
  if (cachedHardwareInfo) {
    return cachedHardwareInfo;
  }

  let webglSupported = false;
  let isSoftwareRenderer = false;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      (window.WebGLRenderingContext &&
        (canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
          canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
          canvas.getContext("webgl2") ||
          canvas.getContext("webgl"))) ||
      null;

    if (gl) {
      webglSupported = true;
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) {
        const renderer = String(
          gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ""
        ).toLowerCase();
        isSoftwareRenderer =
          renderer.includes("swiftshader") ||
          renderer.includes("llvmpipe") ||
          renderer.includes("software adapter") ||
          renderer.includes("microsoft basic render driver");
      }
      // Release context immediately after capability probing
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  } catch {
    webglSupported = false;
  }

  const cores =
    typeof navigator !== "undefined" ? navigator.hardwareConcurrency ?? 4 : 4;
  const memory =
    typeof navigator !== "undefined"
      ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4
      : 4;

  const isLowEnd = isSoftwareRenderer || cores <= 2 || memory <= 2;

  cachedHardwareInfo = { webglSupported, isLowEnd };
  return cachedHardwareInfo;
}

function getViewportTier(width: number): ViewportTier {
  return width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop";
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    ready: false,
    webglSupported: true,
    isLowEnd: false,
    reducedMotion: false,
    tier: "desktop",
  });

  useEffect(() => {
    const hardware = detectHardwareInfo();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const update = () => {
      const nextTier = getViewportTier(window.innerWidth);
      const nextReduced = motionQuery.matches;

      setCapability((prev) => {
        if (
          prev.ready &&
          prev.webglSupported === hardware.webglSupported &&
          prev.isLowEnd === hardware.isLowEnd &&
          prev.reducedMotion === nextReduced &&
          prev.tier === nextTier
        ) {
          return prev;
        }
        return {
          ready: true,
          webglSupported: hardware.webglSupported,
          isLowEnd: hardware.isLowEnd,
          reducedMotion: nextReduced,
          tier: nextTier,
        };
      });
    };

    const handleResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      motionQuery.removeEventListener("change", update);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return capability;
}
