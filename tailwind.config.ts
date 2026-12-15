import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light & Catchy Brand Palette (inspired by the GOJO CINEMA logo)
        canvas: "#FFFDF9",
        surface: "#FFFFFF",
        blush: "#FFF1F4",
        skysoft: "#EFF6FF",
        lilac: "#F5F3FF",
        ink: "#0F172A",
        slatecopy: "#475569",
        crimson: {
          DEFAULT: "#E11D48",
          light: "#FB7185",
          dark: "#BE123C",
          soft: "#FFE4E6",
        },
        cobalt: {
          DEFAULT: "#2563EB",
          light: "#60A5FA",
          dark: "#1D4ED8",
          soft: "#DBEAFE",
        },
        violetbrand: {
          DEFAULT: "#7C3AED",
          soft: "#EDE9FE",
        },
        amberwarm: {
          DEFAULT: "#F59E0B",
          soft: "#FEF3C7",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 35px -12px rgba(15, 23, 42, 0.12)",
        "card-hover": "0 22px 45px -12px rgba(225, 29, 72, 0.18)",
        "crimson-glow": "0 10px 28px -6px rgba(225, 29, 72, 0.42)",
      },
    },
  },
  plugins: [],
};

export default config;
