/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 88% 50%)',
        accent: 'hsl(130 70% 55%)',
        bg: 'hsl(215 25% 15%)',
        surface: 'hsl(215 25% 20%)',
        textPrimary: 'hsl(0 0% 95%)',
        textSecondary: 'hsl(0 0% 75%)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 20px hsla(0 0% 0% / 0.12)',
        modal: '0 12px 36px hsla(0 0% 0% / 0.18)',
      },
    },
  },
  plugins: [],
}