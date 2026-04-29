import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#001208',
          card: '#021a0d',
          cardHover: '#051f10',
          border: '#0a2d14',
          green: '#00A155',
          greenDark: '#003B1F',
          neon: '#0CF285',
          muted: '#1a3d22',
        },
      },
      fontFamily: {
        sans: ['var(--font-rajdhani)', 'system-ui', 'sans-serif'],
        display: ['var(--font-rajdhani)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
