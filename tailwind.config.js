module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    
    extend: {
      colors: {
        primary: "#00BEFA",
        text_primary: "#333",
        coffee: {
          0: "#FFF",
          50: "#FAF7F4",
          100: "#F5F1EB",
          200: "#E8DFD5",
          300: "#D4C4B0",
          400: "#B39B7D",
          500: "#8B7355",
          600: "#6B5744",
          700: "#4A3C2E",
          800: "#3C2A1E",
          900: "#2A1D14",
        },
        accent: {
          orange: "#D4763B",
          brown: "#8B5A2B",
        },
      },
      fontFamily: {
        sans: ["Manrope"],
      },
      screens: {
        desktop: "1201px",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("tailwind-scrollbar"),
    require("@tailwindcss/typography"),
  ],
};
