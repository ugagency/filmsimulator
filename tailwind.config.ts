import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0e3a56",
          50: "#eef5f8",
          100: "#d3e5ec",
          200: "#a7cbd9",
          300: "#7bb1c6",
          400: "#4f97b3",
          500: "#2f7796",
          600: "#1c5975",
          700: "#0e3a56",
          800: "#0b2e44",
          900: "#082232",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
