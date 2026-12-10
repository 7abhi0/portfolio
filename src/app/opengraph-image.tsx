import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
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
          padding: "72px",
          backgroundColor: "#05060F",
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(108,76,241,0.32), transparent 52%), radial-gradient(circle at 82% 76%, rgba(34,211,238,0.22), transparent 48%)",
          color: "#E8EAF6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#22D3EE",
          }}
        >
          {profile.targetRole}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 32, color: "#E8EAF6", opacity: 0.9 }}>
            {profile.pitch}
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#A5ACC9" }}>{profile.education}</div>
      </div>
    ),
    size
  );
}
