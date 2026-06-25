/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        sage: "#A8CBB7",
        lavender: "#DCCFF3",
        skysoft: "#BEE3F8",
        ivory: "#FAFAF7",
        mist: "#F3F4F6",
        charcoal: "#333333",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(51, 51, 51, 0.09)",
        glow: "0 18px 55px rgba(168, 203, 183, 0.24)",
      },
    },
  },
  plugins: [],
};
