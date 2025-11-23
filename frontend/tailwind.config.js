/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'campus-green': '#006400',
        'campus-green-dark': '#004b00',
        'campus-gold': '#ffc107',
        'campus-gray': '#6c757d',
        'status-available': '#28a745',
        'status-inuse': '#0d6efd',
        'status-maintenance': '#ffc107',
        'status-damaged': '#dc3545',
        'status-disposed': '#6c757d',
        'status-lost': '#343a40',
      },
      boxShadow: {
        card: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
        'card-lg': '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

