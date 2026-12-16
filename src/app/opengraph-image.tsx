import { ImageResponse } from "next/og";

export const alt = "Made by Rishi: Rishi Poddar, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Site-wide share card: ink ground, bone name, one vermilion bar. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0d0d0e",
          color: "#efeae0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 4, color: "#a8a397" }}>
          <span>MADE BY RISHI</span>
          <span>PORTFOLIO 26</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 168, fontWeight: 800, lineHeight: 1, letterSpacing: -5, display: "flex", whiteSpace: "nowrap" }}>RISHI PODDAR</div>
          <div style={{ marginTop: 36, fontSize: 44, color: "#e0b24a", display: "flex" }}>
            Designs the poster, then ships the product.
          </div>
        </div>
        <div style={{ height: 12, width: 220, background: "#e0b24a", display: "flex" }} />
      </div>
    ),
    size
  );
}
