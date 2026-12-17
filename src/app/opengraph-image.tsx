import { ImageResponse } from "next/og";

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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 25%, #0D2E4E 0%, #071222 68%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "2px solid rgba(24, 200, 212, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(13, 32, 58, 0.9)",
              border: "1px solid rgba(24, 200, 212, 0.45)",
              color: "#18C8D4",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "3px",
            }}
          >
            NEXT-GEN DIGITAL ENGINEERING
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 800,
              letterSpacing: "2px",
              color: "#70C900",
            }}
          >
            REBOOT INNOVATIONS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-1.5px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>We Reboot Ideas Into</span>
            <span style={{ color: "#70C900" }}>Intelligent Digital Reality.</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#CBD5E1",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Websites • Digital Marketing • POS Systems • Android Apps • ERP • Custom Software
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>Colombo, Sri Lanka • Serving Clients Worldwide</span>
          <span style={{ color: "#18C8D4", fontWeight: 700 }}>
            Python • Java • JavaScript • React • Flutter
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
