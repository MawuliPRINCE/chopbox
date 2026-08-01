/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#090909',
        secondary: '#121212',
        surface: '#1A1A1A',
        'primary-text': '#FFFFFF',
        'secondary-text': '#C9C9C9',
        accent: {
          yellow: '#FFC71F',
          red: '#F23838',
        },
        success: '#2DBE60',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['140px', { lineHeight: '1', fontWeight: '800' }],
        'section': ['72px', { lineHeight: '1.1', fontWeight: '700' }],
        'subheading': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
      },
      borderRadius: {
        'xl': '24px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

