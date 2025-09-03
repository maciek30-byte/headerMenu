/** @type {import('prettier').Config} */
export default {
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindConfig: './tailwind.config.ts',
  semi: false,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'es5',
  printWidth: 80,
  bracketSameLine: false,
  // Custom overrides for specific patterns
  overrides: [
    {
      files: '*.{js,jsx,ts,tsx}',
      options: {
        printWidth: 60, // Shorter line length to encourage multi-line classes
      },
    },
  ],
}