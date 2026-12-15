/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ifet: {
          navy: '#0A224E',
          navyDark: '#071838',
          royal: '#0F3D91',
          blue: '#1E64D8',
          ice: '#EFF6FF',
          sky: '#0284C7',
          soft: '#F1F5F9',
          gold: '#D97706',
          amber: '#EAB308',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(10, 34, 78, 0.10)',
        'card-hover': '0 22px 44px -16px rgba(15, 61, 145, 0.18)',
        glow: '0 10px 30px -8px rgba(30, 100, 216, 0.22)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
