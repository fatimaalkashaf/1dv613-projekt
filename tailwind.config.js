/**
 * Tailwind CSS-konfigurationsfil.
 * Definierar vilka filer Tailwind ska scanna samt anpassar teman och plugins.
 *
 * @file tailwind.config.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/views/**/*.ejs', // Inkluderar alla EJS-filer i views mappen
    './public/js/**/*.js' // Inkluderar alla JavaScript-filer i public/js
  ],
  theme: {
    extend: {
      colors: {
        // Anpassad blå färgskala
        blue: {
          50: '#eef5ff',
          100: '#d9e9ff',
          200: '#bcdbff',
          300: '#90c5ff',
          400: '#5da5ff',
          500: '#3a83fc',
          600: '#2463f2',
          700: '#1e4fe3',
          800: '#1f40b8',
          900: '#1f3a8f',
          950: '#172554'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'] // Standard sans-serif-typsnitt
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography') // Lägger till typografi-plugin för bättre textstil
  ]
}
