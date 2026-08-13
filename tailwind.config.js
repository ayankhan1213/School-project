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
          DEFAULT: '#2457FF',
          dark: '#1B41CC',
          light: '#507BFF',
        },
        navy: {
          DEFAULT: '#102044',
          light: '#1A3366',
        },
        soft: {
          blue: '#EEF4FF',
          pink: '#FFEAF3',
          yellow: '#FFF4D6',
          purple: '#F0ECFF',
        },
        accent: {
          orange: '#F6A623',
          coral: '#FF6B6B',
        },
        background: {
          main: '#FAFBFF',
          secondary: '#F4F7FC',
          card: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 40px -10px rgba(16, 32, 68, 0.08)',
        'premium-hover': '0 10px 50px -10px rgba(16, 32, 68, 0.12)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
