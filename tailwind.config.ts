import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nexora: {
          primary: '#00A9FF',
          secondary: '#20C4FF',
          accent: '#B6FF00',
          bg: '#071321',
          'bg-secondary': '#0B1929',
          card: '#0E2033',
          border: '#18334B',
          text: '#EAF2F8',
          muted: '#8A9BB0',
          // Light mode
          'light-bg': '#F4F7FA',
          'light-bg-secondary': '#FFFFFF',
          'light-card': '#FFFFFF',
          'light-border': '#D8E2EC',
          'light-text': '#0A1628',
          'light-muted': '#5A6B7D',
        },
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'grid-move': 'gridMove 20s linear infinite',
        'particle': 'particle 8s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease-in-out infinite',
        'text-reveal': 'textReveal 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-40px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(40px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gridMove: {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(-50px)' },
        },
        particle: {
          '0%, 100%': { opacity: '0', transform: 'translateY(0) scale(0)' },
          '20%': { opacity: '1', transform: 'translateY(-20px) scale(1)' },
          '80%': { opacity: '0.5', transform: 'translateY(-80px) scale(0.5)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        textReveal: {
          from: { opacity: '0', transform: 'translateY(100%)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(to right, rgba(0,169,255,0.05) 1px, transparent 1px),
                         linear-gradient(to bottom, rgba(0,169,255,0.05) 1px, transparent 1px)`,
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid-40': '40px 40px',
        'grid-60': '60px 60px',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(0,169,255,0.15)',
        'glow': '0 0 30px rgba(0,169,255,0.2)',
        'glow-lg': '0 0 60px rgba(0,169,255,0.25)',
        'glow-accent': '0 0 20px rgba(182,255,0,0.15)',
        'card': '0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(24,51,75,0.5)',
        'card-hover': '0 8px 40px rgba(0,169,255,0.15), 0 0 0 1px rgba(0,169,255,0.3)',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in-out': 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
};

export default config;
