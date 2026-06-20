import { ImageResponse } from "next/og";
import { siteConfig, stats } from "@/data/site";
import zhCN from "@/locales/zh-CN";

export const runtime = "edge";

const BACKGROUND = "#080a08";
const CARD = "rgba(16, 23, 21, 0.82)";
const PRIMARY = "#6ee7d8";
const ACCENT = "#f6c177";
const FOREGROUND = "#f5f2ea";
const MUTED = "rgba(245,242,234,0.64)";
const RULE = "rgba(245,242,234,0.12)";

export const alt = zhCN.og.alt;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  const displayStats = stats.map((stat) => `${stat.value}${stat.suffix} ${stat.label}`);

  return new ImageResponse(
    (
      <div
        style={{
          background: BACKGROUND,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          color: FOREGROUND,
          padding: 64,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 260,
            background: "radial-gradient(circle, rgba(110,231,216,0.24), transparent 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -140,
            width: 560,
            height: 560,
            borderRadius: 280,
            background: "radial-gradient(circle, rgba(246,193,119,0.17), transparent 66%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 88,
            right: 88,
            top: 104,
            height: 1,
            background: "rgba(245,242,234,0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 88,
            right: 88,
            bottom: 104,
            height: 1,
            background: "rgba(245,242,234,0.08)",
          }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            border: `1px solid ${RULE}`,
            borderRadius: 44,
            background: CARD,
            padding: 10,
            boxShadow: "0 28px 90px rgba(0,0,0,0.42)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              border: `1px solid rgba(245,242,234,0.08)`,
              borderRadius: 34,
              padding: 54,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 21,
                    background: "rgba(110,231,216,0.12)",
                    border: "1px solid rgba(110,231,216,0.28)",
                    color: PRIMARY,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  B
                </div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{siteConfig.name}</div>
              </div>
              <div style={{ color: MUTED, fontSize: 22 }}>
                {siteConfig.url.replace("https://", "")}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ color: PRIMARY, fontSize: 28, fontWeight: 700 }}>
                {zhCN.hero.subtitle}
              </div>
              <div
                style={{
                  maxWidth: 820,
                  color: FOREGROUND,
                  fontSize: 78,
                  fontWeight: 900,
                  lineHeight: 0.98,
                }}
              >
                {zhCN.og.slogan}
              </div>
              <div style={{ maxWidth: 860, color: MUTED, fontSize: 28, lineHeight: 1.55 }}>
                {siteConfig.description}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 14 }}>
                {[zhCN.og.tagAicg, zhCN.og.tagWeb, zhCN.og.tagDesktop].map((tag) => (
                  <div
                    key={tag}
                    style={{
                      padding: "10px 22px",
                      borderRadius: 999,
                      border: "1px solid rgba(110,231,216,0.26)",
                      background: "rgba(110,231,216,0.08)",
                      color: PRIMARY,
                      fontSize: 20,
                      fontWeight: 700,
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 18, color: ACCENT, fontSize: 22, fontWeight: 700 }}>
                {displayStats.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
