/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Սա թույլ է տալիս Tailwind-ին կարդալ բոլոր React ֆայլերը
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}