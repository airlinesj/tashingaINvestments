import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#14532D",
        "forest-deep": "#0F3D21",
        mint: "#DCFCE7",
        ink: "#0F172A",
        body: "#475569",
        canvas: "#F4F7F5",
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ["Nunito Sans Variable", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 30px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
