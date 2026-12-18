import type { Config } from "tailwindcss";

/**
 * MORAINGY design tokens.
 * Palette per the transformation specification §7.1.
 * See docs/DESIGN_SYSTEM.md for usage rules.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        moraingy: {
          obsidian: "#141A17",
          deep: "#090D0B",
          gold: "#C09B55",
          bronze: "#80663D",
          red: "#A74632",
          forest: "#2F674D",
          ivory: "#E9DFCA",
          stone: "#9B9A90",
          white: "#FFFFFF",
        },
        status: {
          live: "#2F674D",
          dev: "#C09B55",
          planned: "#9B9A90",
          vision: "#80663D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        accent: ["var(--font-accent)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-pan": {
          "0%": { transform: "scale(1.05) translateX(0)" },
          "100%": { transform: "scale(1.12) translateX(-1.5%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slow-pan": "slow-pan 24s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
