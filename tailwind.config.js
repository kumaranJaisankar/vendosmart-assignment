/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        heatmap: {
          cold: '#22c55e',
          warm: '#facc15',
          hot: '#ef4444',
        },
      },
    },
  },
  plugins: [],
}
