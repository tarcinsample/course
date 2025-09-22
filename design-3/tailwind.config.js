/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#0d47a1', // a deep navy blue
        'primary-hover': '#0b3b84',
        'accent': '#00796b', // a professional teal
        'accent-hover': '#006054',

        'light-bg': '#f5f7fa', // a very light gray
        'light-text': '#263238', // dark slate gray
        'dark-bg': '#1e293b', // slate-800
        'dark-text': '#e2e8f0', // slate-200

        'light-card': '#ffffff',
        'dark-card': '#334155', // slate-700

        'light-border': '#cfd8dc', // blue-gray-200
        'dark-border': '#475569', // slate-600
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'], // A clean, professional font
      }
    },
  },
  plugins: [],
}
