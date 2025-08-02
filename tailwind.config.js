/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0f0f0f',
          800: '#1a1a1a',
          700: '#2d2d2d',
        },
        gradient: {
          start: '#1e1e1e',
          end: '#3a3a3a'
        }
      },
      fontFamily: {
        arabic: ['"Noto Naskh Arabic"', 'serif'],
      },
      backgroundImage: {
        'dark-gradient': 'linear-gradient(135deg, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [
    // require('@tailwindcss/line-clamp'),
  ],
}