import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        romantic: ['"Playfair Display"', 'serif'],
        script: ['"Dancing Script"', 'cursive']
      },
      backgroundImage: {
        'love-gradient': 'linear-gradient(135deg, #fde1e6 0%, #ffe4d6 100%)'
      }
    },
  },
  plugins: [],
} satisfies Config
