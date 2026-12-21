const js = require('@eslint/js');
const ionic = require('@ionic/eslint-config/recommended');
const { defineConfig, globalIgnores } = require('eslint/config');
const globals = require('globals');

module.exports = defineConfig(
  globalIgnores(['**/build/', 'dist/', 'example/', 'example-app/', '.build/', 'tmp/']),
  ionic,
  {
    files: ['*.{cjs,mjs}', 'scripts/**/*.mjs', 'test/**/*.cjs'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
);
