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
        brand: {
          dark: "#070c18",
          navy: "#0c1428",
          cyan: "#22d3ee",
          blue: "#0284c7",
          orange: "#f97316",
        },
      },
    },
  },
  plugins: [],
};
export default config;
