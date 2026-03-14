/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        span: {
          teal:    '#3d9cb0',
          teal2:   '#5ab3c6',
          muted:   '#98b7b9',
          navy:    '#1a2e38',
          light:   '#f4f9fb',
          lighter: '#e8f4f7',
          white:   '#ffffff',
        },
      },
      fontFamily: {
        spartan: ['League Spartan', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.5s ease forwards',
        'marquee':    'marquee 30s linear infinite',
        'fill-bar':   'fillBar 1.2s ease forwards',
        'pulse-dot':  'pulseDot 2s infinite',
      },
      keyframes: {
        fadeUp:   { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        marquee:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        fillBar:  { from: { width: '0%' }, to: { width: 'var(--bar-width)' } },
        pulseDot: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.4', transform: 'scale(0.75)' } },
      },
    },
  },
  plugins: [],
}
