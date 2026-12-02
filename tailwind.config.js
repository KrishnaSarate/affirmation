/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#2A1F24",
          mute: "#8A6F78",
        },
        leaf: "#C23A6B",
        clay: "#E11D48",
        cream: "#FFFFFF",
        line: "rgba(42,31,36,0.1)",
        soft: "rgba(42,31,36,0.06)",
      },
      fontFamily: {
        display: ["Fraunces_600SemiBold"],
        body: ["DMSans_400Regular"],
        medium: ["DMSans_500Medium"],
        semibold: ["DMSans_600SemiBold"],
        quote: ["Fraunces_500Medium"],
      },
    },
  },
  plugins: [],
};
