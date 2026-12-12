import { ImageResponse } from "next/og";
import { SITE_HOSTNAME } from "@/lib/site";

export const alt = "Bhargav Gajare | XR, Runtime & Systems Engineer | HCI Enthusiast";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          backgroundColor: "#08090b",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(205, 242, 43, 0.08) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(250, 248, 243, 0.05) 0%, transparent 45%)",
          color: "#faf8f3",
        }}
      >
        {/* Top Header Badge */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: "#111317",
              border: "1px solid rgba(205, 242, 43, 0.5)",
              fontSize: 24,
              fontWeight: 800,
              color: "#cdf22b",
            }}
          >
            BG
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 22px",
              borderRadius: 9999,
              backgroundColor: "#111317",
              border: "1px solid rgba(250, 248, 243, 0.14)",
              fontSize: 16,
              fontWeight: 600,
              color: "rgba(250, 248, 243, 0.75)",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 9999,
                backgroundColor: "#cdf22b",
              }}
            />
            Portfolio & Systems Architecture
          </div>
        </div>

        {/* Center Title and Bio */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#faf8f3",
              lineHeight: 1.1,
            }}
          >
            Bhargav Gajare
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: "rgba(250, 248, 243, 0.72)",
              lineHeight: 1.4,
              maxWidth: 960,
            }}
          >
            XR, Runtime & Systems Engineer specializing in spatial computing & thrives for performance, architectural and execution ownership.
          </div>
        </div>

        {/* Bottom Tag Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(250, 248, 243, 0.14)",
            paddingTop: 30,
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            {["Spatial Systems", "Unity & C#", "XR Optimization", "Low-Level Performance"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 9999,
                    backgroundColor: "rgba(250, 248, 243, 0.06)",
                    border: "1px solid rgba(250, 248, 243, 0.12)",
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#faf8f3",
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#cdf22b" }}>
            {SITE_HOSTNAME}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
