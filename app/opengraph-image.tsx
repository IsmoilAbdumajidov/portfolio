import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Ismoil Abdumajidov — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0b",
          color: "#f2f1ec",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(200,255,61,0.22), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#8a8a93" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#c8ff3d" }} />
          abdumajidov.uz
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
            Ismoil Abdumajidov
          </div>
          <div style={{ fontSize: 48, marginTop: 24, color: "#c8ff3d" }}>
            Software Engineer
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#8a8a93" }}>
          React · Next.js · Vue.js · TypeScript · Laravel
        </div>
      </div>
    ),
    size,
  );
}
