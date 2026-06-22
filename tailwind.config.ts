import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#0A0A0F',
        surface: '#111118',
        elevated: '#1C1C28',
        violet: '#6C47FF',
        neon: '#00FFB2',
        muted: '#8B8B9E',
        border: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        clash: ['Clash Display', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem,7vw,6rem)', { lineHeight: '1.0', letterSpacing: '-0.05em' }],
        'display-lg': ['clamp(2rem,4.5vw,3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.04em' }],
        'display-md': ['clamp(1.5rem,3vw,2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.03em' }],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6C47FF, #00FFB2)',
        'gradient-dark': 'linear-gradient(135deg, #0A0A0F 0%, #1C1C28 50%, #0A0A0F 100%)',
        'gradient-violet-glow': 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(108,71,255,0.22), transparent)',
      },
      animation: {
        'drift-1': 'drift1 8s ease-in-out infinite alternate',
        'drift-2': 'drift2 10s ease-in-out infinite alternate',
        'marquee': 'marquee 24s linear infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'scan-line': 'scanLine 2s ease infinite',
        'fade-up': 'fadeUp 0.8s ease both',
      },
      keyframes: {
        drift1: {
          from: { transform: 'translate(0,0) scale(1)' },
          to: { transform: 'translate(-40px, 40px) scale(1.1)' },
        },
        drift2: {
          from: { transform: 'translate(0,0)' },
          to: { transform: 'translate(30px, -30px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        scanLine: {
          to: { left: '100%' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
