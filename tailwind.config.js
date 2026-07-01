export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Poppins", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      colors: {
        gold: {
          light: "#F3E5AB",
          DEFAULT: "#C8A24A",
          dark: "#99732B",
          pale: "#F5EFE6",
        },
        luxury: {
          charcoal: "#0F1219",
          black: "#080B11",
          goldBg: "#1C170E",
          goldBorder: "rgba(200, 162, 74, 0.15)",
        }
      },
      boxShadow: {
        'gold-glow': '0 0 15px rgba(200, 162, 74, 0.2)',
        'gold-glow-lg': '0 0 25px rgba(200, 162, 74, 0.4)',
      }
    },
  },
  plugins: [],
}
