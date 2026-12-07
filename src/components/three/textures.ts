"use client";

import * as THREE from "three";
import type { ViewportTier } from "@/hooks/useDeviceCapability";

export type UITextureVariant = "browser" | "dashboard" | "mobile" | "wireframe";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Generates high-resolution (2K) dark-mode-native CanvasTextures
 * for realistic software interfaces inside 3D hardware mockups.
 */
export function createUITexture(
  variant: UITextureVariant,
  tier: ViewportTier = "desktop"
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  const isMobile = variant === "mobile";
  const baseWidth = isMobile ? 1024 : 2048;
  const baseHeight = isMobile ? 2048 : 1280;
  const scale = tier === "desktop" ? 1 : 0.75;

  canvas.width = Math.round(baseWidth * scale);
  canvas.height = Math.round(baseHeight * scale);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  ctx.scale(scale, scale);

  const w = baseWidth;
  const h = baseHeight;
  const sans = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  if (variant === "wireframe") {
    // Architectural System Blueprint on Dark Obsidian
    ctx.fillStyle = "#0F1012";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(244, 243, 238, 0.05)";
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Header bar
    drawRoundedRect(ctx, 88, 72, w - 176, 108, 10);
    ctx.fillStyle = "#17181B";
    ctx.fill();
    ctx.strokeStyle = "#059669";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#059669";
    ctx.font = `600 26px ${mono}`;
    ctx.fillText("01 / INFORMATION ARCHITECTURE & NAVIGATION SHELL", 128, 136);

    // Main content columns
    drawRoundedRect(ctx, 88, 220, 1140, 560, 10);
    ctx.fillStyle = "#141518";
    ctx.fill();
    ctx.strokeStyle = "rgba(244, 243, 238, 0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#F4F3EE";
    ctx.font = `600 26px ${mono}`;
    ctx.fillText("02 / CORE USER WORKFLOWS & INTERACTION", 128, 282);

    ctx.fillStyle = "rgba(244, 243, 238, 0.12)";
    ctx.fillRect(128, 332, 680, 32);
    ctx.fillRect(128, 388, 540, 22);
    ctx.fillStyle = "#059669";
    drawRoundedRect(ctx, 128, 460, 240, 64, 6);
    ctx.fill();

    drawRoundedRect(ctx, 1268, 220, 692, 560, 10);
    ctx.fillStyle = "#141518";
    ctx.fill();
    ctx.strokeStyle = "rgba(244, 243, 238, 0.28)";
    ctx.stroke();
    ctx.fillStyle = "#F4F3EE";
    ctx.fillText("03 / DATA & STATE LAYER", 1308, 282);

    // Bottom modules
    drawRoundedRect(ctx, 88, 820, w - 176, 360, 10);
    ctx.fillStyle = "#141518";
    ctx.fill();
    ctx.strokeStyle = "rgba(244, 243, 238, 0.2)";
    ctx.stroke();
    ctx.fillStyle = "#9A9990";
    ctx.fillText("04 / RESPONSIVE COMPONENT SYSTEM", 128, 882);
  } else if (variant === "browser") {
    // Warm Stone & Forest Emerald Studio Platform UI (matches site theme)
    ctx.fillStyle = "#FCFBF8";
    ctx.fillRect(0, 0, w, h);

    // Subtle top browser chrome
    ctx.fillStyle = "#EBE8E0";
    ctx.fillRect(0, 0, w, 78);
    ctx.fillStyle = "#DFDCD4";
    ctx.fillRect(0, 77, w, 2);

    ["#059669", "#D9A441", "#9CA8A0"].forEach((color, idx) => {
      ctx.beginPath();
      ctx.arc(48 + idx * 32, 39, 8, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    drawRoundedRect(ctx, 210, 18, w - 420, 42, 8);
    ctx.fillStyle = "#FCFBF8";
    ctx.fill();
    ctx.fillStyle = "#57605A";
    ctx.font = `500 20px ${mono}`;
    ctx.fillText("app.genpixel.studio / workspace", 244, 46);

    // App Header
    ctx.fillStyle = "#141916";
    ctx.font = `700 40px ${sans}`;
    ctx.fillText("GenPixel", 112, 166);

    ctx.fillStyle = "#3D4540";
    ctx.font = `600 28px ${sans}`;
    ctx.fillText("Overview", 540, 164);
    ctx.fillText("Deployments", 730, 164);
    ctx.fillText("Architecture", 970, 164);

    drawRoundedRect(ctx, w - 340, 120, 228, 58, 8);
    ctx.fillStyle = "#059669";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `600 26px ${sans}`;
    ctx.fillText("New Release", w - 302, 158);

    // Main Headline
    ctx.fillStyle = "#047857";
    ctx.font = `700 24px ${mono}`;
    ctx.fillText("PRODUCTION PLATFORM", 112, 264);

    ctx.fillStyle = "#141916";
    ctx.font = `700 80px ${sans}`;
    ctx.fillText("Unified Web & Cloud", 112, 354);
    ctx.fillText("Operations Console.", 112, 444);

    ctx.fillStyle = "#3D4540";
    ctx.font = `500 32px ${sans}`;
    ctx.fillText("Real-time telemetry, client portals, and", 112, 514);
    ctx.fillText("automated APIs for engineering teams.", 112, 558);

    // Action Buttons
    drawRoundedRect(ctx, 112, 608, 260, 68, 8);
    ctx.fillStyle = "#141916";
    ctx.fill();
    ctx.fillStyle = "#FCFBF8";
    ctx.font = `600 26px ${sans}`;
    ctx.fillText("View Analytics", 150, 651);

    drawRoundedRect(ctx, 396, 608, 220, 68, 8);
    ctx.strokeStyle = "#C8C4BA";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#141916";
    ctx.fillText("API Docs", 452, 651);

    // Right Telemetry Card (Deep Forest Contrast)
    drawRoundedRect(ctx, 1120, 236, 816, 468, 12);
    ctx.fillStyle = "#101512";
    ctx.fill();
    ctx.strokeStyle = "#242E28";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#34D399";
    ctx.font = `700 24px ${mono}`;
    ctx.fillText("● ALL SYSTEMS OPERATIONAL", 1172, 298);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 56px ${sans}`;
    ctx.fillText("99.98% Uptime", 1172, 372);

    ctx.fillStyle = "#B8C4BC";
    ctx.font = `500 25px ${mono}`;
    ctx.fillText("p95: 24ms  |  38 Edge Nodes", 1172, 422);

    // Sparkline Chart
    const spark = [72, 98, 86, 124, 112, 152, 144, 182, 168, 198, 188, 214];
    spark.forEach((val, idx) => {
      const bx = 1172 + idx * 60;
      ctx.fillStyle = idx >= 9 ? "#10B981" : "#242E28";
      ctx.fillRect(bx, 664 - val, 38, val);
    });

    // Bottom 3 Metric Modules
    const cards = [
      { code: "01", title: "Web Apps", metric: "14.8k active" },
      { code: "02", title: "API Gateway", metric: "2.4M req/day" },
      { code: "03", title: "Cloud Delivery", metric: "Zero downtime" },
    ];
    cards.forEach((card, i) => {
      const cx = 112 + i * 624;
      drawRoundedRect(ctx, cx, 780, 584, 380, 10);
      ctx.fillStyle = "#F5F3EE";
      ctx.fill();
      ctx.strokeStyle = "#D4D0C7";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#047857";
      ctx.font = `700 26px ${mono}`;
      ctx.fillText(card.code, cx + 40, 850);

      ctx.fillStyle = "#141916";
      ctx.font = `700 42px ${sans}`;
      ctx.fillText(card.title, cx + 40, 916);

      ctx.fillStyle = "#3D4540";
      ctx.font = `600 32px ${mono}`;
      ctx.fillText(card.metric, cx + 40, 978);

      ctx.fillStyle = "#D4D0C7";
      ctx.fillRect(cx + 40, 1024, 504, 3);

      ctx.fillStyle = "#141916";
      ctx.font = `600 24px ${mono}`;
      ctx.fillText("INSPECT MODULE →", cx + 40, 1094);
    });
  } else if (variant === "dashboard") {
    // Laptop SaaS Operations Dashboard
    ctx.fillStyle = "#101114";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#16171B";
    ctx.fillRect(0, 0, 400, h);
    ctx.fillStyle = "#26282E";
    ctx.fillRect(399, 0, 3, h);

    ctx.fillStyle = "#10B981";
    ctx.beginPath();
    ctx.moveTo(64, 52);
    ctx.lineTo(82, 62);
    ctx.lineTo(82, 84);
    ctx.lineTo(64, 94);
    ctx.lineTo(46, 84);
    ctx.lineTo(46, 62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 34px ${sans}`;
    ctx.fillText("GenPixel OS", 102, 85);

    const navItems = ["Overview", "Deployments", "API Gateway", "Analytics", "Security"];
    navItems.forEach((item, idx) => {
      const ny = 176 + idx * 88;
      if (idx === 0) {
        drawRoundedRect(ctx, 28, ny - 44, 344, 68, 8);
        ctx.fillStyle = "rgba(5, 150, 105, 0.24)";
        ctx.fill();
      }
      ctx.fillStyle = idx === 0 ? "#FFFFFF" : "#B4B6B0";
      ctx.font = `600 30px ${sans}`;
      ctx.fillText(item, 52, ny);
    });

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 48px ${sans}`;
    ctx.fillText("Operations Telemetry", 468, 96);

    drawRoundedRect(ctx, w - 300, 48, 224, 56, 28);
    ctx.fillStyle = "rgba(74, 222, 128, 0.18)";
    ctx.fill();
    ctx.fillStyle = "#4ADE80";
    ctx.font = `700 26px ${mono}`;
    ctx.fillText("● LIVE SYNC", w - 274, 85);

    const kpis = [
      { label: "ACTIVE SESSIONS", value: "14,820", delta: "+18.4%" },
      { label: "API THROUGHPUT", value: "2.4M/day", delta: "99.98%" },
      { label: "AVG LATENCY", value: "38 ms", delta: "-12 ms" },
    ];
    kpis.forEach((kpi, idx) => {
      const kx = 468 + idx * 504;
      drawRoundedRect(ctx, kx, 152, 472, 210, 10);
      ctx.fillStyle = "#17181C";
      ctx.fill();
      ctx.strokeStyle = "#2E3138";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#B4B6B0";
      ctx.font = `600 24px ${mono}`;
      ctx.fillText(kpi.label, kx + 32, 206);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 58px ${sans}`;
      ctx.fillText(kpi.value, kx + 32, 282);

      ctx.fillStyle = "#34D399";
      ctx.font = `700 28px ${mono}`;
      ctx.fillText(kpi.delta, kx + 32, 332);
    });

    drawRoundedRect(ctx, 468, 398, 1488, 494, 10);
    ctx.fillStyle = "#17181C";
    ctx.fill();
    ctx.strokeStyle = "#2E3138";
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 34px ${sans}`;
    ctx.fillText("Request Volume & Build Performance", 508, 458);

    const bars = [140, 190, 165, 240, 215, 290, 260, 320, 285, 345, 315, 360];
    bars.forEach((bh, idx) => {
      const bx = 520 + idx * 116;
      ctx.fillStyle = idx >= 10 ? "#10B981" : "#343740";
      ctx.fillRect(bx, 836 - bh, 64, bh);
    });

    drawRoundedRect(ctx, 468, 932, 1488, 280, 10);
    ctx.fillStyle = "#17181C";
    ctx.fill();
    ctx.strokeStyle = "#2E3138";
    ctx.stroke();

    const rows = [
      ["v2.4.1 — Production Release", "Main App", "2m ago", "Healthy"],
      ["API Gateway — Schema Sync", "Core API", "18m ago", "Healthy"],
      ["Checkout Worker — Queue", "Commerce", "1h ago", "Healthy"],
    ];
    rows.forEach((row, r) => {
      const ry = 1008 + r * 76;
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `600 30px ${sans}`;
      ctx.fillText(row[0], 508, ry);
      ctx.fillStyle = "#B4B6B0";
      ctx.fillText(row[1], 1060, ry);
      ctx.font = `500 28px ${mono}`;
      ctx.fillText(row[2], 1410, ry);
      ctx.fillStyle = "#4ADE80";
      ctx.font = `700 28px ${mono}`;
      ctx.fillText(row[3], 1690, ry);
    });
  } else {
    // Dark-Mode Mobile Client App (1024 x 2048)
    ctx.fillStyle = "#0E0F12";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 40px ${sans}`;
    ctx.fillText("9:41", 76, 98);
    ctx.font = `700 32px ${mono}`;
    ctx.fillText("5G 100%", w - 246, 98);

    ctx.fillStyle = "#34D399";
    ctx.font = `700 32px ${mono}`;
    ctx.fillText("GENPIXEL HUB", 76, 212);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 76px ${sans}`;
    ctx.fillText("Project Status", 76, 298);

    drawRoundedRect(ctx, 76, 360, w - 152, 464, 26);
    ctx.fillStyle = "#17181D";
    ctx.fill();
    ctx.strokeStyle = "#323540";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#34D399";
    ctx.font = `700 30px ${mono}`;
    ctx.fillText("SPRINT 04 — ACTIVE", 124, 438);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 68px ${sans}`;
    ctx.fillText("84% Complete", 124, 522);

    ctx.fillStyle = "#C4C7CE";
    ctx.font = `500 34px ${sans}`;
    ctx.fillText("12 of 14 milestones shipped", 124, 582);

    drawRoundedRect(ctx, 124, 642, w - 248, 28, 14);
    ctx.fillStyle = "#262830";
    ctx.fill();
    drawRoundedRect(ctx, 124, 642, (w - 248) * 0.84, 28, 14);
    ctx.fillStyle = "#10B981";
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `600 30px ${mono}`;
    ctx.fillText("NEXT: STAGING SIGN-OFF", 124, 748);

    const items = [
      { title: "REST & Webhooks", status: "Live", time: "Today" },
      { title: "Checkout Flow", status: "In QA", time: "1d ago" },
      { title: "Auth & Roles", status: "Done", time: "2d ago" },
      { title: "DB Indexing", status: "Done", time: "4d ago" },
    ];
    items.forEach((item, idx) => {
      const ly = 878 + idx * 244;
      drawRoundedRect(ctx, 76, ly, w - 152, 208, 18);
      ctx.fillStyle = "#16171C";
      ctx.fill();
      ctx.strokeStyle = "#2E313B";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = `700 44px ${sans}`;
      ctx.fillText(item.title, 120, ly + 88);

      ctx.fillStyle = "#B4B6B0";
      ctx.font = `500 32px ${mono}`;
      ctx.fillText(item.time, 120, ly + 150);

      ctx.fillStyle = idx === 0 ? "#34D399" : "#4ADE80";
      ctx.font = `700 32px ${mono}`;
      ctx.fillText(item.status, w - 260, ly + 150);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = tier === "desktop" ? 8 : 4;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
