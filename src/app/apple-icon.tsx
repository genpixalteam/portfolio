import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#101512",
          borderRadius: "36px",
        }}
      >
        <svg width="120" height="134" viewBox="0 0 100 112" fill="none">
          <polygon points="26,42 48,29 48,57 26,70" fill="#10B981" />
          <polygon points="48,29 74,42 50,56 48,57" fill="#059669" />
          <polygon
            points="50,10 90,33 74,42 50,28 26,42 10,33"
            fill="#DCE2DE"
          />
          <polygon points="10,33 26,42 26,70 10,79" fill="#F4F6F4" />
          <polygon points="10,79 26,70 50,84 50,102" fill="#F4F6F4" />
          <polygon
            points="50,102 50,84 74,70 90,79"
            fill="#DCE2DE"
          />
          <polygon
            points="50,56 74,42 90,51 90,79 74,70 74,56"
            fill="#F4F6F4"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
