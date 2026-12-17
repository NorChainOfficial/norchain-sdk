import type { Config } from 'tailwindcss';

// Site styles are in app/globals.css. Tailwind is only used by the bridge form,
// where its blue is mapped to the brand colour.
const config: Config = {
  content: ['./components/**/*.tsx', './app/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        blue: { 50: '#EDF4FB', 200: '#B8D3EE', 500: '#0057B8', 600: '#0057B8', 700: '#00438F', 800: '#00326B' },
      },
    },
  },
  plugins: [],
};

export default config;
