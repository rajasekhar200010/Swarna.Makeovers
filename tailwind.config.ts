import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        rosegold: "#D4A373",
        champagne: "#E9C46A",
        ivory: "#FAF7F2",
        charcoal: "#2B2B2B",
        blush: "#F5D5D8"
      },
      boxShadow: {
        luxe: "0 14px 40px rgba(43, 43, 43, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
