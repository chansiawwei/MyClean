import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'sans-serif'],
      },
      colors: {
        midnight: {
          950: '#00020A',
          900: '#020817',
          800: '#0A0E1F',
          700: '#0F172A',
          600: '#1E293B',
          500: '#334155',
        },
        brand: {
          blue:      '#0EA5E9',
          bluedark:  '#0369A1',
          green:     '#10B981',
          greendark: '#059669',
        },
      },
      animation: {
        'pulse-slow':  'pulse 3s ease-in-out infinite',
        'marquee':     'marquee 30s linear infinite',
        'fade-up':     'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
