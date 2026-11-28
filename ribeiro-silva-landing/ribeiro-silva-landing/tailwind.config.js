/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Montserrat Variable"', 'Montserrat', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 950: '#0a1030', 900: '#101a4d', 800: '#172266', 700: '#1f2b6e', 600: '#2e419a', 500: '#3f56b8' },
        gold: { 200: '#f3e3b3', 300: '#ebd08a', 400: '#d9b75f', 500: '#c49a3c', 600: '#a87e27' },
        mist: '#eef1f9',
        ink: '#0e1538',
      },
      boxShadow: {
        card: '0 30px 60px -30px rgba(10,16,48,.45)',
        gold: '0 10px 30px -10px rgba(196,154,60,.55)',
      },
    },
  },
  plugins: [],
}
