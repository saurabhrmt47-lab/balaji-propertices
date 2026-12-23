/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#173B5E',
          dark: '#102A44',
          deep: '#0E243B',
          light: '#24507C',
          tint: '#EBF0F5',
        },
        warm: {
          DEFAULT: '#F8F7F4',
          surface: '#FFFFFF',
          muted: '#F1F3F5',
          sand: '#EFEDE7',
          border: '#E2E0D8',
        },
        gold: {
          DEFAULT: '#B89558',
          dark: '#96763E',
          light: '#D3B885',
          tint: '#F5EFE3',
        },
        ink: {
          DEFAULT: '#292D32',
          muted: '#5A6068',
          subtle: '#767D86',
        },
      },
      fontFamily: {
        serif: ['"EB Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Lato"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        menu: '0 18px 40px -12px rgba(23, 59, 94, 0.14), 0 4px 12px -4px rgba(23, 59, 94, 0.06)',
        card: '0 2px 10px -2px rgba(23, 59, 94, 0.06)',
        'card-hover': '0 10px 26px -8px rgba(23, 59, 94, 0.12)',
        panel: '0 12px 32px -12px rgba(16, 42, 68, 0.18)',
      },
      transitionDuration: {
        menu: '180ms',
      },
    },
  },
  plugins: [],
};
