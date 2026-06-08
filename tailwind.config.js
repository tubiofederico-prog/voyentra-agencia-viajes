/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4f9",
          100: "#d9e2ef",
          200: "#b3c5df",
          300: "#7f9fc4",
          400: "#4d72a3",
          500: "#2f5286",
          600: "#1f3a66",
          700: "#152a4d",
          800: "#0f1f3a",
          900: "#0a1628",
          950: "#060d1a",
        },
        gold: {
          50: "#fdf9ed",
          100: "#f9efc9",
          200: "#f2dd91",
          300: "#ecc858",
          400: "#e7b537",
          500: "#d99a23",
          600: "#bd771c",
          700: "#9c5719",
          800: "#80451b",
          900: "#6b3a19",
        },
        sky2: {
          50: "#eff8ff",
          100: "#dbeefe",
          200: "#bfe2fe",
          300: "#93cffd",
          400: "#60b3fa",
          500: "#3b94f6",
          600: "#2576eb",
          700: "#1d5fd8",
          800: "#1e4eaf",
          900: "#1e448a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 3px rgba(15,31,58,0.04), 0 8px 24px rgba(15,31,58,0.06)",
        card: "0 1px 2px rgba(15,31,58,0.04), 0 4px 16px rgba(15,31,58,0.05)",
        glow: "0 0 0 1px rgba(231,181,55,0.2), 0 8px 30px rgba(231,181,55,0.12)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
