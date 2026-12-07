/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061222',
          900: '#0B1D36',
          800: '#132B4D',
          700: '#1D3E6B',
          600: '#33537D',
        },
        brand: {
          50: '#FFF4ED',
          100: '#FFE5D5',
          200: '#FFC7A8',
          400: '#FF7D3B',
          500: '#F26522',
          600: '#D95111',
          700: '#B43E0C',
        },
        surface: {
          light: '#F4F6F9',
          muted: '#E8EDF3',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        accent: ['"Caveat"', '"Noto Sans SC"', 'cursive'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(11, 29, 54, 0.10)',
        elevated: '0 20px 45px -15px rgba(11, 29, 54, 0.16)',
      },
    },
  },
  plugins: [],
};
