/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#FAFAF7',
        secondary: '#FFFFFF',
        text: '#171717',
        secondaryText: '#555B63',
        muted: '#858585',
        accent: '#F07824',
        accentSecondary: '#C95712',
        border: '#E8E5E0',
        dark: {
          primary: '#121212',
          secondary: '#1F1F1F',
          text: '#F5F5F5',
          secondaryText: '#B8B8B8',
          muted: '#858585',
          accent: '#F07824',
          accentSecondary: '#FF914D',
          border: '#333333',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        pill: '9999px',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(37, 99, 235, 0.08)',
        card: '0 8px 30px -6px rgba(23, 32, 51, 0.06)',
        hover: '0 12px 40px -8px rgba(37, 99, 235, 0.12)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
