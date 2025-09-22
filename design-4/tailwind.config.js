/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Light/Dark mode for this design will be more subtle
  theme: {
    extend: {
      colors: {
        'primary': '#00f6ff', // electric cyan
        'primary-hover': '#00d1d8',
        'accent': '#ff00c1', // vibrant magenta

        'dark-bg': '#0f0c29', // deep purple/blue
        'dark-text': '#f0f8ff', // alice blue (off-white)

        'light-bg': '#eef2f3', // very light gray for light mode
        'light-text': '#2c3e50', // dark slate for light mode

        'glass-dark': 'rgba(26, 26, 46, 0.5)', // for cards on dark bg
        'glass-light': 'rgba(255, 255, 255, 0.5)', // for cards on light bg
      },
      fontFamily: {
        'sans': ['"Inter"', 'sans-serif'],
        'display': ['"Orbitron"', 'sans-serif'], // A futuristic display font
      },
      boxShadow: {
        'glow-primary': '0 0 15px 5px rgba(0, 246, 255, 0.2)',
        'glow-accent': '0 0 15px 5px rgba(255, 0, 193, 0.2)',
      },
      animation: {
        'gradient-pan': 'gradient-pan 6s ease infinite',
      },
      keyframes: {
        'gradient-pan': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
      },
    },
  },
  plugins: [],
}
