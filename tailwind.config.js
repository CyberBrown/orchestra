/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Orchestra-themed colors (deep blues, purples, golds)
        'orchestra': {
          'navy': '#1a1f3a',
          'blue': '#2d3561',
          'purple': '#4a3f7a',
          'gold': '#d4af37',
          'light-gold': '#f0d68c',
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
