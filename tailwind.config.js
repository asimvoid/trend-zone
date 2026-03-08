/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        "background-light": "#FFFFFF",
        "background-dark": "#0A0A0A",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        signature: ["Playfair Display", "serif"],
      },
      borderRadius: {
        DEFAULT: "1.5rem",
        "2xl": "2rem",
        "3xl": "3rem",
      },
    },
  },
};
