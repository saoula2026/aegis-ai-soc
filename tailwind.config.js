/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Cairo"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        arabic: ['"Cairo"', '"IBM Plex Sans"', 'sans-serif'],
      },
      colors: {
        obsidian: {
          950: '#060A13',
          900: '#0B1120',
          850: '#10182B',
          800: '#162038',
          700: '#22304F',
        },
        porcelain: {
          50: '#F7F9FC',
          100: '#EFF3F8',
          200: '#E2E8F0',
          300: '#CBD5E1',
        },
        aegis: {
          accent: '#0EA5E9',
          accentDark: '#0284C7',
          emerald: '#10B981',
          amber: '#F59E0B',
          crimson: '#EF4444',
        },
      },
    },
  },
  plugins: [],
};
