/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1A33',
          dark: '#071224',
          light: '#13294B',
          muted: '#1E3A63',
        },
        gold: {
          DEFAULT: '#C89B3C',
          light: '#E6C677',
          dark: '#A67C23',
          soft: '#FBF6EA',
        },
        cream: '#FAF8F5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(11, 26, 51, 0.08)',
        'card-hover': '0 10px 30px rgba(11, 26, 51, 0.14)',
        gold: '0 4px 14px rgba(200, 155, 60, 0.35)',
      },
    },
  },
  plugins: [],
};
