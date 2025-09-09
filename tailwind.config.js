/** @type {import('tailwindcss').Config} */
module.exports = {
  purge: ["./public/**/*.html", "./src/**/*.{vue,js,ts}"], // Remove unused styles in production
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        'muted-black': "#929292",
      },
    },
    themes: {
      light: {
        mutedblack: "#929292",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
