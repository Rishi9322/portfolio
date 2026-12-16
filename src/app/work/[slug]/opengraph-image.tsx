import { ImageResponse } from "next/og";
import { getWorkBySlug } from "@/lib/content";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* One share card per case study: its title, its outcome, its tags. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fm = getWorkBySlug(slug)?.frontmatter;
  const title = fm?.title ?? "Case study";
  const outcome = fm?.outcome ?? "";
  const tags = (fm?.tags ?? []).join("  ·  ");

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
          <span>MADE BY RISHI  /  CASE STUDY</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ marginBottom: 24, fontSize: 26, letterSpacing: 3, color: "#e0b24a", display: "flex" }}>{tags.toUpperCase()}</div>
          <div style={{ fontSize: title.length > 18 ? 104 : 140, fontWeight: 800, lineHeight: 0.9, letterSpacing: -4, display: "flex" }}>
            {title.toUpperCase()}
          </div>
          <div style={{ marginTop: 32, fontSize: 34, lineHeight: 1.25, color: "#a8a397", maxWidth: 980, display: "flex" }}>
            {outcome.length > 150 ? outcome.slice(0, 147) + "..." : outcome}
          </div>
        </div>
        <div style={{ height: 12, width: 220, background: "#e0b24a", display: "flex" }} />
      </div>
    ),
    size
  );
}
