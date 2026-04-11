/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        /* Kept class name `syne` for existing components; stack is Inter for readability */
        syne: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        'cyan-neon': '#00f5ff',
        'magenta-hot': '#ff00cc',
        base: '#0a0a0a',
      },
      fontWeight: {
        800: '800',
      },
    },
  },
  plugins: [],
};
