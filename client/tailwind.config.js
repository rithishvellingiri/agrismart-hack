/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f0',
          100: '#dcf1dc',
          200: '#bbe1bc',
          300: '#8ec990',
          400: '#5ba85f',
          500: '#3d8c41',
          600: '#2e7032',
          700: '#26592a',
          800: '#214724',
          900: '#1c3b1e',
          950: '#0f2110',
        },
        earth: {
          50: '#f8f6f3',
          100: '#eee9e1',
          200: '#ddcfbc',
          300: '#c5ae90',
          400: '#ae8c69',
          500: '#9b7654',
          600: '#8c6549',
          700: '#75523e',
          800: '#604437',
          900: '#4e392f',
          950: '#291d18',
        }
      },
      borderRadius: {
        '2xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
