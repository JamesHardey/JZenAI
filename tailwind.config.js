/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        zen: {
          black: "#000000",
          glass: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.1)",
          text: {
            primary: "#FFFFFF",
            secondary: "rgba(255, 255, 255, 0.7)",
            muted: "rgba(255, 255, 255, 0.4)",
          },
        },
        accent: {
          indigo: "#6366f1",
          rose: "#f43f5e",
          emerald: "#10b981",
          amber: "#f59e0b",
          teal: "#14b8a6",
        },
      },
      fontFamily: {
        sans: ["Outfit-Regular", "System"],
        "outfit-medium": ["Outfit-Medium", "System"],
        "outfit-bold": ["Outfit-Bold", "System"],
        serif: ["Georgia", "System"],
      },
    },
  },
  plugins: [],
};
