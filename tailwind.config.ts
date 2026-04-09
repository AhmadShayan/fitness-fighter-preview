import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: { 300: "#c4b5fd", 400: "#a78bfa", 500: "#8b5cf6", 600: "#7c3aed", 700: "#6d28d9" },
        dark: "#0a0a0a", charcoal: "#141414", smoke: "#1e1e1e", chalk: "#f5f5f5",
      },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
      animation: { "fire-glow": "fireGlow 3s ease-in-out infinite" },
      keyframes: { fireGlow: { "0%, 100%": { boxShadow: "0 0 40px #8b5cf64d" }, "50%": { boxShadow: "0 0 80px #8b5cf699" } } },
    },
  },
  plugins: [],
};
export default config;