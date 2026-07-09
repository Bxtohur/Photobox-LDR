/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#FF006E',
          cyan: '#00D9FF',
          lime: '#39FF14',
          orange: '#FF6B35',
          purple: '#B537F2',
          yellow: '#FFFD38',
        },
        dark: {
          bg: '#0A0E27',
          surface: '#1a1f3a',
          border: '#2d2d44',
        },
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
        mono: ['Courier New', 'monospace'],
      },
      fontSize: {
        'display': ['3.5rem', { lineHeight: '1.1', fontWeight: '900' }],
        'heading': ['2rem', { lineHeight: '1.2', fontWeight: '800' }],
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      boxShadow: {
        'neo': '4px 4px 0px rgba(0, 0, 0, 0.5)',
        'neo-lg': '8px 8px 0px rgba(0, 0, 0, 0.5)',
        'neon-pink': '0 0 20px rgba(255, 0, 110, 0.5)',
        'neon-cyan': '0 0 20px rgba(0, 217, 255, 0.5)',
      },
    },
  },
  plugins: [],
};
