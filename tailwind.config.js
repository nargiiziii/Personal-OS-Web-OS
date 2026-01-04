/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'os-bg': '#111111',
        'os-bg-dark': '#0A0A1A',
        'os-accent': '#A78BFA',
        'os-highlight': '#8BEAFF',
        'os-text': '#E0E0E0',
        'os-dark': '#1A1A1A',
        'os-border': '#333333',
      },
      fontFamily: {
        'mono': ['"Fira Code"', 'monospace'],
        'sans': ['"Inter"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out forwards',
        'scale-up': 'scaleUp 0.2s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
