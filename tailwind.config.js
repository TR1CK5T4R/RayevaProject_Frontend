/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dynamic commerce palette
        brand: {
          50: '#F8FAFC', // Background
          100: '#E5E7EB', // Borders
          400: '#22C55E', // Primary gradient start
          500: '#16A34A', // Primary gradient end
          600: '#15803D', // Deeper green for emphasis
          800: '#6B7280', // Muted text
          900: '#111827', // Dark text
        },
        // Secondary gradient (indigo)
        indigo: {
          500: '#6366F1',
          600: '#4F46E5',
        },
        // Accent colors
        accent: {
          orange: '#F59E0B',
          teal: '#14B8A6',
        },
        // Surface colors
        background: '#F8FAFC',
        card: '#FFFFFF',
      },
    },
  },
  plugins: [],
};

