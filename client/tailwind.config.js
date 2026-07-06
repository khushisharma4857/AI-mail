/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0D0D0D',
        primary: '#E53935',
        white: '#FFFFFF',
        accent: '#2A2A2A',
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      borderRadius: {
        'xl': '20px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
