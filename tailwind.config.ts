import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: { 300: "#fca5a5", 400: "#f87171", 500: "#dc2626", 600: "#b91c1c", 700: "#991b1b" },
        dark: "#0a0a0a", charcoal: "#141414", smoke: "#1e1e1e", chalk: "#f5f5f5",
      },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
      animation: { "fire-glow": "fireGlow 3s ease-in-out infinite" },
      keyframes: { fireGlow: { "0%, 100%": { boxShadow: "0 0 40px #dc26264d" }, "50%": { boxShadow: "0 0 80px #dc262699" } } },
    },
  },
  plugins: [],
};
export default config;