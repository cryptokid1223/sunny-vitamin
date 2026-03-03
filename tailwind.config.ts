import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sun: {
          50: "#FFFDF5",
          100: "#FFF9E0",
          200: "#FFF0B8",
          400: "#FFD93D",
          500: "#F5C518",
          600: "#D4A017",
        },
        coral: {
          400: "#FF8C6B",
          500: "#FF6B42",
        },
        sage: {
          50: "#F4F8F4",
          100: "#E8F0E8",
          200: "#C5DCC5",
          400: "#7FB57F",
          500: "#5A9E5A",
        },
        navy: {
          700: "#1E2A3A",
          800: "#151E2B",
          900: "#0D1520",
        },
        cream: {
          50: "#FFFCF7",
          100: "#FFF8EE",
          200: "#FFF0DD",
        },
        warm: {
          gray: "#8C8C8C",
          light: "#F5F3F0",
        },
      },
      borderRadius: {
        card: "24px",
        button: "100px",
        tag: "12px",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        accent: ["var(--font-accent)", "serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(0,0,0,0.04)",
        "sun-soft": "0 8px 32px rgba(255,217,61,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;

