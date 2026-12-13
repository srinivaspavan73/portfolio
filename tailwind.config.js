/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#08110E',
        'emerald-glass': '#0E1A16',
        ivory: '#F5EFE6',
        sage: '#A3B1AC',
        copper: {
          DEFAULT: '#EA580C',
          light: '#F97316',
        },
        botanical: '#10B981',
      },
      boxShadow: {
        'glass-rim': 'inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 24px 48px -12px rgba(0, 0, 0, 0.55)',
        'copper-glow': '0 12px 32px -8px rgba(234, 88, 12, 0.45)',
      },
    },
  },
  plugins: [],
};
