/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Brand-Farben kommen aus CSS-Variablen in src/index.css (:root)
      // → Rebranding = nur dort die Hex-Werte ändern, sonst nichts.
      colors: {
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        dark: "rgb(var(--color-dark) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        light: "rgb(var(--color-light) / <alpha-value>)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
