import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.personal.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { personal, siteUrl } = portfolioData;
  const siteHost = new URL(siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#05080f",
          color: "#edf4ff",
          fontFamily: "sans-serif",
          border: "8px solid #06b6d4",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            letterSpacing: "0.1em",
            color: "#8496b2",
          }}
        >
          <span style={{ fontWeight: 700, color: "#22d3ee" }}>
            BSIT PORTFOLIO · {personal.brandMark}
          </span>
          <span>{personal.shortLocation}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#22d3ee",
            }}
          >
            {personal.role.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#edf4ff",
            }}
          >
            {personal.fullName}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#8496b2",
            }}
          >
            Jairosoft Inc. · PLDT VITRO Inc. · Davao Educational Tour Archive
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "2px solid rgba(34,211,238,0.22)",
            fontSize: "18px",
            color: "#8496b2",
          }}
        >
          <span>Holy Cross of Davao College</span>
          <span style={{ color: "#34d399" }}>{siteHost}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
