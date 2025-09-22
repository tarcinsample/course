/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        'primary': '#4f46e5', // indigo-600
        'primary-hover': '#4338ca', // indigo-700
        'secondary': '#6b7280', // gray-500
        'light-bg': '#f9fafb', // gray-50
        'light-text': '#111827', // gray-900
        'dark-bg': '#111827', // gray-900
        'dark-text': '#f9fafb', // gray-50
        'light-card': '#ffffff',
        'dark-card': '#1f2937', // gray-800
        'light-border': '#e5e7eb', // gray-200
        'dark-border': '#374151', // gray-700
      }
    },
  },
  plugins: [],
}
