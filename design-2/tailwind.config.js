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
        'primary': '#3b82f6', // blue-500
        'primary-hover': '#2563eb', // blue-600
        'secondary': '#f59e0b', // amber-500
        'accent': '#ec4899', // pink-500

        'light-bg': '#f0f9ff', // blue-50
        'light-text': '#0c4a6e', // cyan-900
        'dark-bg': '#1e1b4b', // indigo-950
        'dark-text': '#e0e7ff', // indigo-100

        'light-card': '#ffffff',
        'dark-card': '#312e81', // indigo-900

        'light-border': '#bae6fd', // sky-200
        'dark-border': '#4338ca', // indigo-700
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      fontFamily: {
        // Using a playful, rounded font would be ideal here.
        // For simplicity, we stick to the default sans-serif font.
        // 'sans': ['Quicksand', 'sans-serif'],
      },
      animation: {
        'confetti': 'confetti 0.8s ease-out forwards',
      },
      keyframes: {
        confetti: {
            '0%': { transform: 'translateY(0%) scale(1)', opacity: 1 },
            '100%': { transform: 'translateY(100px) scale(0)', opacity: 0 },
        }
      }
    },
  },
  plugins: [],
}
