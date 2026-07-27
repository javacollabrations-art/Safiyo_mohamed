/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080a0b',
        midnight: '#111416',
        primary: '#82b12f',
        wine: '#789e30',
        canvas: '#0c0e0f',
        line: '#2b2e30',
        slate: {
          400: '#c8d0d7',
          500: '#aab4bd',
        },
      },
      fontFamily: {
        sans: ['Public Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 22px 60px rgba(0, 0, 0, 0.24)',
        lift: '0 28px 80px rgba(0, 0, 0, 0.42)',
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #8fbd36 0%, #7da92e 52%, #688f25 100%)',
      },
    },
  },
  plugins: [],
};
