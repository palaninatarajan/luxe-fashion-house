/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        luxe: {
          black: '#0E0E0E',
          charcoal: '#1A1A1A',
          ivory: '#FAF8F5',
          cream: '#F3EFE7',
          white: '#FFFFFF',
          gold: '#C6A769',
          'gold-dark': '#A8894B',
          muted: '#6E6A63',
          border: '#E5DFD5',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.22em',
      },
    },
  },
  plugins: [],
};
