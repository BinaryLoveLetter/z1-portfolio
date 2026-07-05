import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";

export const alt = "持刃观生";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const background = "#080a08";
const foreground = "#f5f2ea";
const muted = "rgba(245,242,234,0.68)";
const quiet = "rgba(245,242,234,0.42)";
const primary = "#6ee7d8";
const amber = "#f6c177";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background,
          color: foreground,
          padding: 58,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 16%, rgba(110,231,216,0.18), transparent 34%), radial-gradient(circle at 82% 18%, rgba(246,193,119,0.13), transparent 36%), linear-gradient(135deg, rgba(255,255,255,0.045), transparent 46%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 72,
            bottom: 72,
            width: 1,
            background: "rgba(245,242,234,0.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            top: 72,
            bottom: 72,
            width: 1,
            background: "rgba(245,242,234,0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 118,
            height: 1,
            background:
              "linear-gradient(90deg, transparent, rgba(245,242,234,0.13), transparent)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 92,
            bottom: 74,
            width: 270,
            height: 270,
            borderRadius: 135,
            border: "1px solid rgba(245,242,234,0.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 142,
            bottom: 124,
            width: 170,
            height: 170,
            borderRadius: 85,
            border: "1px solid rgba(110,231,216,0.18)",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid rgba(245,242,234,0.13)",
            borderRadius: 42,
            background: "rgba(12,17,15,0.72)",
            boxShadow: "0 28px 90px rgba(0,0,0,0.42)",
            padding: 52,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                color: primary,
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  border: "1px solid rgba(110,231,216,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(110,231,216,0.1)",
                }}
              >
                书
              </div>
              BinaryLoveLetter
            </div>
            <div style={{ color: quiet, fontSize: 22 }}>
              {siteConfig.url.replace("https://", "")}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ color: amber, fontSize: 26, fontWeight: 700 }}>
              七卷人性观察 · 210 篇在线阅读
            </div>
            <div
              style={{
                display: "flex",
                color: foreground,
                fontSize: 108,
                fontWeight: 900,
                letterSpacing: 4,
                lineHeight: 0.98,
              }}
            >
              持刃观生
            </div>
            <div style={{ maxWidth: 820, color: muted, fontSize: 31, lineHeight: 1.55 }}>
              写欲望、责任、亏欠、遗憾与归处。不是为了证明谁是好人坏人，只是想把人心里那些说不清的地方，慢慢照一下。
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 12 }}>
              {["稚隅", "青碎", "歧路", "入浊", "偿荒", "钝锋", "归寂"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "9px 17px",
                    borderRadius: 999,
                    border: "1px solid rgba(110,231,216,0.22)",
                    background: "rgba(110,231,216,0.08)",
                    color: primary,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
            <div style={{ color: quiet, fontSize: 20 }}>
              /creations/chirenguan-sheng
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
