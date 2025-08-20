/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(220, 88%, 50%)',
          50: 'hsl(220, 88%, 95%)',
          100: 'hsl(220, 88%, 90%)',
          500: 'hsl(220, 88%, 50%)',
          600: 'hsl(220, 88%, 45%)',
          700: 'hsl(220, 88%, 40%)',
        },
        accent: {
          DEFAULT: 'hsl(140, 70%, 40%)',
          50: 'hsl(140, 70%, 95%)',
          100: 'hsl(140, 70%, 90%)',
          500: 'hsl(140, 70%, 40%)',
          600: 'hsl(140, 70%, 35%)',
        },
        bg: 'hsl(220, 25%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}