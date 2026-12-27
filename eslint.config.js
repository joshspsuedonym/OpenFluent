// ESLint settings: catches typos in names, unused code and likely bugs. Run: npm run lint.
// The app is plain scripts that share a few globals on window, so those are listed here.
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/', 'tests/screenshots/'] },
  js.configs.recommended,
  // `catch (e) { /* ignore */ }` is the house style, and `_` marks a value that is not needed
  { rules: { 'no-unused-vars': ['error', { caughtErrors: 'none', varsIgnorePattern: '^_', argsIgnorePattern: '^_' }] } },
  {
    files: ['js/**/*.js', 'sw.js'],
    languageOptions: { ecmaVersion: 2024, sourceType: 'script', globals: { ...globals.browser } },
  },
  { files: ['sw.js'], languageOptions: { globals: { ...globals.serviceworker } } },
  {
    files: ['tests/**/*.mjs', 'eslint.config.js'],
    languageOptions: { ecmaVersion: 2024, sourceType: 'module', globals: { ...globals.node } },
  },
  // the browser tests pass functions to page.evaluate, which run in the page
  { files: ['tests/e2e.mjs', 'tests/modes.mjs'], languageOptions: { globals: { ...globals.browser } } },
];
