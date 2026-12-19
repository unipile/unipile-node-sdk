const js = require('@eslint/js');
const ts = require('@typescript-eslint/eslint-plugin');
const globals = require('globals');
const { defineConfig } = require('eslint/config');

module.exports = defineConfig(
  { ignores: ['dist/**'] },
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, ts.configs['flat/recommended']],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  {
    files: ['examples/*/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
    },
  },
);
