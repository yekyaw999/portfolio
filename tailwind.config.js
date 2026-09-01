/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './content.js'],
  theme: {
    extend: {
      colors: {
        brand:   { DEFAULT: '#0e7490', light: '#22d3ee', dark: '#0c4a6e' },
        accent:  { DEFAULT: '#0f766e', light: '#2dd4bf' },
        surface: { DEFAULT: '#0a0f1e', card: '#0d1629', border: '#1e2d47' }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        'fade-up':    'fadeUp 0.7s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite'
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  }
}
