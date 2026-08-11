import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07080c",
        panel: "rgba(255,255,255,0.04)",
        panelStrong: "rgba(255,255,255,0.08)",
        border: "rgba(255,255,255,0.10)",
        text: "#f3f5f7",
        muted: "#9ca3af",
        accent: "#63d5ff",
        accentSoft: "rgba(99,213,255,0.16)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(99,213,255,0.12), 0 12px 40px rgba(0,0,0,0.45)",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;