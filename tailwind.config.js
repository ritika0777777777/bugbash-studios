/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090909',
        graphite: '#191919',
        'graphite-elevated': '#141414',
        champagne: '#D6B46A',
        'muted-gold': '#A88A4A',
        platinum: '#D8D8D8',
        ivory: '#F5F0E6',
        'soft-grey': '#A6A6A6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderColor: {
        'subtle-gold': 'rgba(214, 180, 106, 0.22)',
      },
      boxShadow: {
        'gold-hairline': '0 0 0 1px rgba(214, 180, 106, 0.22)',
        'gold-glow': '0 12px 40px -15px rgba(214, 180, 106, 0.18)',
        'obsidian-depth': '0 24px 60px -20px rgba(0, 0, 0, 0.85)',
      },
      backgroundImage: {
        'gold-sheen':
          'linear-gradient(135deg, #D6B46A 0%, #E6CC8E 45%, #A88A4A 100%)',
        'graphite-surface':
          'linear-gradient(180deg, rgba(25,25,25,0.92) 0%, rgba(15,15,15,0.98) 100%)',
      },
    },
  },
  plugins: [],
};
