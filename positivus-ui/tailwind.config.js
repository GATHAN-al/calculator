/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warna persis dari gambar palet yang Anda kirim
        'brand-green': '#B9FF66', 
        'brand-dark': '#191A23',  
        'brand-gray': '#F3F3F3',  
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
      },
      // Shadow tajam (Brutalism style) sesuai desain
      boxShadow: {
        'card': '0 5px 0 0 #191A23', 
      }
    },
  },
  plugins: [],
}