import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import htmlEslint from '@html-eslint/eslint-plugin';
import parserHtml from '@html-eslint/parser';

import prettierEslint from 'eslint-plugin-prettier/recommended';
import securityEslint from 'eslint-plugin-security';

import { globalIgnores } from 'eslint/config';

export default tseslint.config(
  globalIgnores(['dist', 'node_module', 'coverage', 'build', 'media']),
  {
    files: ['**/*.{ts,tsx,js,jsx,mjs}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
      securityEslint.configs.recommended,
      prettierEslint,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      'no-unused-vars': 'warn',

      'prettier/prettier': ['error', { endOfLine: 'auto' }],

      '@typescript-eslint/explicit-function-return-type': 'error',

      'security/detect-eval-with-expression': 'error',
      'security/detect-non-literal-regexp': 'error',
      'security/detect-possible-timing-attacks': 'warn',
    },
  },
  {
    files: ['**/*.html'],
    extends: [htmlEslint.configs.recommended, prettierEslint],
    languageOptions: {
      parser: parserHtml,
    },
    plugins: {
      html: htmlEslint,
    },
    rules: {
      'prettier/prettier': ['error', { endOfLine: 'auto' }],

      'html/no-script-style-type': 'error',
      'html/no-obsolete-tags': 'error',
      'html/no-multiple-h1': 'error',
      'html/require-lang': 'error',
      'html/require-title': 'error',
      'html/no-duplicate-in-head': 'error',
      'html/no-duplicate-id': 'error',
      'html/require-img-alt': 'error',

      'html/no-extra-spacing-attrs': 'off',
      'html/require-closing-tags': 'off',
      'html/indent': 'off',
    },
  }
);
