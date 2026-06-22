/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#05060f',
          900: '#0a0b1a',
          800: '#0f1124',
          700: '#161936',
        },
        cyan: {
          glow: '#22d3ee',
        },
        violet: {
          glow: '#a855f7',
        },
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #22d3ee 0%, #818cf8 50%, #a855f7 100%)',
        'grad-soft': 'linear-gradient(135deg, rgba(34,211,238,0.15), rgba(168,85,247,0.15))',
        'radial-glow': 'radial-gradient(circle at center, rgba(34,211,238,0.18), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(34,211,238,0.45)',
        'glow-violet': '0 0 50px -12px rgba(168,85,247,0.5)',
        card: '0 8px 40px -12px rgba(0,0,0,0.6)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-22px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-30px) translateX(15px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
