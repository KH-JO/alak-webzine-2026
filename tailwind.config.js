/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alak: {
          purple: '#7657b6',
          'purple-dark': '#5e4298',
          'purple-light': '#9174cb',
          'purple-soft': '#f4f0fb',
          navy: '#1a2351',
          blue: '#0d63ba',
          'blue-dark': '#0b56a2',
          emerald: '#1aaf72',
          'emerald-dark': '#179964',
          sky: '#e5f6fd',
          'sky-deep': '#cdebfa',
          surface: '#f5f6fa',
          muted: '#575757',
        },
      },
      fontFamily: {
        sans: ['"SUIT Variable"', '"IBM Plex Sans KR"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"MaruBuri"', '"Gowun Batang"', '"Lora"', 'Georgia', 'serif'],
        display: ['"Lora"', '"MaruBuri"', 'Georgia', 'serif'],
      },
      boxShadow: {
        editorial: '0 12px 36px -12px rgba(26, 35, 81, 0.12)',
        card: '0 4px 20px -4px rgba(26, 35, 81, 0.08)',
        'card-hover': '0 16px 36px -10px rgba(118, 87, 182, 0.16)',
      },
      keyframes: {
        pageTurn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        pageTurn: 'pageTurn 260ms ease-out',
      },
    },
  },
  plugins: [],
};
