/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'electric-blue': '#00A8FF',
        'deep-blue': '#0066CC',
        'dark-bg': '#0A0A0F',
        'dark-surface': '#12121A',
        'dark-card': '#1A1A2E',
        'blue-glow': '#00D4FF',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
