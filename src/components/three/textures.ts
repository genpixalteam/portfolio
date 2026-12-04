"use client";

import * as THREE from "three";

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
export function createUITexture(variant: UITextureVariant): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  const isMobile = variant === "mobile";
  canvas.width = isMobile ? 1024 : 2048;
  canvas.height = isMobile ? 2048 : 1280;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const w = canvas.width;
  const h = canvas.height;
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
    ctx.font = `700 32px ${sans}`;
    ctx.fillText("Genpixel", 112, 162);

    ctx.fillStyle = "#57605A";
    ctx.font = `500 23px ${sans}`;
    ctx.fillText("Overview", 580, 160);
    ctx.fillText("Deployments", 740, 160);
    ctx.fillText("Architecture", 940, 160);

    drawRoundedRect(ctx, w - 320, 124, 208, 52, 6);
    ctx.fillStyle = "#059669";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `600 21px ${sans}`;
    ctx.fillText("New Release", w - 278, 158);

    // Main Headline
    ctx.fillStyle = "#059669";
    ctx.font = `600 20px ${mono}`;
    ctx.fillText("PRODUCTION PLATFORM", 112, 266);

    ctx.fillStyle = "#141916";
    ctx.font = `700 68px ${sans}`;
    ctx.fillText("Unified Web & Cloud", 112, 352);
    ctx.fillText("Operations Console.", 112, 432);

    ctx.fillStyle = "#57605A";
    ctx.font = `400 26px ${sans}`;
    ctx.fillText("Real-time telemetry, role-based client portals, and", 112, 498);
    ctx.fillText("automated API workflows built for engineering teams.", 112, 538);

    // Action Buttons
    drawRoundedRect(ctx, 112, 594, 240, 62, 6);
    ctx.fillStyle = "#141916";
    ctx.fill();
    ctx.fillStyle = "#FCFBF8";
    ctx.font = `600 22px ${sans}`;
    ctx.fillText("View Analytics", 156, 633);

    drawRoundedRect(ctx, 376, 594, 224, 62, 6);
    ctx.strokeStyle = "#DFDCD4";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#141916";
    ctx.fillText("API Docs", 440, 633);

    // Right Telemetry Card (Deep Forest Contrast)
    drawRoundedRect(ctx, 1120, 236, 816, 468, 12);
    ctx.fillStyle = "#101512";
    ctx.fill();
    ctx.strokeStyle = "#242E28";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#10B981";
    ctx.font = `600 19px ${mono}`;
    ctx.fillText("● ALL SYSTEMS OPERATIONAL", 1172, 294);

    ctx.fillStyle = "#F4F6F4";
    ctx.font = `700 44px ${sans}`;
    ctx.fillText("99.98% Uptime", 1172, 360);

    ctx.fillStyle = "#9CA8A0";
    ctx.font = `400 21px ${mono}`;
    ctx.fillText("p95 Latency: 24ms  |  Edge Nodes: 38", 1172, 404);

    // Sparkline Chart
    const spark = [72, 98, 86, 124, 112, 152, 144, 182, 168, 198, 188, 214];
    spark.forEach((val, idx) => {
      const bx = 1172 + idx * 60;
      ctx.fillStyle = idx >= 9 ? "#059669" : "#242E28";
      ctx.fillRect(bx, 664 - val, 38, val);
    });

    // Bottom 3 Metric Modules
    const cards = [
      { code: "01", title: "Web Applications", metric: "14.8k active" },
      { code: "02", title: "API Gateway", metric: "2.4M req/day" },
      { code: "03", title: "Cloud Delivery", metric: "Zero downtime" },
    ];
    cards.forEach((card, i) => {
      const cx = 112 + i * 624;
      drawRoundedRect(ctx, cx, 780, 584, 380, 10);
      ctx.fillStyle = "#F5F3EE";
      ctx.fill();
      ctx.strokeStyle = "#DFDCD4";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#059669";
      ctx.font = `600 20px ${mono}`;
      ctx.fillText(card.code, cx + 40, 848);

      ctx.fillStyle = "#141916";
      ctx.font = `600 34px ${sans}`;
      ctx.fillText(card.title, cx + 40, 910);

      ctx.fillStyle = "#57605A";
      ctx.font = `500 26px ${mono}`;
      ctx.fillText(card.metric, cx + 40, 968);

      ctx.fillStyle = "#DFDCD4";
      ctx.fillRect(cx + 40, 1020, 504, 2);

      ctx.fillStyle = "#141916";
      ctx.font = `500 20px ${mono}`;
      ctx.fillText("INSPECT MODULE →", cx + 40, 1094);
    });
  } else if (variant === "dashboard") {
    // Laptop SaaS Operations Dashboard
    ctx.fillStyle = "#101114";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#16171B";
    ctx.fillRect(0, 0, 400, h);
    ctx.fillStyle = "#26282E";
    ctx.fillRect(399, 0, 2, h);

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
    ctx.fillStyle = "#F4F3EE";
    ctx.font = `700 28px ${sans}`;
    ctx.fillText("Genpixel OS", 100, 83);

    const navItems = ["Overview", "Deployments", "API Gateway", "Analytics", "Security"];
    navItems.forEach((item, idx) => {
      const ny = 168 + idx * 80;
      if (idx === 0) {
        drawRoundedRect(ctx, 32, ny - 38, 336, 58, 6);
        ctx.fillStyle = "rgba(5, 150, 105, 0.18)";
        ctx.fill();
      }
      ctx.fillStyle = idx === 0 ? "#F4F3EE" : "#9A9990";
      ctx.font = `500 24px ${sans}`;
      ctx.fillText(item, 56, ny);
    });

    ctx.fillStyle = "#F4F3EE";
    ctx.font = `600 40px ${sans}`;
    ctx.fillText("Operations Telemetry", 468, 92);

    drawRoundedRect(ctx, w - 260, 52, 180, 46, 23);
    ctx.fillStyle = "rgba(74, 222, 128, 0.14)";
    ctx.fill();
    ctx.fillStyle = "#4ADE80";
    ctx.font = `600 20px ${mono}`;
    ctx.fillText("● LIVE SYNC", w - 234, 82);

    const kpis = [
      { label: "ACTIVE SESSIONS", value: "14,820", delta: "+18.4%" },
      { label: "API THROUGHPUT", value: "2.4M / day", delta: "99.98%" },
      { label: "AVG LATENCY", value: "38 ms", delta: "-12ms" },
    ];
    kpis.forEach((kpi, idx) => {
      const kx = 468 + idx * 504;
      drawRoundedRect(ctx, kx, 152, 472, 200, 8);
      ctx.fillStyle = "#17181C";
      ctx.fill();
      ctx.strokeStyle = "#26282E";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#9A9990";
      ctx.font = `600 18px ${mono}`;
      ctx.fillText(kpi.label, kx + 32, 206);

      ctx.fillStyle = "#F4F3EE";
      ctx.font = `700 48px ${sans}`;
      ctx.fillText(kpi.value, kx + 32, 276);

      ctx.fillStyle = "#059669";
      ctx.font = `600 22px ${mono}`;
      ctx.fillText(kpi.delta, kx + 32, 322);
    });

    drawRoundedRect(ctx, 468, 392, 1488, 500, 8);
    ctx.fillStyle = "#17181C";
    ctx.fill();
    ctx.strokeStyle = "#26282E";
    ctx.stroke();

    ctx.fillStyle = "#F4F3EE";
    ctx.font = `600 26px ${sans}`;
    ctx.fillText("Request Volume & Build Performance", 508, 448);

    const bars = [140, 190, 165, 240, 215, 290, 260, 320, 285, 345, 315, 360];
    bars.forEach((bh, idx) => {
      const bx = 520 + idx * 116;
      ctx.fillStyle = idx >= 10 ? "#059669" : "#2D2F36";
      ctx.fillRect(bx, 836 - bh, 64, bh);
    });

    drawRoundedRect(ctx, 468, 932, 1488, 280, 8);
    ctx.fillStyle = "#17181C";
    ctx.fill();
    ctx.strokeStyle = "#26282E";
    ctx.stroke();

    const rows = [
      ["v2.4.1 — Production Release", "Main Web App", "2m ago", "Healthy"],
      ["API Gateway — Schema Sync", "Core Services", "18m ago", "Healthy"],
      ["Checkout Worker — Queue", "Commerce", "1h ago", "Healthy"],
    ];
    rows.forEach((row, r) => {
      const ry = 1004 + r * 74;
      ctx.fillStyle = "#F4F3EE";
      ctx.font = `500 24px ${sans}`;
      ctx.fillText(row[0], 508, ry);
      ctx.fillStyle = "#9A9990";
      ctx.fillText(row[1], 1050, ry);
      ctx.font = `400 22px ${mono}`;
      ctx.fillText(row[2], 1430, ry);
      ctx.fillStyle = "#4ADE80";
      ctx.fillText(row[3], 1710, ry);
    });
  } else {
    // Dark-Mode Mobile Client App (1024 x 2048)
    ctx.fillStyle = "#0E0F12";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#F4F3EE";
    ctx.font = `600 32px ${sans}`;
    ctx.fillText("9:41", 76, 92);
    ctx.font = `600 26px ${mono}`;
    ctx.fillText("5G  100%", w - 216, 92);

    ctx.fillStyle = "#059669";
    ctx.font = `600 24px ${mono}`;
    ctx.fillText("GENPIXEL CLIENT HUB", 76, 212);
    ctx.fillStyle = "#F4F3EE";
    ctx.font = `700 64px ${sans}`;
    ctx.fillText("Project Status", 76, 288);

    drawRoundedRect(ctx, 76, 352, w - 152, 460, 26);
    ctx.fillStyle = "#17181D";
    ctx.fill();
    ctx.strokeStyle = "#2A2C34";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#059669";
    ctx.font = `600 24px ${mono}`;
    ctx.fillText("SPRINT 04 — ACTIVE", 128, 430);

    ctx.fillStyle = "#F4F3EE";
    ctx.font = `700 56px ${sans}`;
    ctx.fillText("84% Complete", 128, 508);

    ctx.fillStyle = "#9A9990";
    ctx.font = `400 30px ${sans}`;
    ctx.fillText("12 of 14 engineering milestones shipped", 128, 566);

    drawRoundedRect(ctx, 128, 632, w - 256, 24, 12);
    ctx.fillStyle = "#262830";
    ctx.fill();
    drawRoundedRect(ctx, 128, 632, (w - 256) * 0.84, 24, 12);
    ctx.fillStyle = "#059669";
    ctx.fill();

    ctx.fillStyle = "#F4F3EE";
    ctx.font = `500 24px ${mono}`;
    ctx.fillText("NEXT: STAGING SIGN-OFF", 128, 738);

    const items = [
      { title: "REST & Webhook APIs", status: "Deployed", time: "Today" },
      { title: "Responsive Checkout", status: "In QA", time: "Yesterday" },
      { title: "Auth & Role Guard", status: "Approved", time: "2d ago" },
      { title: "Database Indexing", status: "Approved", time: "4d ago" },
    ];
    items.forEach((item, idx) => {
      const ly = 872 + idx * 246;
      drawRoundedRect(ctx, 76, ly, w - 152, 210, 18);
      ctx.fillStyle = "#16171C";
      ctx.fill();
      ctx.strokeStyle = "#262830";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#F4F3EE";
      ctx.font = `600 36px ${sans}`;
      ctx.fillText(item.title, 120, ly + 86);

      ctx.fillStyle = "#9A9990";
      ctx.font = `400 26px ${mono}`;
      ctx.fillText(item.time, 120, ly + 146);

      ctx.fillStyle = idx === 0 ? "#059669" : "#4ADE80";
      ctx.font = `600 26px ${mono}`;
      ctx.fillText(item.status, w - 284, ly + 146);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
