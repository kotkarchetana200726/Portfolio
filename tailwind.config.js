/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Outfit"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        midnight: {
          50: '#f4f4f7',
          100: '#e8e9ef',
          200: '#c9cbd9',
          300: '#9ba0b8',
          400: '#6d7291',
          500: '#4a4e6d',
          600: '#373a54',
          700: '#282B3A',
          800: '#1e2130',
          900: '#171923',
          950: '#101118',
        },
        violet2: {
          200: '#e3d8f5',
          300: '#cdb4ec',
          400: '#B49AE5',
          500: '#9d7dd6',
          600: '#8161bd',
        },
        teal2: {
          200: '#c8e4ea',
          300: '#a3d2dc',
          400: '#79B9C7',
          500: '#5ba0af',
          600: '#46828f',
        },
        indigo2: {
          300: '#a7b7f2',
          400: '#7f91df',
          500: '#5d6fc5',
          600: '#4554a0',
        },
        plum: {
          300: '#d2a8d0',
          400: '#b47daf',
          500: '#925d8f',
          600: '#744777',
        },
        champagne: {
          200: '#f7e4bb',
          300: '#e8c98e',
          400: '#d4aa63',
        },
        electric: {
          300: '#9fd4ff',
          400: '#64b5f6',
          500: '#3d8fd3',
        },
        ivory: '#F4F0F8',
      },
    },
  },
  plugins: [],
};
