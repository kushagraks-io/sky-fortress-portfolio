import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          blue: '#38BDF8',
          azure: '#0EA5E9',
          cyan: '#06B6D4',
          light: '#BAE6FD',
        },
        gold: {
          DEFAULT: '#F59E0B',
          amber: '#FBBF24',
          sunflower: '#FCD34D',
          light: '#FEF3C7',
        },
        emerald: {
          DEFAULT: '#10B981',
          lime: '#84CC16',
          mint: '#6EE7B7',
        },
        fortress: {
          glass: 'rgba(255,255,255,0.07)',
          'glass-border': 'rgba(255,255,255,0.15)',
          'glass-hover': 'rgba(255,255,255,0.12)',
          dark: '#0A0F1E',
          deeper: '#060B14',
          mid: '#0F1729',
        },
        turquoise: '#2DD4BF',
        aqua: '#67E8F9',
      },
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'sky-gradient': 'linear-gradient(180deg, #0A1628 0%, #0D2044 30%, #1A3A6B 60%, #2A5CA8 80%, #38BDF8 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F59E0B, #FCD34D, #F59E0B)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))',
        'fortress-glow': 'radial-gradient(ellipse at center, rgba(56,189,248,0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'sky-glow': '0 0 40px rgba(56,189,248,0.3), 0 0 80px rgba(56,189,248,0.1)',
        'gold-glow': '0 0 30px rgba(245,158,11,0.4), 0 0 60px rgba(245,158,11,0.1)',
        'emerald-glow': '0 0 30px rgba(16,185,129,0.4)',
        glass: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glass-hover': '0 16px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'drift': 'drift 15s ease-in-out infinite',
        'banner': 'banner 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'particle': 'particle 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '33%': { transform: 'translateX(30px) translateY(-10px)' },
          '66%': { transform: 'translateX(-20px) translateY(10px)' },
        },
        banner: {
          '0%, 100%': { transform: 'skewX(-2deg) scaleX(0.98)' },
          '50%': { transform: 'skewX(2deg) scaleX(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        particle: {
          '0%': { transform: 'translateY(0) translateX(0) scale(1)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-120px) translateX(40px) scale(0)', opacity: '0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
