import type { Config } from 'tailwindcss'

/**
 * Design tokens.
 * Neutrals: white, wash (off-white), line (light grey), ink (charcoal).
 * One accent: a deep green, used for positive data, selection and small marks.
 * Radius: `card` for containers, `control` for buttons and inputs, full for pills.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#1B1C1E', soft: '#3A3C40' },
        muted: '#686B71',
        line: { DEFAULT: '#E4E4E0', strong: '#CFCFC9' },
        wash: { DEFAULT: '#F7F7F5', deep: '#EFEFEC' },
        accent: { DEFAULT: '#0E7C61', strong: '#0A5C48', soft: '#E3F1EC' },
      },
      borderRadius: {
        card: '14px',
        control: '8px',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1200px',
      },
      letterSpacing: {
        display: '-0.035em',
      },
    },
  },
  plugins: [],
}

export default config
