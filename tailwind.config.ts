import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#ffffff",
        primary: "#22d3ee",
        "primary-dark": "#0ea5e9",
        "primary-light": "#67e8f9",
        card: "rgba(255, 255, 255, 0.05)",
      },
      boxShadow: {
        "glow-sm": "0 0 10px rgba(34, 211, 238, 0.5)",
        "glow-md": "0 0 15px rgba(34, 211, 238, 0.3)",
        "glow-lg": "0 0 20px rgba(34, 211, 238, 0.3)",
        "glow-xl": "0 0 30px rgba(34, 211, 238, 0.1)",
        "glow-hero": "0 0 20px rgba(34, 211, 238, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
