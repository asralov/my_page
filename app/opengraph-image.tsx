import { ImageResponse } from "next/og";

export const alt = "Abror Asralov - Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#F4F1EA",
        padding: 88,
        color: "#202321",
      }}
    >
      <div
        style={{
          color: "#B34B32",
          fontSize: 20,
          letterSpacing: 2,
          marginBottom: 28,
        }}
      >
        SOFTWARE ENGINEER
      </div>
      <div style={{ fontSize: 88, fontWeight: 400, letterSpacing: -4 }}>
        Abror Asralov
      </div>
      <div
        style={{
          width: 88,
          height: 1,
          background: "#C9C7BF",
          marginTop: 34,
          marginBottom: 24,
        }}
      />
      <div style={{ fontSize: 24, color: "#5D625D" }}>
        Web applications and developer tools
      </div>
    </div>,
    size,
  );
}
