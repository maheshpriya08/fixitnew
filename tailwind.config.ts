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
        ink: "#0B1220",
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          600: "#475569",
          700: "#334155",
        },
        brand: {
          blue: "#1450C4",
          blueDeep: "#0B2E73",
          blueLight: "#3B82F6",
          emerald: "#0E9E6E",
          emeraldDeep: "#066C4B",
          emeraldLight: "#34D399",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(11, 46, 115, 0.12)",
        glow: "0 0 0 1px rgba(255,255,255,0.4) inset, 0 20px 60px -15px rgba(20,80,196,0.35)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0B2E73 0%, #1450C4 55%, #0E9E6E 100%)",
        "brand-radial": "radial-gradient(circle at 20% 20%, rgba(20,80,196,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(14,158,110,0.16), transparent 40%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
