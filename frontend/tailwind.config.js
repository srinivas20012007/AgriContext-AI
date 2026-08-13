/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agri: {
          dark: '#0d1f18',
          card: '#132a21',
          border: '#1b3a2e',
          accent: '#2b9348',
          lightGreen: '#d8f3dc',
          emerald: '#40916c',
          gold: '#f77f00',
          danger: '#d90429',
          muted: '#80b996'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
