/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#070605',
          900: '#0e0c0a',
          850: '#14120f',
          800: '#1c1915',
          700: '#27231d',
        },
        gold: {
          100: '#f8efd7',
          200: '#efdba7',
          300: '#e2c278',
          400: '#d4af64',
          500: '#c19948',
          600: '#9e7a33',
          700: '#7a5c22',
        },
        ivory: '#faf7f2',
      },
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Didot', 'Georgia', 'serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -15px rgba(0, 0, 0, 0.75)',
        gold: '0 12px 35px -8px rgba(212, 175, 100, 0.28)',
      },
    },
  },
  plugins: [],
};
