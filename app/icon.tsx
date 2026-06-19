import { ImageResponse } from "next/og";

export const runtime = "edge";

const BG_COLOR = "#080a08";
const PRIMARY_COLOR = "#6ee7d8";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          fontWeight: 900,
          background: BG_COLOR,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: PRIMARY_COLOR,
          borderRadius: "8px",
          border: "1px solid rgba(110,231,216,0.28)",
        }}
      >
        B
      </div>
    ),
    {
      ...size,
    }
  );
}
