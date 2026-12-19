import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: {
        background: "#080808",
        foreground: "#f5f5f5",
        charcoal: "#111111",
        muted: "#929292",
        electric: "#ff2525",
        flame: "#ff2525",
        blood: "#8b0000",
        sun: "#fff0a6",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Arial", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        hero: ["clamp(3.5rem, 9vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.06em" }],
        h1: ["clamp(2.75rem, 6vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.05em" }],
        h2: ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.04em" }],
        h3: ["clamp(1.25rem, 2vw, 1.75rem)", { lineHeight: "1.3" }],
      },
      spacing: { section: "clamp(5rem, 10vw, 9rem)" },
      boxShadow: {
        glow: "0 0 28px rgb(255 37 37 / 0.2)",
        ember: "0 0 55px rgb(139 0 0 / 0.3)",
      },
      keyframes: {
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
      },
      animation: { float: "float 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
