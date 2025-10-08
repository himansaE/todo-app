import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import repoConfig from '@repo/eslint-config/react.js';

export default [
  {
    ignores: ['dist', 'node_modules'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...repoConfig,
  {
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
];
