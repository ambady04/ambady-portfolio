import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.fullName}, Full Stack Developer`;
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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#f2eceb",
          background: "linear-gradient(160deg, #0a0303 0%, #7a1009 60%, #ff2a1f 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6 }}>AMBADY.SPACE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, letterSpacing: -2 }}>
            {portfolioData.fullName.toUpperCase()}
          </div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 16 }}>Full Stack Developer &amp; DevOps</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 12, opacity: 0.8 }}>
            Python / Django / FastAPI / React / Next.js
          </div>
        </div>
      </div>
    ),
    size,
  );
}
