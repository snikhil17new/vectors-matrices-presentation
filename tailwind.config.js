/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyan': {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        'emerald': {
          400: '#34d399',
          500: '#10b981',
        },
        'pink': {
          400: '#f472b6',
          500: '#ec4899',
        }
      },
      animation: {
        'fadeIn': 'fadeIn 0.6s ease-in-out',
        'slideInUp': 'slideInUp 0.8s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
