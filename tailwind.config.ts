import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ice: {
          50: "#f4fbff",
          100: "#e3f5ff",
          200: "#bce8ff",
          300: "#7fd5ff",
          400: "#38bdf8",
          500: "#0ea5e9"
        },
        pengu: {
          navy: "#102033",
          dusk: "#24364f",
          blush: "#ffb7a4",
          cream: "#fffaf0",
          mint: "#c8f5dd",
          gold: "#ffd36e"
        }
      },
      boxShadow: {
        cozy: "0 18px 50px rgba(16, 32, 51, 0.12)",
        glow: "0 0 26px rgba(56, 189, 248, 0.48)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
