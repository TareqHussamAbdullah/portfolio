/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bodyColor: "#212428",
        lightText: "#c4cfde",
        designColor: "#ff014f",
      },
      textColor: {
        designColor: "#ff014f",
        lightText: "#c4cfde",
      },
      backgroundColor: {
        '#191b1e': '#191b1e',
      },
      boxShadow: {
        shadowOne: "10px 10px 19px #1c1e22, -10px -10px 19px #262a2e",
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
        'titleFont': ['Montserrat', 'sans-serif'],
      },
      screens: {
        'xs': '320px',
        'sm': '375px',
        'sml': '500px',
        'md': '667px',
        'mdl': '768px',
        'lg': '960px',
        'lgl': '1024px',
        'xl': '1280px',
      },
    },
  },
  plugins: [],
}