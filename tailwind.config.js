/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          primary: '#0ea5e9',  // Sky blue
          secondary: '#1e40af', // Dark blue for text
          accent: '#38bdf8',   // Light sky blue
        },
      },
    },
  },
  plugins: [],
}