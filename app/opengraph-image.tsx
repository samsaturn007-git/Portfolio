import { ImageResponse } from "next/og";

export const alt = "Samuel Dsouza · Interfaces with intent.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const accent = "#ddf596";
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 64,
        background: "#193b30",
        color: "#f9f8ef",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "65%",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.13em",
            color: accent,
          }}
        >
          SAMUEL DSOUZA / PORTFOLIO
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: 700,
            fontSize: 96,
            lineHeight: 0.94,
            letterSpacing: "-0.075em",
            margin: "30px 0 34px",
          }}
        >
          <div>Interfaces</div>
          <div style={{ display: "flex" }}>
            with <span style={{ color: accent, marginLeft: 15 }}>intent.</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 25, color: "#d6e4d5" }}>
          Full-stack development · UI & UX
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "35%",
          borderRadius: 16,
          border: "1px solid #6a866e",
          background: "#254b3b",
        }}
      >
        <svg width="330" height="350" viewBox="0 0 330 350" fill="none">
          <path d="M15 15h300v320H15zM15 175h300M165 15v320" stroke="#6a866e" />
          {Array.from({ length: 15 }, (_, i) => (
            <ellipse
              key={i}
              cx="165"
              cy="175"
              rx="132"
              ry="57"
              transform={`rotate(${i * 12} 165 175)`}
              stroke={accent}
              strokeOpacity={0.3 + i / 38}
            />
          ))}
          <circle cx="165" cy="175" r="6" fill={accent} />
        </svg>
      </div>
    </div>,
    size,
  );
}
