/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { space: "#080b1b", panel: "#111632", violet: "#8558ff", cyan: "#53d6ff" },
    boxShadow: { neon: "0 0 28px rgba(132,88,255,.35)" }
  }},
  plugins: []
};
