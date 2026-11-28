import js from '@eslint/js';

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { window: 'readonly', document: 'readonly', navigator: 'readonly', localStorage: 'readonly', confirm: 'readonly', crypto: 'readonly', Notification: 'readonly', URL: 'readonly', Blob: 'readonly', console: 'readonly', setTimeout: 'readonly', clearTimeout: 'readonly', setInterval: 'readonly', clearInterval: 'readonly', globalThis: 'readonly' }
    },
    rules: { 'no-unused-vars': 'off', 'no-undef': 'error', 'no-console': 'off', 'no-func-assign': 'off', 'no-useless-assignment': 'off' }
  }
];
