/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.15)",
      },
      colors: {
        brand: {
          50: "#eefdf7",
          100: "#d4f7e7",
          500: "#16a34a",
          600: "#15803d",
          700: "#166534",
        },
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "float-in": "floatIn 450ms ease-out forwards",
      },
    },
  },
  plugins: [],
};
