import type { Config } from "tailwindcss";

/**
 * MORAINGY design tokens — mirrors lib/brand.ts PALETTE.
 * Legacy `morengy-*` tokens removed with the redesign.
 */
const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          obsidian: "#141A17",
          "deep-black": "#090D0B",
          gold: "#C09B55",
          bronze: "#80663D",
          "red-earth": "#A74632",
          forest: "#2F674D",
          ivory: "#E9DFCA",
          stone: "#9B9A90",
          white: "#FFFFFF",
        },
      },
      // No bare names ending in a digit ("Source Sans 3") here: unquoted they
      // are invalid CSS and void the whole declaration.
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      // Tailwind's default leading of 1 makes accented capitals (É, Ê) collide.
      fontSize: {
        "4xl": ["2.25rem", "1.18"],
        "5xl": ["3rem", "1.18"],
        "6xl": ["3.75rem", "1.18"],
      },
      transitionTimingFunction: {
        emphasized: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      maxWidth: {
        content: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
