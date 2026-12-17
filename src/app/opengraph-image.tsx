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
          backgroundColor: "#0b0714",
          color: "#f8f6ff",
          fontFamily: "sans-serif",
          border: "12px solid #9333ea",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            letterSpacing: "0.14em",
            color: "#a89ec0",
          }}
        >
          <span style={{ fontWeight: 700, color: "#ffffff" }}>
            {personal.brandMark} {"//"} {personal.edition}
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
              color: "#a855f7",
            }}
          >
            BSIT STUDENT · ASPIRING DEVELOPER
          </div>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: "#ffffff",
            }}
          >
            {personal.fullName}
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#c4b8df",
            }}
          >
            Jairosoft Inc. · PLDT VITRO Inc. · Educational Tour Portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "2px solid rgba(255,255,255,0.12)",
            fontSize: "20px",
            color: "#a89ec0",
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
