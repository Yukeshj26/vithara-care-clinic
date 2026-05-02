/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FEFCF8',
          100: '#FBF7F0',
          200: '#F6EEE0',
          300: '#EFE3CC',
        },
        sage: {
          50: '#F2F7F4',
          100: '#E0EDE6',
          200: '#C2DBC9',
          300: '#9DC4A8',
          400: '#72A880',
          500: '#4E8C5E',
          600: '#3A6E49',
        },
        terracotta: {
          50: '#FDF3EF',
          100: '#FAE5DC',
          200: '#F2C4B0',
          300: '#E89C7D',
          400: '#D97455',
          500: '#C85A38',
          600: '#A8422A',
        },
        warmgray: {
          50: '#FAFAF9',
          100: '#F5F4F2',
          200: '#E8E6E3',
          300: '#D4D1CC',
          400: '#B8B4AE',
          500: '#8C897F',
          600: '#65625A',
          700: '#4A4740',
          800: '#33302B',
          900: '#1E1C18',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0,0,0,0.06)',
        card: '0 8px 32px rgba(0,0,0,0.08)',
        warm: '0 8px 40px rgba(200, 90, 56, 0.12)',
      },
    },
  },
  plugins: [],
};
