module.exports = {

  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        jewelry: {
          gold: "#C5A059",
          dark: "#1A1A1A",
          cream: "#F9F7F2",
          charcoal: "#333333",
        },
      },
      fontFamily: {
        display: ["\"Playfair Display\"", "serif"],
        body: ["\"Montserrat\"", "sans-serif"],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
    require("@tailwindcss/line-clamp"),
    require("tailwindcss-animate"),
  ],
};
