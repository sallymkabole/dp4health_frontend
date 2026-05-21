import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#7C3AED",
          dark: "#6D28D9",
          darker: "#3B0764",
          light: "#DDD6FE",
          faint: "#F5F3FF"
        },
        saffron: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          400: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
          900: "#78350F"
        },
        dpteal: {
          50: "#E8F7EE",
          100: "#D1FAE5",
          200: "#86E1A8",
          400: "#10B981",
          600: "#047857",
          700: "#065F46",
          900: "#022C22"
        },
        dpblue: {
          50: "#F0F7FF",
          100: "#C4DFFA",
          400: "#378ADD",
          600: "#185FA5",
          900: "#0C3D6B"
        },
        dpred: {
          50: "#FFF1F0",
          100: "#FECDCA",
          400: "#C93030",
          600: "#A82020"
        },
        dpneutral: {
          50: "#FAFAFA",
          100: "#F4F2FB",
          200: "#E4E0F5",
          400: "#9C8EC4",
          600: "#6B5F94",
          800: "#2D1B5E",
          900: "#1A0F38"
        }
      },
      fontFamily: {
        sans: ["Avenir Next", "Inter", "system-ui", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"]
      },
      boxShadow: {
        violet: "0 12px 32px rgba(124,58,237,0.11)",
        soft: "0 2px 12px rgba(122,57,0,0.05)"
      }
    }
  },
  plugins: []
};

export default config;
