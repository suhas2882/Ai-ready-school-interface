/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink:          "#0A0E1A",
        surface:      "#111827",
        slate:        "#1B2236",
        muted:        "#6B7A9A",
        ghost:        "#A8B4CC",
        accent:       "#4F6EF7",
        "accent-lt":  "#7B93FF",
        "accent-dim": "#1E2D6E",
        gold:         "#E8C46A",
        emerald:      "#34D399",
        rose:         "#F87171",
        amber:        "#FBBF24",
      },
    },
  },
  plugins: [],
};
