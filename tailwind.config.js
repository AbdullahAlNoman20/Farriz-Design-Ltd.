/** @type {import('tailwindcss').Config} */
// Palette is derived from the two logos:
//  brand  = Farriz green (FDI leaf)        accent = Farriz gold (FDI crown + lettering)
//  navy   = TechOf deep navy               teal   = TechOf teal
// RULES (client brief): no box-shadow, no gradients anywhere in the UI.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    boxShadow: { none: 'none' },
    dropShadow: {},
    extend: {
      colors: {
        brand: { 50: '#effaf1', 100: '#d7f3dc', 200: '#b0e6bb', 300: '#7fd293', 400: '#4bb866', 500: '#25a04a', 600: '#0f8a3c', 700: '#0d6f33', 800: '#0e5a2c', 900: '#0c4a26', 950: '#062915' },
        accent: { 50: '#fff8eb', 100: '#ffeccb', 200: '#ffd896', 300: '#fcc062', 400: '#f5a935', 500: '#e08f17', 600: '#c27010', 700: '#a0560f', 800: '#824413', 900: '#6c3a13' },
        navy: { 50: '#eef3fb', 100: '#dae5f6', 200: '#b5caec', 300: '#85a8dd', 400: '#5a85cb', 500: '#3a68b6', 600: '#2a5299', 700: '#1f4179', 800: '#163060', 900: '#0c2454', 950: '#071634' },
        teal: { 50: '#ecf9fb', 100: '#d0f0f5', 200: '#a2e0ea', 300: '#66c8d9', 400: '#33acc3', 500: '#1b90a8', 600: '#0c849c', 700: '#0d6a7f', 800: '#115668', 900: '#124857' },
        ink: { 50: '#f6f7f9', 100: '#eceef2', 200: '#d5d9e2', 300: '#b1b9c9', 400: '#8691a8', 500: '#67728c', 600: '#525b73', 700: '#434a5e', 800: '#2f3446', 900: '#1b1e2a' }
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'], display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'sans-serif'] },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideInLeft: { '0%': { opacity: 0, transform: 'translateX(-18px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        slideInRight: { '0%': { opacity: 0, transform: 'translateX(24px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        scaleIn: { '0%': { opacity: 0, transform: 'scale(0.96)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        wiggle: { '0%,100%': { transform: 'rotate(0)' }, '20%': { transform: 'rotate(-14deg)' }, '40%': { transform: 'rotate(12deg)' }, '60%': { transform: 'rotate(-8deg)' }, '80%': { transform: 'rotate(5deg)' } },
        pulseDot: { '0%': { transform: 'scale(1)', opacity: 1 }, '100%': { transform: 'scale(2.2)', opacity: 0 } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        spinSlow: { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
        grow: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
        stitch: { '0%': { strokeDashoffset: 40 }, '100%': { strokeDashoffset: 0 } }
      },
      animation: {
        'fade-up': 'fadeUp .55s cubic-bezier(.2,.7,.2,1) both',
        'fade-in': 'fadeIn .4s ease both',
        'slide-left': 'slideInLeft .45s cubic-bezier(.2,.7,.2,1) both',
        'slide-right': 'slideInRight .4s cubic-bezier(.2,.7,.2,1) both',
        'scale-in': 'scaleIn .25s cubic-bezier(.2,.7,.2,1) both',
        float: 'float 5s ease-in-out infinite',
        wiggle: 'wiggle .7s ease both',
        'pulse-dot': 'pulseDot 1.6s ease-out infinite',
        marquee: 'marquee 38s linear infinite',
        'spin-slow': 'spinSlow 40s linear infinite',
        grow: 'grow .9s cubic-bezier(.2,.7,.2,1) both',
        stitch: 'stitch 1.6s linear infinite'
      }
    }
  },
  plugins: []
};
