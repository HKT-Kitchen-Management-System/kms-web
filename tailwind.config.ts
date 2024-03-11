import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        background: "#08211F",
        card: "#EAEBEB",
        jungleGreen: "#014D45",
        teal: "#07A991",
        primary: {
          50: "#effef7",
          100: "#dafeef",
          200: "#b8fadd",
          300: "#81f4c3",
          400: "#43e5a0",
          500: "#1acd81",
          600: "#0fa968",
          700: "#108554",
          800: "#126945",
          900: "#11563a",
          950: "#03301f",
        },
        secondary: {
          50: "#edfefe",
          100: "#d0f9fd",
          200: "#9df0f9",
          300: "#6be6f5",
          400: "#28d0e8",
          500: "#0cb3ce",
          600: "#0d8fad",
          700: "#12738c",
          800: "#185e72",
          900: "#184d61",
          950: "#0a3242",
        },
        error: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#ffc9c9",
          300: "#fda4a4",
          400: "#fa6f6f",
          500: "#f14242",
          600: "#0cb3ce",
          700: "#0d8fad",
          800: "#9b1919",
          900: "#801c1c",
          950: "#460909",
        }

      }
    },
  },
  plugins: [],
};
export default config;
