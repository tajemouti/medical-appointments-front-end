/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        porcelain: '#F6FAFA',
        mist: '#DCE7E7',
        ink: '#0F172A',
        tealclinical: {
          DEFAULT: '#0D9488',
          dark: '#0F766E',
          luminous: '#2DD4BF',
          mint: '#CCFBF1',
        },
        coralvital: '#F43F5E',
        nightshift: {
          canvas: '#0B131E',
          surface: '#131F2E',
          border: '#1F3147',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Cairo', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
