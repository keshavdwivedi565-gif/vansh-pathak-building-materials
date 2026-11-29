/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFAFA',
        surface: '#FFFFFF',
        muted: '#F4F4F2',
        chassis: '#141518',
        ink: {
          DEFAULT: '#18181B',
          secondary: '#52525B',
          tertiary: '#71717A',
        },
        brand: {
          red: '#B91C1C',
          redHover: '#991B1B',
          yellow: '#F5B800',
          yellowDeep: '#D99B00',
          yellowSoft: '#FEF9C3',
        },
        line: {
          subtle: '#E4E4E7',
          strong: '#D4D4D8',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(24, 24, 27, 0.04), 0 8px 24px -12px rgba(24, 24, 27, 0.08)',
        cardHover: '0 8px 20px -6px rgba(24, 24, 27, 0.08), 0 20px 36px -16px rgba(24, 24, 27, 0.12)',
        sheet: '0 20px 50px -12px rgba(24, 24, 27, 0.22)',
      },
    },
  },
  plugins: [],
};
