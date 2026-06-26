import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9F5EF',
        sage: '#A4B8A3',
        sand: '#E7D9C8',
        warm: '#D8BFAE',
        soft: '#F7F2EA'
      },
      boxShadow: {
        neu: '12px 12px 24px rgba(209, 196, 180, 0.18), -12px -12px 24px rgba(255, 255, 255, 0.85)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config
