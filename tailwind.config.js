/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1e3a5f',
          light: '#2d4a6f',
          dark: '#152a45',
        },
        accent: {
          DEFAULT: '#e85d04',
          light: '#f48c06',
          dark: '#dc2f02',
        },
        surface: {
          light: '#f1f5f9',
          DEFAULT: '#e2e8f0',
        },
      },
      transitionDuration: {
        theme: '300ms',
      },
    },
  },
  plugins: [],
}
