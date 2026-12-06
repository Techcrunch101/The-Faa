/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#071530', 900: '#0A1F44', 800: '#10295A', 700: '#1B3A75', 100: '#E6EBF4', 50: '#F3F6FB' },
        leaf: { 700: '#1B6B34', 600: '#2A8A2F', 500: '#3E9B2A', 400: '#6AB82A', 100: '#E5F3DB', 50: '#F2F9EC' },
        forest: { 50: '#F2F9EC', 100: '#E5F3DB', 600: '#2A8A2F', 700: '#1B6B34', 800: '#14522A' },
        ink: { DEFAULT: '#14213D', soft: '#4A5877', mute: '#6B7794' },
        line: '#E3E8F0',
      },
      fontFamily: { sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '72rem' },
      boxShadow: { soft: '0 1px 2px rgba(10,31,68,.04), 0 8px 24px -12px rgba(10,31,68,.12)' },
    },
  },
  plugins: [],
}
