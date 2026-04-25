/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brandYellow: "#F2A900",
        brandGold: "#F2A900",
      },
      fontFamily: {
        theera: ["Libre Baskerville", "serif"],
        serif: [
          "Playfair Display",
          "Cinzel",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.06)",
        gold: "0 15px 35px rgba(242, 169, 0, 0.15)",
      },
      transitionDuration: {
        600: "600ms",
      },
      animation: {
        fade: "fade 0.6s ease-in-out",
      },
      keyframes: {
        fade: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};


