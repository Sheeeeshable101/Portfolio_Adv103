import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.personal.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { personal } = portfolioData;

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
          backgroundColor: "#090b0f",
          color: "#f0f6fc",
          fontFamily: "monospace",
          border: "10px solid #10b981",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            letterSpacing: "0.1em",
            color: "#8b949e",
          }}
        >
          <span style={{ fontWeight: 700, color: "#34d399" }}>
            ~/portfolio/{personal.brandMark.toLowerCase()}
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
              letterSpacing: "0.12em",
              color: "#10b981",
            }}
          >
            BSIT STUDENT · ASPIRING DEVELOPER
          </div>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#f0f6fc",
              fontFamily: "sans-serif",
            }}
          >
            {personal.fullName}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#8b949e",
              fontFamily: "sans-serif",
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
            borderTop: "2px solid rgba(240,246,252,0.12)",
            fontSize: "18px",
            color: "#8b949e",
          }}
        >
          <span>Holy Cross of Davao College</span>
          <span>toongadv103.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
