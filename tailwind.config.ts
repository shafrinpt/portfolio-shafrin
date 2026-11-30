import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: {
          dark: '#060A14',
          elevated: '#0B1120',
          card: '#0F172A',
          light: '#F8FAFC',
        },
        accent: {
          violet: '#7C3AED',
          violetBright: '#8B5CF6',
          cyan: '#06B6D4',
          cyanBright: '#22D3EE',
        },
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(124, 58, 237, 0.35)',
        cyanGlow: '0 0 36px -12px rgba(6, 182, 212, 0.32)',
      },
      backgroundImage: {
        'grid-subtle':
          'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-24': '24px 24px',
      },
    },
  },
  plugins: [],
};

export default config;
