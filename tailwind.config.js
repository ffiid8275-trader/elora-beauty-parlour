/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: '#FFFDFC',
        blush: '#F8E9ED',
        dusty: {
          light: '#EDD5DC',
          DEFAULT: '#D9A7B3',
          dark: '#C08D9B',
        },
        rosegold: {
          light: '#D8BFA8',
          DEFAULT: '#B58B70',
          dark: '#96705A',
        },
        plum: {
          light: '#5C4A54',
          DEFAULT: '#392C32',
          soft: '#6B5A63',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(57, 44, 50, 0.08)',
        'glass-lg': '0 16px 48px rgba(57, 44, 50, 0.12)',
        card: '0 4px 24px rgba(57, 44, 50, 0.06)',
        'card-hover': '0 12px 40px rgba(217, 167, 179, 0.25)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
