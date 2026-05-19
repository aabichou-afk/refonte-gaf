import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // GAF brand
        navy: {
          DEFAULT: "#243040",
          50: "#f3f5f8",
          100: "#e6ebf0",
          200: "#c6d2dd",
          300: "#9eb1c4",
          400: "#6e89a6",
          500: "#4d6a8a",
          600: "#3c5572",
          700: "#314660",
          800: "#243040", // base
          900: "#161e2b",
          950: "#0e141d",
        },
        ink: {
          DEFAULT: "#161922",
          900: "#161922",
        },
        steel: "#565969",
        accent: {
          DEFAULT: "#78b742", // green eco
          50: "#f3faea",
          100: "#e3f4d0",
          200: "#c5e8a3",
          300: "#9ed46e",
          400: "#78b742",
          500: "#5f9b2f",
          600: "#487922",
          700: "#3a5d1d",
          800: "#314b1c",
          900: "#2b401b",
        },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
        display: ["var(--font-montserrat)", "Montserrat", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.12em",
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(36,48,64,0.18)",
        card: "0 4px 24px -8px rgba(22,25,34,0.10)",
      },
      backgroundImage: {
        "navy-gradient":
          "linear-gradient(135deg, #1b2433 0%, #243040 50%, #2c3a4f 100%)",
        "ink-gradient":
          "linear-gradient(180deg, #161922 0%, #1f2a3a 100%)",
        "accent-gradient":
          "linear-gradient(135deg, #5f9b2f 0%, #78b742 100%)",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-reverse": "marquee-reverse 36s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out both",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
