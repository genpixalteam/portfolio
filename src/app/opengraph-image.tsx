import { ImageResponse } from "next/og";
import { company } from "@/data/company";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101512",
          color: "#F4F6F4",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="46" height="52" viewBox="0 0 100 112" fill="none">
            <polygon points="26,42 48,29 48,57 26,70" fill="#10B981" />
            <polygon points="48,29 74,42 50,56 48,57" fill="#059669" />
            <polygon points="50,10 90,33 74,42 50,28 26,42 10,33" fill="#DCE2DE" />
            <polygon points="10,33 26,42 26,70 10,79" fill="#F4F6F4" />
            <polygon points="10,79 26,70 50,84 50,102" fill="#F4F6F4" />
            <polygon points="50,102 50,84 74,70 90,79" fill="#DCE2DE" />
            <polygon points="50,56 74,42 90,51 90,79 74,70 74,56" fill="#F4F6F4" />
          </svg>
          <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Genpixel
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 600,
              lineHeight: 1.08,
              maxWidth: "980px",
            }}
          >
            {company.tagline}
          </div>
          <div style={{ fontSize: "26px", color: "#A1A098", maxWidth: "820px" }}>
            Websites, Web Applications, E-Commerce, SEO &amp; UI/UX
            Websites, Web Applications, E-Commerce, SEO &amp; UI/UX
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
