/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#dbe4ff',
          200: '#bac8ff',
          300: '#91a7ff',
          400: '#748ffc',
          500: '#5c7cfa',
          600: '#4c6ef5',
          700: '#4263eb',
          800: '#3b5bdb',
          900: '#364fc7',
          950: '#1e2a6b',
        },
        accent: {
          cyan: '#22d3ee',
          light: '#748ffc',
        },
        surface: {
          DEFAULT: '#0f1117',
          dark: '#0a0d14',
          elevated: '#161b22',
          muted: '#1c2128',
          light: '#ffffff',
          cream: '#fafafa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-hero':
          'linear-gradient(135deg, #0a0d14 0%, #0f1117 28%, #1e2a6b 52%, #364fc7 78%, #2b3f9e 100%)',
        'gradient-cta': 'linear-gradient(90deg, #4c6ef5 0%, #4263eb 100%)',
        'gradient-brand': 'linear-gradient(135deg, #4c6ef5 0%, #748ffc 50%, #4263eb 100%)',
        'gradient-card':
          'linear-gradient(135deg, rgba(76,110,250,0.15) 0%, rgba(34,211,238,0.10) 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(76, 110, 250, 0.25)',
        'glow-cyan': '0 0 40px rgba(34, 211, 238, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'gradient-flow': 'gradient-flow 12s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'gradient-flow': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
