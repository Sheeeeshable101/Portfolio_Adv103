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
          backgroundColor: "#f8f8f6",
          color: "#0c0c0e",
          fontFamily: "sans-serif",
          border: "12px solid #0c0c0e",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            letterSpacing: "0.14em",
            color: "#52525b",
          }}
        >
          <span style={{ fontWeight: 700, color: "#0c0c0e" }}>
            {personal.brandMark} {"//"} {personal.edition}
          </span>
          <span>{personal.tourDate}</span>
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
              color: "#0284c7",
            }}
          >
            DAVAO EDUCATIONAL TOUR PORTFOLIO
          </div>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: "#0c0c0e",
            }}
          >
            {personal.fullName}
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#52525b",
            }}
          >
            Jairosoft Inc. · PLDT VITRO Inc. · Verified Completion Certificate
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "2px solid #e4e4e0",
            fontSize: "20px",
            color: "#52525b",
          }}
        >
          <span>{personal.shortLocation}</span>
          <span>{personal.organizer}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
