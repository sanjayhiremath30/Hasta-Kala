/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        artisan: {
          50: '#FDF8F5',
          100: '#F7E9E2',
          200: '#EAD1C5',
          300: '#D9B1A0',
          400: '#C1876B',
          500: '#9D4C33', // Primary Rust
          600: '#8A412C',
          700: '#733624',
          800: '#5C2B1D',
          900: '#482117',
        },
        indigo: {
          500: '#2D3250',
          600: '#242940',
          700: '#1B1F30',
        }
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(157, 76, 51, 0.1), 0 2px 10px -2px rgba(157, 76, 51, 0.05)',
        'premium-hover': '0 10px 30px -4px rgba(157, 76, 51, 0.2), 0 4px 15px -4px rgba(157, 76, 51, 0.1)',
      }
    },
  },
  plugins: [],
}
