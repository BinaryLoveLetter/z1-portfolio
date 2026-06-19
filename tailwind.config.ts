import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-display)",
          '"PingFang SC"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          "system-ui",
          "sans-serif",
        ],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      colors: {
        background: "#080a08",
        foreground: "#f5f2ea",
        primary: "#6ee7d8",
        "primary-dark": "#14b8a6",
        "primary-light": "#a7f3d0",
        accent: "#f6c177",
        card: "rgba(16, 23, 21, 0.72)",
      },
      boxShadow: {
        "glow-sm": "0 0 0 1px rgba(110, 231, 216, 0.18)",
        "glow-md": "0 18px 50px rgba(0, 0, 0, 0.28)",
        "glow-lg": "0 24px 70px rgba(0, 0, 0, 0.36)",
        "glow-xl": "0 28px 90px rgba(0, 0, 0, 0.42)",
        "glow-hero": "0 24px 80px rgba(2, 12, 10, 0.54), 0 0 0 1px rgba(110, 231, 216, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
