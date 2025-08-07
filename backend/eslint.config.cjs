// Minimal ESLint for TypeScript (CommonJS, flat config)
const js = require('@eslint/js');
const globals = require('globals');
const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
  // Don’t lint build + config
  { ignores: ['dist', 'node_modules', 'eslint.config.cjs'] },

  // Base JS recommended rules
  js.configs.recommended,

  // Plain TypeScript recommended (no type-checking, no strict extras)
  ...tseslint.configs.recommended,

  // Minimal language options for TS files
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: globals.node,
    },
  },

  // Don’t nitpick declaration files
  {
    files: ['**/*.d.ts'],
    rules: { 'no-unused-vars': 'off' },
  }
);
