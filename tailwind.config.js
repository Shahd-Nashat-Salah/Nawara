/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#fefcf9',
        cream: '#f9f5f0',
        beige: '#f0e9e0',
        blush: '#fef5f5',
        babyPink: '#F4C2C2',
        softPink: '#f8d7da',
        lightPink: '#fce4e4',
        rose: '#e8c4c8',
        warmGray: '#e0d5ca',
        taupe: '#c9b8a8',
        darkGray: '#5a5a5a',
        softBrown: '#8d6e6b'
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Poppins', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
