import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#faf9f6",
          dim: "#dbdad7",
          bright: "#faf9f6",
          lowest: "#ffffff",
          low: "#f4f3f0",
          container: "#efeeeb",
          high: "#e9e8e5",
          highest: "#e3e2df",
        },
        "on-surface": {
          DEFAULT: "#1b1c1a",
          variant: "#4c4546",
        },
        primary: {
          DEFAULT: "#000000",
          container: "#1b1b1b",
          fixed: "#e2e2e2",
        },
        "on-primary": {
          DEFAULT: "#ffffff",
          container: "#848484",
          fixed: "#1b1b1b",
        },
        secondary: {
          DEFAULT: "#635e51",
          container: "#e7dfce",
          fixed: "#eae2d1",
          "fixed-dim": "#cdc6b5",
        },
        "on-secondary": {
          DEFAULT: "#ffffff",
          container: "#676255",
        },
        outline: {
          DEFAULT: "#7e7576",
          variant: "#cfc4c5",
          hairline: "#b9b2a2",
        },
        walnut: {
          light: "#5a4332",
          DEFAULT: "#3d2817",
          dark: "#25180e",
        },
        brass: {
          light: "#d8be98",
          DEFAULT: "#c8a97e",
          dark: "#a6885c",
        },
      },
      spacing: {
        margin: "1.25rem",
        "margin-tablet": "3rem",
        "margin-desktop": "5rem",
        gutter: "1.5rem",
        "gutter-desktop": "2rem",
        "space-xs": "0.5rem",
        "space-sm": "0.75rem",
        "space-md": "1.25rem",
        "space-lg": "2rem",
        "space-xl": "3.5rem",
        "space-2xl": "7.5rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        outfit: ["var(--font-outfit)", "Outfit", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        sm: "0.25rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;

