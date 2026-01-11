/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
  extend: {
    fontFamily: {
        primary: ['Montserrat', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
      },
    keyframes: {
    fadeIn: {
      "0%": { opacity: 0, transform: "translateY(15px)" },
      "100%": { opacity: 1, transform: "translateY(0)" },
    },
  },
  animation: {
    fadeIn: "fadeIn 0.7s ease-out",
  },
},
  plugins: [],
  },
}
 

