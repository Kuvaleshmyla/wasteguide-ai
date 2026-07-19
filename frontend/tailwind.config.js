/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF7F0',
        ink: '#20291F',
        forest: {
          50: '#EEF3EC',
          100: '#D7E4D2',
          200: '#AFC9A6',
          400: '#5E8F53',
          600: '#2F6146',
          700: '#234A36',
        },
        clay: {
          50: '#FBF1DE',
          400: '#D9A441',
          500: '#C98A2B',
          600: '#A8691C',
        },
        alert: {
          50: '#FDEDEC',
          500: '#C0392B',
          600: '#A6332A',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
