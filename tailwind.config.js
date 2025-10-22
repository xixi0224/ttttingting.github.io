/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        treasure: {
          gold: '#d4af37',
          brown: '#8b5a2b',
          dark: '#8b4513',
          light: '#f5f1e6',
          success: '#2e7d32',
          danger: '#d32f2f'
        }
      },
      fontFamily: {
        adventure: ['"Trebuchet MS"', 'sans-serif']
      }
    }
  },
  plugins: []
}