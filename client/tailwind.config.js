/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        anmol: {
          red: '#C8102E',
          'red-dark': '#A30821',
          'red-light': '#FCECEF',
          gold: '#E0A030',
          'gold-light': '#F9F1DC',
          'gold-dark': '#BA7B16',
          jute: '#EFD9A8',
          'jute-light': '#F8F2E4',
          cream: '#FAF4E6',
          'cream-card': '#FFFDF9',
          soil: '#3B2A1A',
          'soil-muted': '#6C5846',
          green: '#2F6B3A',
          'green-light': '#EBF5ED',
        }
      },
      fontFamily: {
        serif: ['"Fraunces"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 4px 20px -2px rgba(59, 42, 26, 0.08), 0 2px 6px -1px rgba(59, 42, 26, 0.04)',
        'warm-hover': '0 12px 30px -4px rgba(59, 42, 26, 0.14), 0 4px 10px -2px rgba(59, 42, 26, 0.06)',
      }
    },
  },
  plugins: [],
}
