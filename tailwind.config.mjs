/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light mode colors
        warmBrown: '#8B4513',
        champagneGold: '#D4AF37',
        warmBeige: '#F5F5DC',
        charcoal: '#36454F',
        creamWhite: '#FEFDF0',
        cognac: '#9F4A2A',

        // Dark mode colors
        darkBrown: '#A0522D',
        darkGold: '#FFD700',
        darkBeige: '#2D2D2D',
        darkCharcoal: '#1A1A1A',
        darkCream: '#F5F5F5',
        darkCognac: '#B8860B',
      },
      fontFamily: {
        sans: ['Satoshi', 'system-ui', 'sans-serif'],
        serif: ['Crimson Pro', 'Georgia', 'serif'],
        title: ['Satoshi', 'system-ui', 'sans-serif'],
        body: ['Crimson Pro', 'Georgia', 'serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#36454F',
            a: {
              color: '#8B4513',
              '&:hover': {
                color: '#9F4A2A',
              },
            },
          },
        },
      },
    },
  },
  plugins: [],
};
