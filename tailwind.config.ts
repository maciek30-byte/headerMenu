import type {Config} from 'tailwindcss'
const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        '3xl': '1920px',
        '4xl': '2560px',
      },
      backgroundImage: {
        'content-bg': "url('/img.png')",
      },
      colors: {
        'dark': {
          'primary': 'var(--dark-primary)',
          'secondary': 'var(--dark-secondary)',
          'tertiary': 'var(--dark-tertiary)',
          'background': 'var(--default-background-dark)',
        },
        'surface': {
          'primary': 'var(--surface-primary)',
          'secondary': 'var(--surface-secondary)',
          'tertiary': 'var(--surface-tertiary)',
        },
        'text': {
          'primary': 'var(--text-primary)',
          'secondary': 'var(--text-secondary)',
          'accent': 'var(--text-accent)',
          'hover': 'var(--text-hover)',
        },
        'border': {
          'primary': 'var(--border-primary)',
          'secondary': 'var(--border-secondary)',
        },
        'accent': 'var(--logo-color)',
        'input': 'var(--input-background)',
        'dropdown': 'var(--dropdown-background)',
      },
      fontFamily: {
        'primary': 'var(--font-primary)',
        'logo': 'var(--font-logo)',
      },
      spacing: {
        'xs': 'var(--spacing-xs)',
        'sm': 'var(--spacing-sm)',
        'md': 'var(--spacing-md)',
        'lg': 'var(--spacing-lg)',
        'xl': 'var(--spacing-xl)',
      },
      padding: {
        'custom-horizontal': '337px',
        'custom-vertical': '80px',
      },
      fontSize: {
        'md-font': "10px"
      }
    },
  },
  plugins: [],
}
export default config