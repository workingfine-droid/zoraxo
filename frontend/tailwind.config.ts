import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './index.html',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          navy: '#0A1F44',
          'navy-light': '#0D2847',
          'navy-dark': '#071629',
        },
        accent: {
          blue: '#00A8FF',
          cyan: '#00D9FF',
          electric: '#0099FF',
        },
        neutral: {
          'off-white': '#F8F9FA',
          'light-grey': '#F3F4F6',
          grey: '#6B7280',
          'dark-grey': '#374151',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.5rem, 7vw, 5.5rem)', { lineHeight: '1.1' }],
        'section-title': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.2' }],
        'large-text': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.75' }],
      },
      spacing: {
        '18': '4.5rem',
        '100': '25rem',
        '128': '32rem',
      },
      animation: {
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'marquee-reverse': 'marqueeReverse 40s linear infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.1)', opacity: '0.8' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(20px, -20px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'soft': '0 4px 24px rgba(0, 0, 0, 0.06)',
        'soft-lg': '0 10px 40px rgba(0, 0, 0, 0.1)',
        'glow-blue': '0 4px 24px rgba(0, 168, 255, 0.3)',
      },
    },
  },
  plugins: [],
}

export default config
