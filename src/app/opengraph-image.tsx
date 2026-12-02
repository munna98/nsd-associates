import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt =
  "NSD Associates — AdBlue / DEF Manufacturing Plants, Engineering & Turnkey Setup";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#faf9f5",
          color: "#0f1d2e",
          padding: "56px 64px",
          border: "12px solid #0f1d2e",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                backgroundColor: "#0f1d2e",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              NSD
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700 }}>
                {siteConfig.company.name}
              </span>
              <span style={{ fontSize: "15px", color: "#46576c" }}>
                Kavanoor, Malappuram, Kerala, India
              </span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#eaf2fa",
              border: "2px solid #005eb8",
              color: "#005eb8",
              padding: "8px 16px",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            ADBLUE / DEF PLANT ENGINEERING
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Set up your own AdBlue / DEF plant, engineered end to end
          </div>
          <div style={{ fontSize: "24px", color: "#46576c", lineHeight: 1.35 }}>
            RO/EDI Water Purification · Urea Dissolution · Mixing · Filtration ·
            Storage · Can, Bucket, Barrel &amp; IBC Filling
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #d5dce4",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#0f1d2e",
          }}
        >
          <span>WhatsApp / Tel: {siteConfig.company.phoneDisplay}</span>
          <span style={{ color: "#005eb8", fontWeight: 700 }}>
            India · Middle East · Africa · Southeast Asia
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
