/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        brutal: "6px 6px 0 #000000",
        "brutal-sm": "4px 4px 0 #000000",
        "brutal-lg": "10px 10px 0 #000000",
      },
      colors: {
        canvas: {
          light: "#fff9e6",
          dark: "#171717",
        },
        ink: {
          light: "#000000",
          dark: "#faf5e9",
        },
      },
      fontFamily: {
        sans: ["Arial Black", "Impact", "system-ui", "sans-serif"],
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseBorder: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(-1deg)" },
        },
      },
      animation: {
        "float-in": "floatIn 220ms ease-out",
        "pulse-border": "pulseBorder 500ms ease-in-out",
      },
    },
  },
  plugins: [],
};
