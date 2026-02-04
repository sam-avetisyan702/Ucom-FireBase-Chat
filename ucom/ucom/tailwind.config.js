/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        goRight: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100px)' }
        },
        goLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100px)' }
        }
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'goRight': 'goRight 2s ease-out forwards',
        'goLeft': 'goLeft 2s ease-out forwards'
      }
    },
  },
  plugins: [],
}