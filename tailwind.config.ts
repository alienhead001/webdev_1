import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  "#f2f7f2",
          100: "#deeede",
          200: "#beddbe",
          300: "#91c491",
          400: "#5fa35f",
          500: "#3d803d",
          600: "#2d6630",
          700: "#245227",
          800: "#1e421f",
          900: "#19371a",
          950: "#0c1f0d",
        },
        earth: {
          50:  "#fdf8f2",
          100: "#f7edde",
          200: "#edd8bb",
          300: "#dfbc90",
          400: "#cf9a62",
          500: "#c07d41",
          600: "#a86535",
          700: "#8a4e2c",
          800: "#703f27",
          900: "#5c3524",
        },
        gold: {
          300: "#f5d87a",
          400: "#e9c44a",
          500: "#d4a82f",
          600: "#b88a1e",
          700: "#9a6f14",
        },
        cream: {
          50:  "#fefdf9",
          100: "#faf7ed",
          200: "#f4edd6",
          300: "#eadfbb",
        },
        charcoal: {
          800: "#1c1c1c",
          900: "#111111",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans:  ["var(--font-dm-sans)",   "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.1",  letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 3.5vw, 2.75rem)", { lineHeight: "1.2" }],
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulse_ring: {
          "0%":   { transform: "scale(0.9)", opacity: "0.8" },
          "70%":  { transform: "scale(1.3)", opacity: "0" },
          "100%": { transform: "scale(1.3)", opacity: "0" },
        },
      },
      animation: {
        "fade-up":    "fade-up 0.6s ease-out both",
        "fade-in":    "fade-in 0.5s ease-out both",
        "pulse-ring": "pulse_ring 1.8s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite",
      },
      boxShadow: {
        warm: "0 4px 32px rgba(196, 120, 65, 0.12)",
        card: "0 2px 16px rgba(28, 28, 28, 0.08), 0 8px 32px rgba(28, 28, 28, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
