import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050507",
        surface: "#0C0C10",
        card: "#131318",
        ivory: "#F7F4ED",
        muted: "#A19E95",
        subtle: "#6F6D66",
        gold: {
          DEFAULT: "#DEC08A",
          light: "#F3DFB8",
          dim: "rgba(222, 192, 138, 0.14)",
        },
        hairline: "rgba(247, 244, 237, 0.09)",
        cellix: {
          red: "#FF2E54",
          redDim: "rgba(255, 46, 84, 0.14)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        display: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        editorial: "-0.02em",
        architectural: "0.18em",
      },
      backgroundImage: {
        "subtle-grid":
          "linear-gradient(to right, rgba(247, 244, 237, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(247, 244, 237, 0.035) 1px, transparent 1px)",
      },
      keyframes: {
        "marquee-slow": {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        "aurora-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(2%, -3%, 0) scale(1.06)" },
        },
      },
      animation: {
        "marquee-slow": "marquee-slow 38s linear infinite",
        "aurora-float": "aurora-float 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
