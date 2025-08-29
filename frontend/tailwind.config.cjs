/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brandLight1: '#C7F9CC',
        brandLight2: '#80ED99',
        brandDark1: '#22577A',
        brandDark2: '#38A3A5',
        brandAccent: '#57CC99',
      },
    },
  },
  plugins: [],
};


