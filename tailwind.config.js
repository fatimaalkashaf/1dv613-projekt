/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/views/**/*.ejs',
    './public/js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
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
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
}
