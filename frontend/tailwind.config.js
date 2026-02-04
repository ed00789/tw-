/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        surface: '#0F141B',
        panel: '#151B24',
        accent: '#7C5CFF',
        success: '#2BD576'
      },
      boxShadow: {
        glow: '0 0 40px rgba(124, 92, 255, 0.35)'
      }
    }
  },
  plugins: []
};
