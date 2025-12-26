/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './src/**/*.{js,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        frost: {
          50: '#f0f9ff',
          600: '#0284c7',
          900: '#0c4a6e',
        },
        crop: '#22c55e',
      },
    },
  },
  plugins: [],
};
