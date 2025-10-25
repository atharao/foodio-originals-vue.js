export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      fontFamily: {
        OpenSans: ['Open Sans', 'sans-serif'],
        sans: ['Arial', 'sans-serif']
      },
      boxShadow: {
        custom: '0px 4px 18px 0px rgba(209, 209, 209, 0.25)'
      }
    }
  },
  plugins: []
}
