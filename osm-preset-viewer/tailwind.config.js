/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono:    ['"JetBrains Mono"', 'monospace'],
        display: ['Syne', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      colors: {
        bg:       '#0a0e1a',
        surface:  '#111827',
        surface2: '#1a2234',
        surface3: '#1f2d42',
        border:   '#2a3a52',
        accent:   '#22d3ee',
        accent2:  '#818cf8',
        accent3:  '#34d399',
        warn:     '#f59e0b',
        danger:   '#f87171',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
        shimmer:      'shimmer 1.5s infinite',
        'spin-slow':  'spin 2s linear infinite',
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.3s ease-out',
      },
      keyframes: {
        shimmer:  { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(100%)' } },
        fadeIn:   { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp:  { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
