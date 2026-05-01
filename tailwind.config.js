/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        care: {
          ink: "#17324d",
          teal: "#1f7a6d",
          mint: "#d8f1e8",
          blue: "#dcecf7",
          warm: "#f6b76b",
          cream: "#fffaf1",
        },
      },
      boxShadow: {
        soft: "0 20px 55px rgba(23, 50, 77, 0.12)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
