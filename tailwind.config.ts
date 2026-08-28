import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm luxury palette — avoids pure black / pure white.
        cream: {
          50: "#fbf8f3",
          100: "#f6efe4",
          200: "#eaddc8",
        },
        sand: {
          100: "#efe4d3",
          200: "#e3d2b8",
          300: "#d3ba95",
          400: "#c2a273",
        },
        bronze: {
          400: "#b08d57",
          500: "#9a7744",
          600: "#8a6a3f",
          700: "#6f5432",
        },
        gold: {
          300: "#e7c98f",
          400: "#d9b26a",
          500: "#c99a4c",
        },
        charcoal: {
          700: "#2a2724",
          800: "#211e1b",
          900: "#1a1815",
          950: "#131110",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.18em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(80, 60, 30, 0.25)",
        lift: "0 30px 70px -25px rgba(80, 60, 30, 0.4)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
