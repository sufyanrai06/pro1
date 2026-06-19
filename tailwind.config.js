/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B4F8C',
        accent: '#00BFA6',
        neutral900: '#0B1724',
        neutral700: '#4B5563',
        muted: '#F7F9FB'
      },
      borderRadius: { card: '12px', btn: '10px' },
      boxShadow: {
        card: '0 6px 20px rgba(11,23,36,0.04)',
        btn: '0 6px 18px rgba(11,79,140,0.12)'
      }
    }
  },
  plugins: [],
}