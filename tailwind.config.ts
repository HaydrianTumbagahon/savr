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
        neu: 'inset 4px 4px 12px rgba(15, 23, 42, 0.08), inset -4px -4px 12px rgba(255, 255, 255, 0.84), 0 20px 55px rgba(15, 23, 42, 0.10)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config
