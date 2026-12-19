import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";
import { MAP_HEIGHT, MAP_WIDTH, islandPath } from "@/data/island";

export const alt = `${BRAND.name}: ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "#090D0B",
          color: "#E9DFCA",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 116, letterSpacing: 8 }}>{BRAND.name}</div>
          <div style={{ fontSize: 38, color: "#C09B55", marginTop: 12 }}>{BRAND.tagline}</div>
        </div>
        <svg width="272" height="520" viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}>
          <path d={islandPath} fill="#A74632" />
        </svg>
      </div>
    ),
    size
  );
}
