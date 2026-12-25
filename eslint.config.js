import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  { files: ['src/*.js'], languageOptions: { globals: globals.browser } },
  { files: ['tests/*.js', '*.config.js'], languageOptions: { globals: globals.node } },
  { files: ['tests/*.spec.js'], languageOptions: { globals: globals.browser } },
];
