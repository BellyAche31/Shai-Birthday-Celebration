/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', ':root[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Themeable tokens. Declared as space-separated RGB triplets in CSS so
        // Tailwind's <alpha-value> modifier (e.g. bg-surface/70) still works.
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        onsurface: 'rgb(var(--c-onsurface) / <alpha-value>)',
        alt: 'rgb(var(--c-alt) / <alpha-value>)',
        onalt: 'rgb(var(--c-onalt) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        'gold-light': 'rgb(var(--c-gold-light) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        oncard: 'rgb(var(--c-oncard) / <alpha-value>)',
        neon: {
          blue: 'rgb(var(--c-blue) / <alpha-value>)',
          coral: 'rgb(var(--c-coral) / <alpha-value>)',
          pink: 'rgb(var(--c-pink) / <alpha-value>)',
          green: 'rgb(var(--c-green) / <alpha-value>)',
        },
        // Fixed, non-themeable. These are for the cinematic photo-backed
        // moments (cover, intro, the paper dispatch card) that stay dark in
        // both themes, and for text sitting on gold. Never re-theme them.
        ink: '#080808',
        ivory: '#F5F1E8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        xoxo: ['"Sacramento"', 'cursive'],
        gossip: ['"Poiret One"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
        widest3: '0.5em',
      },
    },
  },
  plugins: [],
};
