/** @type {import('tailwindcss').Config} */
import path from 'path';
export default {
  purge: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  content: [
    './index.html',
    path.join(__dirname, 'src/**/*.{vue,js,ts,jsx,tsx}')
  ],
  theme: {
    extend: {
      maxHeight: {
        '80vh': '80vh',
      },
    },
  },
  plugins: [],
}

