// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook'

import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginVue from 'eslint-plugin-vue'
import typescriptEslint from 'typescript-eslint'
import 'eslint-plugin-only-warn'

import globals from 'globals'

export default typescriptEslint.config(
  { ignores: ['*.d.ts', '**/coverage', '**/dist'] },
  {
    extends: [
      ...typescriptEslint.configs.recommended,
      ...eslintPluginVue.configs['flat/recommended'],
    ],
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        parser: typescriptEslint.parser,
      },
    },
    // your rules
    rules: {
      // https://typescript-eslint.io/
      '@typescript-eslint/no-unused-vars': ['warn'],

      // https://eslint.vuejs.org/
      // https://eslint.vuejs.org/rules/attribute-hyphenation.html
      'vue/attribute-hyphenation': ['off'],
    },
  },
  eslintConfigPrettier,
  storybook.configs['flat/recommended'],
)
