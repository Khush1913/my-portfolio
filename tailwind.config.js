/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#05070f',
          surface: '#0c0e1a',
          surface2: '#161929',
          border: 'rgba(108, 99, 255, 0.18)',
        },
        primary: {
          DEFAULT: '#6c63ff',
          light: '#8b5cf6',
          dark: '#4f46e5'
        },
        secondary: {
          DEFAULT: '#00e5ff',
          light: '#67e8f9',
          dark: '#0891b2'
        },
        accent: {
          DEFAULT: '#ff6b9d',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
