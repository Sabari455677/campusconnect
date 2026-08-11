/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F6F1",
        ink: "#152A20",
        green: {
          DEFAULT: "#1F7A4D",
          dark: "#155A38",
          light: "#DCEEE0",
        },
        gold: {
          DEFAULT: "#D9A441",
          dark: "#B9812A",
          light: "#F6E7C4",
        },
        coral: {
          DEFAULT: "#E1584B",
          light: "#FBDFDA",
        },
        slate: {
          soft: "#5B685F",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle, rgba(21,42,32,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grain: "10px 10px",
      },
    },
  },
  plugins: [],
};
