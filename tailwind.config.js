/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f4f7f2",
        secondary: "#ffffff",
        accent: "#1f9d3a",
        "accent-dark": "#16752c",
        lime: "#8CFF2A",
        ink: "#142016",
        muted: "#5b675c",
        line: "#dce6d8",
        card: "#ffffff",
        cta: "#1f9d3a",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(20, 32, 22, 0.08)",
        lift: "0 16px 40px rgba(20, 32, 22, 0.12)",
      },
    },
  },
  plugins: [],
};
