import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";

const BG_COLOR = "#0a0a0a";
const PRIMARY_COLOR = "#22d3ee";
const PRIMARY_COLOR_RGB = "34,211,238";
const TEXT_COLOR = "#ffffff";
const FOOTER_TEXT_COLOR = "rgba(255,255,255,0.3)";

export const alt = "NewHuman 项目中心";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: BG_COLOR,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "50%",
            background:
              `radial-gradient(circle at 50% 0%, rgba(${PRIMARY_COLOR_RGB},0.15), transparent 70%)`,
          }}
        />
        <div
          style={{
            fontSize: 72,
          fontWeight: 900,
          color: PRIMARY_COLOR,
          marginBottom: 16,
          }}
        >
          NewHuman
        </div>
        <div
          style={{
            fontSize: 36,
            color: TEXT_COLOR,
            opacity: 0.9,
            marginBottom: 32,
          }}
        >
          探索数字艺术的无限可能
        </div>
        <div
          style={{
            display: "flex",
            gap: 24,
          }}
        >
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 9999,
              border: `1px solid rgba(${PRIMARY_COLOR_RGB},0.3)`,
              color: PRIMARY_COLOR,
              fontSize: 20,
            }}
          >
            AICG 创作
          </div>
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 9999,
              border: `1px solid rgba(${PRIMARY_COLOR_RGB},0.3)`,
              color: PRIMARY_COLOR,
              fontSize: 20,
            }}
          >
            全栈开发
          </div>
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 9999,
              border: `1px solid rgba(${PRIMARY_COLOR_RGB},0.3)`,
              color: PRIMARY_COLOR,
              fontSize: 20,
            }}
          >
            桌面应用
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 32,
            fontSize: 20,
            color: FOOTER_TEXT_COLOR,
          }}
        >
          {siteConfig.url.replace("https://", "")}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}