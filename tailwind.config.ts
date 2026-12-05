import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        surface: 'var(--surface)',
        primary: {
          DEFAULT: '#625bf6',
          foreground: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -20px rgb(30 41 59 / 0.22)',
      },
    },
  },
  plugins: [],
};
export default config;
