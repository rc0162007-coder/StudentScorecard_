/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#0f172a',
          surface: '#111827',
          primary: '#7c3aed',
          secondary: '#22d3ee',
          accent: '#f472b6',
          muted: '#cbd5e1',
          success: '#34d399',
          warning: '#fbbf24',
          danger: '#fb7185',
        },
      },
    },
  },
  plugins: [],
}