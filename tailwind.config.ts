import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        verde: {
          50: "#eef5f0",
          100: "#d8e8dc",
          200: "#aecdb8",
          300: "#7fad8f",
          400: "#56906c",
          500: "#3a7252",
          600: "#2a5a40",
          700: "#214733",
          800: "#1a3a2a",
          900: "#142e21",
          950: "#0c1f15",
        },
        cream: {
          50: "#fbf8f1",
          100: "#f6f1e4",
          200: "#ede4cd",
          300: "#e0d2b2",
        },
        clay: {
          400: "#d97f4a",
          500: "#c4622d",
          600: "#a84f21",
          700: "#8a3f1a",
        },
        gold: {
          400: "#e0b35c",
          500: "#d3a041",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "76rem",
      },
    },
  },
  plugins: [],
};

export default config;
