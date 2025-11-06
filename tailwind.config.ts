import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f8ff',
          100: '#e6eeff',
          200: '#c2d4ff',
          300: '#8fb1ff',
          400: '#5c8cff',
          500: '#2c69ff',
          600: '#1c4fe6',
          700: '#143dc0',
          800: '#103497',
          900: '#0d2a78'
        }
      }
    }
  },
  plugins: []
};

export default config;
