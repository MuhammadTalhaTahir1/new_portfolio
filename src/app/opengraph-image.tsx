import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Muhammad Talha Tahir — React Native Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0A0A0F",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Purple glow */}
        <div
          style={{
            position: "absolute",
            top: -240,
            right: -240,
            width: 720,
            height: 720,
            borderRadius: "9999px",
            background: "rgba(124, 58, 237, 0.35)",
            filter: "blur(120px)",
            display: "flex",
          }}
        />
        {/* Cyan glow */}
        <div
          style={{
            position: "absolute",
            bottom: -240,
            left: -240,
            width: 720,
            height: 720,
            borderRadius: "9999px",
            background: "rgba(6, 182, 212, 0.25)",
            filter: "blur(120px)",
            display: "flex",
          }}
        />

        {/* Top row: logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#7C3AED",
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: "-0.05em",
          }}
        >
          MT.
        </div>

        {/* Middle: name + role */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 800,
              color: "#F8FAFC",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Muhammad Talha Tahir
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 44,
              fontWeight: 700,
              color: "#06B6D4",
              letterSpacing: "-0.02em",
            }}
          >
            React Native Developer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#94A3B8",
              fontWeight: 500,
            }}
          >
            Fintech · AI · Cross-Platform Mobile
          </div>
        </div>

        {/* Bottom: availability + url */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#F8FAFC",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "9999px",
                background: "#22C55E",
                display: "flex",
              }}
            />
            <span>Available for Hire</span>
          </div>
          <div style={{ display: "flex", color: "#94A3B8" }}>
            6+ Live Apps · 4+ Years · iOS &amp; Android
          </div>
        </div>
      </div>
    ),
    size
  );
}
